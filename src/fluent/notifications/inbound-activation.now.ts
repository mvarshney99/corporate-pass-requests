import { InboundEmailAction } from '@servicenow/sdk/core'

export const corppassInboundActivation = InboundEmailAction({
    $id: Now.ID['cpr_inbound_user_activation'],
    name: 'Corporate Pass User Activation Reply',
    description: 'Option A email-reply handler: advances Awaiting User Activation -> Pending Role Assignment when requested_for replies ACTIVATE.',
    table: 'x_temp3_corppass_request',
    type: 'reply',
    action: 'record_action',
    active: true,
    order: 100,
    eventName: 'email.read',
    filterCondition: 'pass_status=awaiting_user_activation^EQ',
    stopProcessing: true,
    script: `
        (function runAction(current, event, email, logger) {
            if (!current || !current.isValidRecord()) {
                return;
            }
            if (current.getValue('pass_status') !== 'awaiting_user_activation') {
                return;
            }

            var bodyText = (email.body_text || '').toUpperCase();
            if (bodyText.indexOf('ACTIVATE') === -1) {
                logger.info('Corporate Pass activation reply ignored: missing ACTIVATE keyword.');
                return;
            }

            var senderEmail = (email.origemail || email.from || '').toLowerCase().trim();
            var targetUser = current.requested_for ? current.requested_for.getRefRecord() : null;
            var targetEmail = (targetUser && targetUser.isValidRecord() && targetUser.email)
                ? (targetUser.email + '').toLowerCase().trim()
                : '';

            if (!targetEmail || senderEmail !== targetEmail) {
                logger.warn('Corporate Pass activation rejected: sender email does not match requested_for user.');
                return;
            }

            var gdt = new GlideDateTime();
            current.setValue('activated_on', gdt.getDisplayValue());
            current.setValue('activated_by', targetUser.getUniqueValue());
            current.setValue('pass_status', 'pending_role_assignment');

            var adminGrp = new GlideRecord('sys_user_group');
            if (adminGrp.get('name', 'Corporate Pass Admin Team')) {
                current.setValue('assignment_group', adminGrp.getUniqueValue());
            }

            current.setValue('work_notes', 'User activation confirmed via email reply from ' + senderEmail + '. Moved to Pending Role Assignment.');
            current.update();
        })(current, event, email, logger);
    `,
})
