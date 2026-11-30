import { GlideDateTime, GlideRecord, gs } from '@servicenow/glide'
import {
    getNextStatusAfterFulfillment,
    getTaskTypeForRequest,
    isRoleRequiredForTransition,
    isValidFinNric,
    normalizeFinNric,
    PASS_STATUSES,
} from './corppass-logic.js'

const ADMIN_GROUP_NAME = 'Corporate Pass Admin Team'

/**
 * Validates FIN/NRIC format, enforces role requirements when leaving Open,
 * and keeps inherited task active/state fields aligned with terminal pass_status values.
 */
export function validateRequestBeforeSave(current: GlideRecord<'x_temp3_corppass_request'>, _previous: GlideRecord<'x_temp3_corppass_request'>): void {
    const rawFin = current.getValue('fin_nric')
    const normalizedFin = normalizeFinNric(rawFin)

    if (!isValidFinNric(normalizedFin)) {
        gs.addErrorMessage('Invalid FIN / NRIC format. Expected format: [S/T/F/G/M] followed by 7 digits and 1 uppercase letter (e.g. S1234567A).')
        current.setAbortAction(true)
        return
    }
    current.setValue('fin_nric', normalizedFin)

    const requestType = current.getValue('request_type') || 'new'
    const passStatus = current.getValue('pass_status') || PASS_STATUSES.OPEN

    if (isRoleRequiredForTransition(requestType, passStatus) && !current.getValue('corppass_role')) {
        gs.addErrorMessage('Corporate Pass Role is required for New and Change requests before submitting for approval.')
        current.setAbortAction(true)
        return
    }

    if (passStatus === PASS_STATUSES.COMPLETE) {
        current.setValue('active', 'false')
        current.setValue('state', '3')
    } else if (passStatus === PASS_STATUSES.REJECTED) {
        current.setValue('active', 'false')
        current.setValue('state', '4')
    } else {
        current.setValue('active', 'true')
    }
}

/**
 * Derives task_type from parent Corporate Pass Request on child task insert if not explicitly aligned.
 */
export function setTaskDefaultsBeforeInsert(current: GlideRecord<'x_temp3_corppass_task'>): void {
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
 * Advances the parent Corporate Pass Request when a fulfillment child task closes complete (state=3).
 */
export function syncParentOnTaskComplete(current: GlideRecord<'x_temp3_corppass_task'>, previous: GlideRecord<'x_temp3_corppass_task'>): void {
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
export function syncDocumentVerification(current: GlideRecord<'x_temp3_corppass_document'>, previous: GlideRecord<'x_temp3_corppass_document'>): void {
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
