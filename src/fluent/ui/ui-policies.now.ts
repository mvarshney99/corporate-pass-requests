import { UiPolicy } from '@servicenow/sdk/core'

// Enforce read-only on Status and Masked FIN/NRIC via UI Policy (avoids Australia Patch 5 PRB2037003 on dictionary read_only_option).
export const systemManagedFieldsReadOnlyPolicy = UiPolicy({
    $id: Now.ID['cpr_uip_readonly_system_fields'],
    table: 'x_temp3_corppass_request',
    shortDescription: 'Keep Status and Masked FIN/NRIC read-only on form',
    active: true,
    global: true,
    onLoad: true,
    reverseIfFalse: false,
    order: 50,
    actions: [
        { field: 'pass_status', readOnly: true, visible: 'ignore', mandatory: 'ignore' },
        { field: 'fin_nric_masked', readOnly: true, visible: 'ignore', mandatory: 'ignore' },
    ],
})

// Single conflict-free role visibility/mandatory policy:
// Hidden and optional when Terminate; automatically visible and mandatory when New or Change.
export const roleRequiredForNewAndChangePolicy = UiPolicy({
    $id: Now.ID['cpr_uip_role_visibility'],
    table: 'x_temp3_corppass_request',
    shortDescription: 'Hide Corporate Pass Role on Terminate; require it on New and Change',
    active: true,
    global: true,
    onLoad: true,
    reverseIfFalse: true,
    conditions: 'request_type=terminate',
    order: 100,
    actions: [
        {
            field: 'corppass_role',
            visible: false,
            mandatory: false,
            readOnly: 'ignore',
        },
    ],
})

export const finNricMandatoryOnOpenPolicy = UiPolicy({
    $id: Now.ID['cpr_uip_fin_nric_open'],
    table: 'x_temp3_corppass_request',
    shortDescription: 'Allow Request Type and FIN / NRIC editing while Open; lock after submission',
    active: true,
    global: true,
    onLoad: true,
    reverseIfFalse: true,
    conditions: 'pass_status=open',
    order: 120,
    actions: [
        {
            field: 'fin_nric',
            visible: 'ignore',
            mandatory: true,
            readOnly: false,
        },
        {
            field: 'request_type',
            visible: 'ignore',
            mandatory: 'ignore',
            readOnly: false,
        },
    ],
})

export const lockClosedRequestPolicy = UiPolicy({
    $id: Now.ID['cpr_uip_lock_closed'],
    table: 'x_temp3_corppass_request',
    shortDescription: 'Lock core fields and hide raw FIN / NRIC once request is Complete or Rejected',
    active: true,
    global: true,
    onLoad: true,
    reverseIfFalse: true,
    conditions: 'pass_status=complete^ORpass_status=rejected',
    order: 200,
    actions: [
        { field: 'requested_for', readOnly: true, visible: 'ignore', mandatory: 'ignore' },
        { field: 'fin_nric', readOnly: 'ignore', visible: false, mandatory: 'ignore' },
        { field: 'entity_uen', readOnly: true, visible: 'ignore', mandatory: 'ignore' },
        { field: 'corppass_role', readOnly: true, visible: 'ignore', mandatory: 'ignore' },
        { field: 'justification', readOnly: true, visible: 'ignore', mandatory: 'ignore' },
        { field: 'short_description', readOnly: true, visible: 'ignore', mandatory: 'ignore' },
    ],
})
