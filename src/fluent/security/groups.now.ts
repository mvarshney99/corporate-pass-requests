import { Record } from '@servicenow/sdk/core'
import { adminRole, approverRole, fulfillerRole } from './roles.now'

export const approverGroup = Record({
    $id: Now.ID['cpr_group_approvers'],
    table: 'sys_user_group',
    data: {
        name: 'Corporate Pass Approvers',
        description: 'Approver group responsible for reviewing and approving Corporate Pass requests.',
        active: true,
    },
})

export const fulfillmentGroup = Record({
    $id: Now.ID['cpr_group_fulfillment'],
    table: 'sys_user_group',
    data: {
        name: 'Corporate Pass Fulfillment Team',
        description: 'Fulfillment team responsible for provisioning, modifying, and revoking Corporate Pass child tasks.',
        active: true,
    },
})

export const adminGroup = Record({
    $id: Now.ID['cpr_group_admin'],
    table: 'sys_user_group',
    data: {
        name: 'Corporate Pass Admin Team',
        description: 'Admin team responsible for Corporate Pass role assignment and final request closure.',
        active: true,
    },
})

export const approverGroupRole = Record({
    $id: Now.ID['cpr_group_role_approver'],
    table: 'sys_group_has_role',
    data: {
        group: approverGroup,
        role: approverRole,
        inherits: true,
    },
})

export const fulfillmentGroupRole = Record({
    $id: Now.ID['cpr_group_role_fulfiller'],
    table: 'sys_group_has_role',
    data: {
        group: fulfillmentGroup,
        role: fulfillerRole,
        inherits: true,
    },
})

export const adminGroupRole = Record({
    $id: Now.ID['cpr_group_role_admin'],
    table: 'sys_group_has_role',
    data: {
        group: adminGroup,
        role: adminRole,
        inherits: true,
    },
})
