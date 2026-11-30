import { UiAction } from '@servicenow/sdk/core'
import { adminRole, fulfillerRole, requesterRole } from '../security/roles.now'

export const submitForApprovalAction = UiAction({
    $id: Now.ID['cpr_ui_action_submit'],
    name: 'Submit for Approval',
    actionName: 'cpr_submit_for_approval',
    table: 'x_temp3_corppass_request',
    active: true,
    showInsert: false,
    showUpdate: true,
    hint: 'Submit this Corporate Pass Request for approval.',
    condition: "current.pass_status == 'open'",
    roles: [requesterRole, adminRole],
    order: 100,
    form: {
        showButton: true,
        style: 'primary',
    },
    script: `
        current.pass_status = 'awaiting_approval';
        current.approval = 'requested';
        current.work_notes = 'Request submitted for approval by ' + gs.getUserDisplayName() + '.';
        current.update();
        gs.addInfoMessage('Corporate Pass Request submitted for approval.');
        action.setRedirectURL(current);
    `,
})

export const confirmPassActivationAction = UiAction({
    $id: Now.ID['cpr_ui_action_activate'],
    name: 'Confirm Pass Activation',
    actionName: 'cpr_confirm_activation',
    table: 'x_temp3_corppass_request',
    active: true,
    showInsert: false,
    showUpdate: true,
    hint: 'Confirm that you have activated your Corporate Pass so the Admin Team can assign roles.',
    condition:
        "current.pass_status == 'awaiting_user_activation' && (current.requested_for == gs.getUserID() || current.opened_by == gs.getUserID() || gs.hasRole('x_temp3_corppass.admin'))",
    roles: [requesterRole, adminRole],
    order: 200,
    form: {
        showButton: true,
        style: 'primary',
    },
    script: `
        var gdt = new GlideDateTime();
        current.activated_on = gdt.getDisplayValue();
        current.activated_by = gs.getUserID();
        current.pass_status = 'pending_role_assignment';
        var adminGrp = new GlideRecord('sys_user_group');
        if (adminGrp.get('name', 'Corporate Pass Admin Team')) {
            current.assignment_group = adminGrp.getUniqueValue();
        }
        current.work_notes = 'User pass activation confirmed by ' + gs.getUserDisplayName() + '. Routed to Corporate Pass Admin Team.';
        current.update();
        gs.addInfoMessage('Pass activation confirmed. Routed to Corporate Pass Admin Team for role assignment.');
        action.setRedirectURL(current);
    `,
})

export const completeRoleAssignmentAction = UiAction({
    $id: Now.ID['cpr_ui_action_complete_roles'],
    name: 'Complete Role Assignment & Close',
    actionName: 'cpr_complete_role_assignment',
    table: 'x_temp3_corppass_request',
    active: true,
    showInsert: false,
    showUpdate: true,
    hint: 'Mark Corporate Pass roles as assigned and close this request.',
    condition: "current.pass_status == 'pending_role_assignment'",
    roles: [adminRole],
    order: 300,
    form: {
        showButton: true,
        style: 'primary',
    },
    script: `
        var gdt = new GlideDateTime();
        current.role_assigned_on = gdt.getDisplayValue();
        current.role_assigned_by = gs.getUserID();
        current.pass_status = 'complete';
        current.active = false;
        current.state = 3;
        current.work_notes = 'Corporate Pass role assignment completed and request closed by ' + gs.getUserDisplayName() + '.';
        current.update();
        gs.addInfoMessage('Role assignment recorded and Corporate Pass Request closed.');
        action.setRedirectURL(current);
    `,
})

export const completeFulfillmentTaskAction = UiAction({
    $id: Now.ID['cpr_ui_action_complete_task'],
    name: 'Complete Fulfillment Task',
    actionName: 'cpr_complete_fulfillment_task',
    table: 'x_temp3_corppass_task',
    active: true,
    showInsert: false,
    showUpdate: true,
    hint: 'Close this fulfillment task as Complete and advance the parent Corporate Pass Request.',
    condition: 'current.active == true',
    roles: [fulfillerRole, adminRole],
    order: 100,
    form: {
        showButton: true,
        style: 'primary',
    },
    script: `
        current.state = 3;
        current.active = false;
        current.work_notes = 'Fulfillment task completed by ' + gs.getUserDisplayName() + '.';
        current.update();
        gs.addInfoMessage('Fulfillment task closed complete and parent Corporate Pass Request updated.');
        action.setRedirectURL(current);
    `,
})
