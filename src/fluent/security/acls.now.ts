import { Acl } from '@servicenow/sdk/core'
import { adminRole, approverRole, auditorRole, fulfillerRole, requesterRole } from './roles.now'

// --- Corporate Pass Request Table ACLs ---

export const requestCreateAdminAcl = Acl({
    $id: Now.ID['cpr_req_create_acl'],
    type: 'record',
    table: 'x_temp3_corppass_request',
    operation: 'create',
    decisionType: 'allow',
    roles: [requesterRole, adminRole],
    adminOverrides: true,
    description: 'Allow requesters and Corporate Pass admins to create requests.',
})

export const requestReadStaffAcl = Acl({
    $id: Now.ID['cpr_req_read_staff_acl'],
    type: 'record',
    table: 'x_temp3_corppass_request',
    operation: 'read',
    decisionType: 'allow',
    roles: [approverRole, fulfillerRole, auditorRole, adminRole],
    adminOverrides: true,
    description: 'Allow approvers, fulfillers, auditors, and admins to read requests.',
})

export const requestReadOwnerAcl = Acl({
    $id: Now.ID['cpr_req_read_owner_acl'],
    type: 'record',
    table: 'x_temp3_corppass_request',
    operation: 'read',
    decisionType: 'allow',
    roles: [requesterRole],
    adminOverrides: true,
    script: `
        answer = (current.requested_for == gs.getUserID() || current.opened_by == gs.getUserID());
    `,
    description: 'Allow requesters to read their own or requested_for Corporate Pass requests.',
})

export const requestWriteAdminAcl = Acl({
    $id: Now.ID['cpr_req_write_admin_acl'],
    type: 'record',
    table: 'x_temp3_corppass_request',
    operation: 'write',
    decisionType: 'allow',
    roles: [adminRole],
    adminOverrides: true,
    description: 'Allow Corporate Pass admins to update requests.',
})

export const requestWriteOwnerAcl = Acl({
    $id: Now.ID['cpr_req_write_owner_acl'],
    type: 'record',
    table: 'x_temp3_corppass_request',
    operation: 'write',
    decisionType: 'allow',
    roles: [requesterRole],
    adminOverrides: true,
    script: `
        var isOwner = (current.requested_for == gs.getUserID() || current.opened_by == gs.getUserID());
        var editableState = (current.pass_status == 'open' || current.pass_status == 'awaiting_user_activation');
        answer = isOwner && editableState;
    `,
    description: 'Allow requesters to edit open requests or confirm activation when awaiting user activation.',
})

export const requestDeleteAdminAcl = Acl({
    $id: Now.ID['cpr_req_delete_admin_acl'],
    type: 'record',
    table: 'x_temp3_corppass_request',
    operation: 'delete',
    decisionType: 'allow',
    roles: [adminRole],
    adminOverrides: true,
    description: 'Restrict deletion of Corporate Pass requests to Corporate Pass admins.',
})

// --- PII Field-Level ACLs on fin_nric ---

export const finNricReadStaffAcl = Acl({
    $id: Now.ID['cpr_req_fin_nric_read_staff_acl'],
    type: 'record',
    table: 'x_temp3_corppass_request',
    field: 'fin_nric',
    operation: 'read',
    decisionType: 'allow',
    roles: [fulfillerRole, adminRole],
    condition: 'active=true',
    adminOverrides: true,
    description: 'Restrict raw FIN/NRIC read access to active requests for fulfillment and admin teams.',
})

export const finNricReadOwnerAcl = Acl({
    $id: Now.ID['cpr_req_fin_nric_read_owner_acl'],
    type: 'record',
    table: 'x_temp3_corppass_request',
    field: 'fin_nric',
    operation: 'read',
    decisionType: 'allow',
    roles: [requesterRole],
    adminOverrides: true,
    script: `
        answer = (current.requested_for == gs.getUserID() || current.opened_by == gs.getUserID()) && current.pass_status == 'open';
    `,
    description: 'Allow requesters/beneficiaries to view raw FIN/NRIC only while the request is Open.',
})

export const finNricWriteAdminAcl = Acl({
    $id: Now.ID['cpr_req_fin_nric_write_admin_acl'],
    type: 'record',
    table: 'x_temp3_corppass_request',
    field: 'fin_nric',
    operation: 'write',
    decisionType: 'allow',
    roles: [adminRole],
    condition: 'pass_status=open',
    adminOverrides: true,
    description: 'Allow Corporate Pass admins to update raw FIN/NRIC only while request is Open.',
})

export const finNricWriteOwnerAcl = Acl({
    $id: Now.ID['cpr_req_fin_nric_write_owner_acl'],
    type: 'record',
    table: 'x_temp3_corppass_request',
    field: 'fin_nric',
    operation: 'write',
    decisionType: 'allow',
    roles: [requesterRole],
    adminOverrides: true,
    script: `
        var isOwner = (current.requested_for == gs.getUserID() || current.opened_by == gs.getUserID());
        answer = isOwner && (current.isNewRecord() || current.pass_status == 'open');
    `,
    description: 'Allow requesters to enter or edit FIN/NRIC only while request is new or Open.',
})

// --- Corporate Pass Fulfillment Task Table ACLs ---

export const taskCreateAcl = Acl({
    $id: Now.ID['cpr_task_create_acl'],
    type: 'record',
    table: 'x_temp3_corppass_task',
    operation: 'create',
    decisionType: 'allow',
    roles: [fulfillerRole, adminRole],
    adminOverrides: true,
    description: 'Allow fulfillers and admins to create fulfillment tasks.',
})

export const taskReadAcl = Acl({
    $id: Now.ID['cpr_task_read_acl'],
    type: 'record',
    table: 'x_temp3_corppass_task',
    operation: 'read',
    decisionType: 'allow',
    roles: [fulfillerRole, auditorRole, adminRole],
    adminOverrides: true,
    description: 'Allow fulfillers, auditors, and admins to read fulfillment tasks.',
})

export const taskWriteAcl = Acl({
    $id: Now.ID['cpr_task_write_acl'],
    type: 'record',
    table: 'x_temp3_corppass_task',
    operation: 'write',
    decisionType: 'allow',
    roles: [fulfillerRole, adminRole],
    adminOverrides: true,
    description: 'Allow fulfillers and admins to update fulfillment tasks.',
})

export const taskDeleteAcl = Acl({
    $id: Now.ID['cpr_task_delete_acl'],
    type: 'record',
    table: 'x_temp3_corppass_task',
    operation: 'delete',
    decisionType: 'allow',
    roles: [adminRole],
    adminOverrides: true,
    description: 'Restrict fulfillment task deletion to admins.',
})

// --- Supporting Document Table ACLs ---

export const docCreateAcl = Acl({
    $id: Now.ID['cpr_doc_create_acl'],
    type: 'record',
    table: 'x_temp3_corppass_document',
    operation: 'create',
    decisionType: 'allow',
    roles: [requesterRole, fulfillerRole, adminRole],
    adminOverrides: true,
    description: 'Allow requesters, fulfillers, and admins to register supporting documents.',
})

export const docReadStaffAcl = Acl({
    $id: Now.ID['cpr_doc_read_staff_acl'],
    type: 'record',
    table: 'x_temp3_corppass_document',
    operation: 'read',
    decisionType: 'allow',
    roles: [approverRole, fulfillerRole, auditorRole, adminRole],
    adminOverrides: true,
    description: 'Allow staff and auditors to read supporting document records.',
})

export const docReadOwnerAcl = Acl({
    $id: Now.ID['cpr_doc_read_owner_acl'],
    type: 'record',
    table: 'x_temp3_corppass_document',
    operation: 'read',
    decisionType: 'allow',
    roles: [requesterRole],
    adminOverrides: true,
    script: `
        var req = current.request ? current.request.getRefRecord() : null;
        answer = req && req.isValidRecord() && (req.requested_for == gs.getUserID() || req.opened_by == gs.getUserID());
    `,
    description: 'Allow requesters to read supporting documents on their own requests.',
})

export const docWriteAcl = Acl({
    $id: Now.ID['cpr_doc_write_acl'],
    type: 'record',
    table: 'x_temp3_corppass_document',
    operation: 'write',
    decisionType: 'allow',
    roles: [fulfillerRole, adminRole],
    adminOverrides: true,
    description: 'Allow fulfillers and admins to verify or update supporting documents.',
})

export const docDeleteAcl = Acl({
    $id: Now.ID['cpr_doc_delete_acl'],
    type: 'record',
    table: 'x_temp3_corppass_document',
    operation: 'delete',
    decisionType: 'allow',
    roles: [adminRole],
    adminOverrides: true,
    description: 'Restrict supporting document deletion to admins.',
})
