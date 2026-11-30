import { BusinessRule } from '@servicenow/sdk/core'
import {
    setTaskDefaultsBeforeInsert,
    syncDocumentVerification,
    syncParentOnTaskComplete,
    syncTaskActiveBeforeUpdate,
    validateRequestBeforeSave,
} from '../../server/corppass-handlers'

export const validateCorppassRequestRule = BusinessRule({
    $id: Now.ID['cpr_br_validate_request'],
    name: 'Validate Corporate Pass Request',
    table: 'x_temp3_corppass_request',
    when: 'before',
    action: ['insert', 'update'],
    order: 100,
    active: true,
    script: validateRequestBeforeSave,
    description: 'Validates FIN/NRIC format, maintains masked identifier, wipes raw PII on close, enforces role, and aligns task state.',
})

export const setCorppassTaskDefaultsRule = BusinessRule({
    $id: Now.ID['cpr_br_task_defaults'],
    name: 'Set Corporate Pass Task Type',
    table: 'x_temp3_corppass_task',
    when: 'before',
    action: ['insert'],
    order: 100,
    active: true,
    script: setTaskDefaultsBeforeInsert,
    description: 'Ensures task starts active/open and derives child task_type and summary from parent request.',
})

export const syncCorppassTaskActiveRule = BusinessRule({
    $id: Now.ID['cpr_br_task_sync_active'],
    name: 'Sync Corporate Pass Task Active State',
    table: 'x_temp3_corppass_task',
    when: 'before',
    action: ['update'],
    order: 100,
    active: true,
    script: syncTaskActiveBeforeUpdate,
    description: 'Keeps active flag synchronized with task state on update.',
})

export const syncParentRequestOnTaskCompleteRule = BusinessRule({
    $id: Now.ID['cpr_br_sync_parent_on_task_complete'],
    name: 'Advance Parent Request on Fulfillment Task Complete',
    table: 'x_temp3_corppass_task',
    when: 'after',
    action: ['update'],
    order: 100,
    active: true,
    script: syncParentOnTaskComplete,
    description: 'Advances parent Corporate Pass Request when its fulfillment child task closes complete.',
})

export const stampDocumentVerificationRule = BusinessRule({
    $id: Now.ID['cpr_br_stamp_doc_verification'],
    name: 'Stamp Document Verification Metadata',
    table: 'x_temp3_corppass_document',
    when: 'before',
    action: ['insert', 'update'],
    order: 100,
    active: true,
    script: syncDocumentVerification,
    description: 'Records verified_by and verified_on when a supporting document is verified or rejected.',
})
