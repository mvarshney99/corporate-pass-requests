import { EmailNotification } from '@servicenow/sdk/core'
import { adminGroup, fulfillmentGroup } from '../security/groups.now'

// PII Safeguard: None of these notifications ever reference fin_nric.

// Approvers already receive the OOTB sysapproval_approver email with Approve/Reject links,
// so this notification informs only the requester/creator to avoid duplicate approver emails.
export const awaitingApprovalNotification = EmailNotification({
    $id: Now.ID['cpr_notif_awaiting_approval'],
    table: 'x_temp3_corppass_request',
    name: 'Corporate Pass - Submitted for Approval',
    description: 'Confirms to the requester/beneficiary that the request has been submitted for approval.',
    active: true,
    triggerConditions: {
        generationType: 'engine',
        onRecordInsert: true,
        onRecordUpdate: true,
        condition: 'pass_statusCHANGESTOawaiting_approval^EQ',
    },
    recipientDetails: {
        recipientFields: ['requested_for'],
        sendToCreator: true,
    },
    emailContent: {
        subject: 'Submitted for Approval: Corporate Pass ${request_type} (${number})',
        importance: 'high',
        messageHtml:
            '<p>Your Corporate Pass request has been submitted for approval.</p><ul><li><strong>Request:</strong> ${number}</li><li><strong>Type:</strong> ${request_type}</li><li><strong>Requested For:</strong> ${requested_for}</li><li><strong>Entity UEN:</strong> ${entity_uen}</li><li><strong>Requested Role:</strong> ${corppass_role}</li></ul><p>Track status here: ${URI_REF}</p>',
    },
})

export const requestRejectedNotification = EmailNotification({
    $id: Now.ID['cpr_notif_rejected'],
    table: 'x_temp3_corppass_request',
    name: 'Corporate Pass - Request Rejected',
    description: 'Notifies requester and beneficiary when an approval is rejected.',
    active: true,
    triggerConditions: {
        generationType: 'engine',
        onRecordUpdate: true,
        condition: 'pass_statusCHANGESTOrejected^EQ',
    },
    recipientDetails: {
        recipientFields: ['requested_for'],
        sendToCreator: true,
    },
    emailContent: {
        subject: 'Corporate Pass Request Rejected: ${number}',
        importance: 'high',
        messageHtml:
            '<p>Your Corporate Pass ${request_type} request (<strong>${number}</strong>) was not approved and has been closed as Rejected.</p><p>View details and comments: ${URI_REF}</p>',
    },
})

export const fulfillmentTaskAssignedNotification = EmailNotification({
    $id: Now.ID['cpr_notif_task_assigned'],
    table: 'x_temp3_corppass_task',
    name: 'Corporate Pass - Fulfillment Child Task Created',
    description: 'Alerts the Fulfillment Team when a child task is created after approval.',
    active: true,
    triggerConditions: {
        generationType: 'engine',
        onRecordInsert: true,
    },
    recipientDetails: {
        recipientFields: ['assignment_group', 'assigned_to'],
        recipientGroups: [fulfillmentGroup],
        sendToCreator: true,
    },
    emailContent: {
        subject: 'Fulfillment Task Created: ${number} (${task_type})',
        messageHtml:
            '<p>A new Corporate Pass fulfillment task has been created and assigned to your team.</p><ul><li><strong>Task:</strong> ${number}</li><li><strong>Task Type:</strong> ${task_type}</li><li><strong>Parent Request:</strong> ${parent}</li><li><strong>Summary:</strong> ${short_description}</li></ul><p>Open task: ${URI_REF}</p>',
    },
})

export const awaitingUserActivationNotification = EmailNotification({
    $id: Now.ID['cpr_notif_awaiting_activation'],
    table: 'x_temp3_corppass_request',
    name: 'Corporate Pass - Action Required: Activate Pass',
    description: 'Prompts user to activate their Corporate Pass via Option A (direct link or email reply).',
    active: true,
    mandatory: true,
    triggerConditions: {
        generationType: 'engine',
        onRecordUpdate: true,
        condition: 'pass_statusCHANGESTOawaiting_user_activation^EQ',
    },
    recipientDetails: {
        recipientFields: ['requested_for'],
        sendToCreator: true,
    },
    emailContent: {
        subject: 'Action Required: Activate Your Corporate Pass (${number})',
        importance: 'high',
        messageHtml:
            '<p>Your Corporate Pass provisioning task is complete. Please activate your pass and confirm activation using one of the options below:</p><ol><li><strong>Direct Portal / UI Confirmation:</strong> Open your request (${URI_REF}) and click <strong>Confirm Pass Activation</strong>.</li><li><strong>Email Reply Confirmation:</strong> Reply to this email with the word <strong>ACTIVATE</strong> in the body.</li></ol><p>Once confirmed, the Corporate Pass Admin Team will assign your requested role.</p>',
    },
})

export const pendingRoleAssignmentNotification = EmailNotification({
    $id: Now.ID['cpr_notif_pending_role_assignment'],
    table: 'x_temp3_corppass_request',
    name: 'Corporate Pass - Pending Role Assignment',
    description: 'Alerts Corporate Pass Admin Team when a request is ready for role assignment and closure.',
    active: true,
    triggerConditions: {
        generationType: 'engine',
        onRecordUpdate: true,
        condition: 'pass_statusCHANGESTOpending_role_assignment^EQ',
    },
    recipientDetails: {
        recipientFields: ['assignment_group'],
        recipientGroups: [adminGroup],
        sendToCreator: true,
    },
    emailContent: {
        subject: 'Admin Action Required: Assign Corporate Pass Role (${number})',
        importance: 'high',
        messageHtml:
            '<p>Corporate Pass request <strong>${number}</strong> (${request_type}) is ready for role assignment.</p><ul><li><strong>Requested For:</strong> ${requested_for}</li><li><strong>Entity UEN:</strong> ${entity_uen}</li><li><strong>Requested Role:</strong> ${corppass_role}</li></ul><p>Assign the role and click <strong>Complete Role Assignment &amp; Close</strong>: ${URI_REF}</p>',
    },
})

export const requestCompletedNotification = EmailNotification({
    $id: Now.ID['cpr_notif_completed'],
    table: 'x_temp3_corppass_request',
    name: 'Corporate Pass - Request Complete',
    description: 'Notifies user and requester when the Corporate Pass request is closed Complete.',
    active: true,
    triggerConditions: {
        generationType: 'engine',
        onRecordUpdate: true,
        condition: 'pass_statusCHANGESTOcomplete^EQ',
    },
    recipientDetails: {
        recipientFields: ['requested_for'],
        sendToCreator: true,
    },
    emailContent: {
        subject: 'Corporate Pass Request Complete: ${number}',
        messageHtml:
            '<p>Your Corporate Pass <strong>${request_type}</strong> request (<strong>${number}</strong>) has been completed and closed.</p><p>View audit summary: ${URI_REF}</p>',
    },
})
