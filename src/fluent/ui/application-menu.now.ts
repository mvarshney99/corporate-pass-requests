import { ApplicationMenu, Record } from '@servicenow/sdk/core'
import { adminRole, approverRole, auditorRole, fulfillerRole, requesterRole } from '../security/roles.now'

export const corppassCategory = Record({
    $id: Now.ID['cpr_app_category'],
    table: 'sys_app_category',
    data: {
        name: 'Corporate Pass',
        style: 'border-color: #1f5c99; background-color: #eef5fc;',
        default_order: 200,
    },
})

export const corppassMenu = ApplicationMenu({
    $id: Now.ID['cpr_app_menu'],
    title: 'Corporate Pass Requests',
    hint: 'Manage Corporate Pass new, change, and terminate requests',
    description: 'Centralized application for Corporate Pass lifecycle governance and audit reporting.',
    category: corppassCategory,
    roles: [requesterRole, approverRole, fulfillerRole, auditorRole, adminRole],
    active: true,
    order: 200,
})

const STAFF_AND_USER_ROLES = [
    'x_temp3_corppass.requester',
    'x_temp3_corppass.approver',
    'x_temp3_corppass.fulfiller',
    'x_temp3_corppass.auditor',
    'x_temp3_corppass.admin',
]

export const modCreateRequest = Record({
    $id: Now.ID['cpr_mod_create_request'],
    table: 'sys_app_module',
    data: {
        title: 'Create New Request',
        application: corppassMenu,
        link_type: 'NEW',
        name: 'x_temp3_corppass_request',
        roles: ['x_temp3_corppass.requester', 'x_temp3_corppass.admin'],
        active: true,
        order: 100,
    },
})

export const modAllRequests = Record({
    $id: Now.ID['cpr_mod_all_requests'],
    table: 'sys_app_module',
    data: {
        title: 'All Requests',
        application: corppassMenu,
        link_type: 'LIST',
        name: 'x_temp3_corppass_request',
        roles: STAFF_AND_USER_ROLES,
        active: true,
        order: 200,
    },
})

export const modAwaitingApproval = Record({
    $id: Now.ID['cpr_mod_awaiting_approval'],
    table: 'sys_app_module',
    data: {
        title: 'Awaiting Approval',
        application: corppassMenu,
        link_type: 'FILTER',
        name: 'x_temp3_corppass_request',
        filter: 'pass_status=awaiting_approval^EQ',
        roles: ['x_temp3_corppass.approver', 'x_temp3_corppass.admin', 'x_temp3_corppass.auditor'],
        active: true,
        order: 300,
    },
})

export const modPendingRoleAssignment = Record({
    $id: Now.ID['cpr_mod_pending_role_assignment'],
    table: 'sys_app_module',
    data: {
        title: 'Pending Role Assignment',
        application: corppassMenu,
        link_type: 'FILTER',
        name: 'x_temp3_corppass_request',
        filter: 'pass_status=pending_role_assignment^EQ',
        roles: ['x_temp3_corppass.admin', 'x_temp3_corppass.auditor'],
        active: true,
        order: 400,
    },
})

export const modOpenTasks = Record({
    $id: Now.ID['cpr_mod_open_tasks'],
    table: 'sys_app_module',
    data: {
        title: 'Open Fulfillment Tasks',
        application: corppassMenu,
        link_type: 'FILTER',
        name: 'x_temp3_corppass_task',
        filter: 'active=true^EQ',
        roles: ['x_temp3_corppass.fulfiller', 'x_temp3_corppass.admin', 'x_temp3_corppass.auditor'],
        active: true,
        order: 500,
    },
})

export const modDocuments = Record({
    $id: Now.ID['cpr_mod_documents'],
    table: 'sys_app_module',
    data: {
        title: 'Supporting Documents',
        application: corppassMenu,
        link_type: 'LIST',
        name: 'x_temp3_corppass_document',
        roles: STAFF_AND_USER_ROLES,
        active: true,
        order: 600,
    },
})

export const modDashboard = Record({
    $id: Now.ID['cpr_mod_dashboard'],
    table: 'sys_app_module',
    data: {
        title: 'Operations Dashboard',
        application: corppassMenu,
        link_type: 'DIRECT',
        query: 'now/platform-analytics-workspace/dashboards/params/edit/false/sys-id/17dbcbc444e348edbfd54bfd28fc5e15',
        roles: STAFF_AND_USER_ROLES,
        active: true,
        order: 700,
    },
})
