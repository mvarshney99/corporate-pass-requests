import { GlideDateTime, GlideRecord, gs } from '@servicenow/glide'
import {
    buildDefaultShortDescription,
    getImmutableFieldViolation,
    getNextStatusAfterFulfillment,
    getTaskTypeForRequest,
    isRoleRequiredForTransition,
    isValidFinNric,
    maskFinNricLast4,
    normalizeFinNric,
    PASS_STATUSES,
} from './corppass-logic.js'

const ADMIN_GROUP_NAME = 'Corporate Pass Admin Team'
const CLOSED_TASK_STATES = ['3', '4', '7']

/**
 * Validates FIN/NRIC format, maintains fin_nric_masked, wipes raw fin_nric upon closure,
 * enforces role requirements for New/Change requests, and keeps task state/active synced.
 */
export function validateRequestBeforeSave(
    current: GlideRecord<'x_temp3_corppass_request'>,
    previous: GlideRecord<'x_temp3_corppass_request'>
): void {
    const requestType = current.getValue('request_type') || 'new'
    const passStatus = current.getValue('pass_status') || PASS_STATUSES.OPEN

    if (!current.isNewRecord() && previous) {
        const violation = getImmutableFieldViolation({
            previousStatus: previous.getValue('pass_status'),
            currentStatus: passStatus,
            previousRequestType: previous.getValue('request_type'),
            currentRequestType: requestType,
            previousFinNric: previous.getValue('fin_nric'),
            currentFinNric: current.getValue('fin_nric'),
        })
        if (violation) {
            gs.addErrorMessage(violation)
            current.setAbortAction(true)
            return
        }
    }

    if (!current.getValue('short_description')) {
        const requestedForDisplay = current.getDisplayValue('requested_for')
        current.setValue('short_description', buildDefaultShortDescription(requestType, requestedForDisplay))
    }

    const rawFin = current.getValue('fin_nric')
    const normalizedFin = normalizeFinNric(rawFin)

    if (passStatus === PASS_STATUSES.COMPLETE || passStatus === PASS_STATUSES.REJECTED) {
        if (normalizedFin) {
            if (!current.getValue('fin_nric_masked') && isValidFinNric(normalizedFin)) {
                current.setValue('fin_nric_masked', maskFinNricLast4(normalizedFin))
            }
            current.setValue('fin_nric', '')
            current.setValue('work_notes', 'Raw FIN/NRIC wiped on request closure; masked identifier retained.')
        }
        current.setValue('active', 'false')
        current.setValue('state', passStatus === PASS_STATUSES.COMPLETE ? '3' : '4')
        return
    }

    if (normalizedFin) {
        if (!isValidFinNric(normalizedFin)) {
            gs.addErrorMessage(
                'Invalid FIN / NRIC format. Expected format: [S/T/F/G/M] followed by 7 digits and 1 uppercase letter (e.g. S1234567A).'
            )
            current.setAbortAction(true)
            return
        }
        current.setValue('fin_nric', normalizedFin)
        current.setValue('fin_nric_masked', maskFinNricLast4(normalizedFin))
    } else if (!current.getValue('fin_nric_masked')) {
        gs.addErrorMessage('FIN / NRIC is required.')
        current.setAbortAction(true)
        return
    }

    if (isRoleRequiredForTransition(requestType, passStatus) && !current.getValue('corppass_role')) {
        gs.addErrorMessage('Corporate Pass Role is required for New and Change requests.')
        current.setAbortAction(true)
        return
    }

    current.setValue('active', 'true')
}

/**
 * Ensures child fulfillment tasks start active/open and derive task_type and summary from parent.
 */
export function setTaskDefaultsBeforeInsert(current: GlideRecord<'x_temp3_corppass_task'>): void {
    const state = current.getValue('state')
    if (!state) {
        current.setValue('state', '1')
    }
    const effectiveState = current.getValue('state') || '1'
    current.setValue('active', CLOSED_TASK_STATES.indexOf(effectiveState) === -1 ? 'true' : 'false')

    const parentId = current.getValue('parent')
    if (!parentId) {
        return
    }

    const parentReq = new GlideRecord('x_temp3_corppass_request')
    if (parentReq.get(parentId)) {
        const requestType = parentReq.getValue('request_type') || 'new'
        current.setValue('task_type', getTaskTypeForRequest(requestType))
        const existingShortDesc = current.getValue('short_description')
        if (!existingShortDesc || existingShortDesc === 'Corporate Pass Fulfillment Task') {
            const parentNum = parentReq.getValue('number') || ''
            current.setValue('short_description', `Corporate Pass ${requestType.toUpperCase()} fulfillment (${parentNum})`)
        }
        if (!current.getValue('description') && parentReq.getValue('short_description')) {
            current.setValue('description', parentReq.getValue('short_description'))
        }
    }
}

/**
 * Keeps child task active flag synchronized with task state on update.
 */
export function syncTaskActiveBeforeUpdate(current: GlideRecord<'x_temp3_corppass_task'>): void {
    const state = current.getValue('state') || '1'
    current.setValue('active', CLOSED_TASK_STATES.indexOf(state) === -1 ? 'true' : 'false')
}

/**
 * Advances the parent Corporate Pass Request when a fulfillment child task closes complete (state=3).
 */
export function syncParentOnTaskComplete(
    current: GlideRecord<'x_temp3_corppass_task'>,
    previous: GlideRecord<'x_temp3_corppass_task'>
): void {
    const currentState = current.getValue('state')
    const previousState = previous ? previous.getValue('state') : ''
    if (currentState !== '3' || previousState === '3') {
        return
    }

    const parentId = current.getValue('parent')
    if (!parentId) {
        return
    }

    const parentReq = new GlideRecord('x_temp3_corppass_request')
    if (!parentReq.get(parentId)) {
        return
    }

    if (parentReq.getValue('pass_status') !== PASS_STATUSES.IN_FULFILLMENT) {
        return
    }

    const requestType = parentReq.getValue('request_type') || 'new'
    const nextStatus = getNextStatusAfterFulfillment(requestType)
    parentReq.setValue('pass_status', nextStatus)

    if (nextStatus === PASS_STATUSES.PENDING_ROLE_ASSIGNMENT) {
        const adminGroup = new GlideRecord('sys_user_group')
        if (adminGroup.get('name', ADMIN_GROUP_NAME)) {
            parentReq.setValue('assignment_group', adminGroup.getUniqueValue())
        }
        parentReq.setValue('work_notes', `Fulfillment task ${current.getValue('number')} completed. Moved to Pending Role Assignment.`)
    } else if (nextStatus === PASS_STATUSES.COMPLETE) {
        parentReq.setValue('active', 'false')
        parentReq.setValue('state', '3')
        parentReq.setValue('work_notes', `Termination fulfillment task ${current.getValue('number')} completed. Request closed.`)
    } else {
        parentReq.setValue('work_notes', `Fulfillment task ${current.getValue('number')} completed. Awaiting user activation.`)
    }

    parentReq.update()
}

/**
 * Stamps verifier identity and timestamp when supporting document verification changes to verified or rejected.
 */
export function syncDocumentVerification(
    current: GlideRecord<'x_temp3_corppass_document'>,
    previous: GlideRecord<'x_temp3_corppass_document'>
): void {
    const status = current.getValue('verification_status')
    const prevStatus = previous ? previous.getValue('verification_status') : ''
    if (status === prevStatus) {
        return
    }

    if (status === 'verified' || status === 'rejected') {
        current.setValue('verified_by', gs.getUserID())
        current.setValue('verified_on', new GlideDateTime().getDisplayValue())
    }
}
