import { UiPolicy } from '@servicenow/sdk/core'

export const roleRequiredForNewAndChangePolicy = UiPolicy({
    $id: Now.ID['cpr_uip_role_visibility'],
    table: 'x_temp3_corppass_request',
    shortDescription: 'Require Corporate Pass Role for New and Change requests; hide on Terminate',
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

export const roleMandatoryWhenNotTerminatePolicy = UiPolicy({
    $id: Now.ID['cpr_uip_role_mandatory'],
    table: 'x_temp3_corppass_request',
    shortDescription: 'Make Corporate Pass Role mandatory for New and Change requests',
    active: true,
    global: true,
    onLoad: true,
    reverseIfFalse: true,
    conditions: 'request_type=new^ORrequest_type=change',
    order: 110,
    actions: [
        {
            field: 'corppass_role',
            visible: true,
            mandatory: true,
            readOnly: 'ignore',
        },
    ],
})

export const lockClosedRequestPolicy = UiPolicy({
    $id: Now.ID['cpr_uip_lock_closed'],
    table: 'x_temp3_corppass_request',
    shortDescription: 'Make core fields read-only once request is Complete or Rejected',
    active: true,
    global: true,
    onLoad: true,
    reverseIfFalse: true,
    conditions: 'pass_status=complete^ORpass_status=rejected',
    order: 200,
    actions: [
        { field: 'request_type', readOnly: true, visible: 'ignore', mandatory: 'ignore' },
        { field: 'pass_status', readOnly: true, visible: 'ignore', mandatory: 'ignore' },
        { field: 'requested_for', readOnly: true, visible: 'ignore', mandatory: 'ignore' },
        { field: 'fin_nric', readOnly: true, visible: 'ignore', mandatory: 'ignore' },
        { field: 'entity_uen', readOnly: true, visible: 'ignore', mandatory: 'ignore' },
        { field: 'corppass_role', readOnly: true, visible: 'ignore', mandatory: 'ignore' },
        { field: 'justification', readOnly: true, visible: 'ignore', mandatory: 'ignore' },
        { field: 'short_description', readOnly: true, visible: 'ignore', mandatory: 'ignore' },
    ],
})
