import { Test, TestSuite } from '@servicenow/sdk/core'
import { adminRole, fulfillerRole, requesterRole } from '../security/roles.now'

export const testInvalidFinNricRejected = Test(
    {
        $id: Now.ID['cpr_atf_invalid_fin_nric'],
        name: 'CPR - Reject Invalid FIN/NRIC Format',
        description: 'Verifies Business Rule blocks creation of a Corporate Pass Request with an invalid FIN/NRIC format.',
        active: true,
        failOnServerError: false,
    },
    (atf) => {
        const testUser = atf.server.createUser({
            $id: Now.ID['cpr_atf_step_user_invalid'],
            firstName: 'CPR',
            lastName: 'Requester',
            roles: [requesterRole],
            impersonate: true,
        })

        atf.server.recordInsert({
            $id: Now.ID['cpr_atf_step_insert_invalid'],
            table: 'x_temp3_corppass_request',
            assert: 'record_not_inserted',
            enforceSecurity: true,
            fieldValues: {
                request_type: 'new',
                requested_for: testUser.user,
                fin_nric: 'INVALID123',
                corppass_role: 'preparer',
                short_description: 'Invalid FIN NRIC test',
            },
        })
    }
)

export const testNewRequestAndFulfillmentTransition = Test(
    {
        $id: Now.ID['cpr_atf_new_request_flow'],
        name: 'CPR - New Request Fulfillment Advances to Awaiting User Activation',
        description: 'Verifies valid New request creation and parent transition to Awaiting User Activation when fulfillment child task closes complete.',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        const staffUser = atf.server.createUser({
            $id: Now.ID['cpr_atf_step_user_staff'],
            firstName: 'CPR',
            lastName: 'Staff',
            roles: [adminRole, fulfillerRole],
            impersonate: true,
        })

        const req = atf.server.recordInsert({
            $id: Now.ID['cpr_atf_step_insert_new_req'],
            table: 'x_temp3_corppass_request',
            assert: 'record_successfully_inserted',
            enforceSecurity: true,
            fieldValues: {
                request_type: 'new',
                pass_status: 'in_fulfillment',
                requested_for: staffUser.user,
                fin_nric: 's1234567a',
                entity_uen: '201900001A',
                corppass_role: 'preparer',
                short_description: 'New Corporate Pass Request ATF',
            },
        })

        atf.server.recordValidation({
            $id: Now.ID['cpr_atf_step_validate_fin_norm'],
            table: 'x_temp3_corppass_request',
            recordId: req.record_id,
            assert: 'record_validated',
            enforceSecurity: true,
            fieldValues: 'fin_nric=S1234567A^fin_nric_masked=*****567A^pass_status=in_fulfillment',
        })

        const childTask = atf.server.recordInsert({
            $id: Now.ID['cpr_atf_step_insert_new_task'],
            table: 'x_temp3_corppass_task',
            assert: 'record_successfully_inserted',
            enforceSecurity: true,
            fieldValues: {
                parent: req.record_id,
                short_description: 'Provision Corporate Pass ATF',
                state: 1,
            },
        })

        atf.server.recordValidation({
            $id: Now.ID['cpr_atf_step_validate_task_active'],
            table: 'x_temp3_corppass_task',
            recordId: childTask.record_id,
            assert: 'record_validated',
            enforceSecurity: true,
            fieldValues: 'active=true^task_type=provision',
        })

        atf.server.recordUpdate({
            $id: Now.ID['cpr_atf_step_close_new_task'],
            table: 'x_temp3_corppass_task',
            recordId: childTask.record_id,
            assert: 'record_successfully_updated',
            enforceSecurity: true,
            fieldValues: {
                state: 3,
                fulfillment_notes: 'Provisioned in ATF',
            },
        })

        atf.server.recordValidation({
            $id: Now.ID['cpr_atf_step_validate_new_parent'],
            table: 'x_temp3_corppass_request',
            recordId: req.record_id,
            assert: 'record_validated',
            enforceSecurity: true,
            fieldValues: 'pass_status=awaiting_user_activation',
        })
    }
)

export const testChangeAndTerminateTransitions = Test(
    {
        $id: Now.ID['cpr_atf_change_terminate_flow'],
        name: 'CPR - Change Skips Activation and Terminate Closes Complete',
        description: 'Verifies Change requests advance to Pending Role Assignment and Terminate requests close Complete upon fulfillment task closure.',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        const staffUser = atf.server.createUser({
            $id: Now.ID['cpr_atf_step_user_ct'],
            firstName: 'CPR',
            lastName: 'Admin',
            roles: [adminRole, fulfillerRole],
            impersonate: true,
        })

        const changeReq = atf.server.recordInsert({
            $id: Now.ID['cpr_atf_step_insert_change_req'],
            table: 'x_temp3_corppass_request',
            assert: 'record_successfully_inserted',
            enforceSecurity: true,
            fieldValues: {
                request_type: 'change',
                pass_status: 'in_fulfillment',
                requested_for: staffUser.user,
                fin_nric: 'F7654321N',
                corppass_role: 'approver_entity',
                short_description: 'Change Corporate Pass Role ATF',
            },
        })

        const changeTask = atf.server.recordInsert({
            $id: Now.ID['cpr_atf_step_insert_change_task'],
            table: 'x_temp3_corppass_task',
            assert: 'record_successfully_inserted',
            enforceSecurity: true,
            fieldValues: {
                parent: changeReq.record_id,
                short_description: 'Modify Corporate Pass ATF',
                state: 2,
            },
        })

        atf.server.recordUpdate({
            $id: Now.ID['cpr_atf_step_close_change_task'],
            table: 'x_temp3_corppass_task',
            recordId: changeTask.record_id,
            assert: 'record_successfully_updated',
            enforceSecurity: true,
            fieldValues: { state: 3 },
        })

        atf.server.recordValidation({
            $id: Now.ID['cpr_atf_step_validate_change_parent'],
            table: 'x_temp3_corppass_request',
            recordId: changeReq.record_id,
            assert: 'record_validated',
            enforceSecurity: true,
            fieldValues: 'pass_status=pending_role_assignment',
        })

        const termReq = atf.server.recordInsert({
            $id: Now.ID['cpr_atf_step_insert_term_req'],
            table: 'x_temp3_corppass_request',
            assert: 'record_successfully_inserted',
            enforceSecurity: true,
            fieldValues: {
                request_type: 'terminate',
                pass_status: 'in_fulfillment',
                requested_for: staffUser.user,
                fin_nric: 'G1122334M',
                short_description: 'Terminate Corporate Pass ATF',
            },
        })

        const termTask = atf.server.recordInsert({
            $id: Now.ID['cpr_atf_step_insert_term_task'],
            table: 'x_temp3_corppass_task',
            assert: 'record_successfully_inserted',
            enforceSecurity: true,
            fieldValues: {
                parent: termReq.record_id,
                short_description: 'Revoke Corporate Pass ATF',
                state: 2,
            },
        })

        atf.server.recordUpdate({
            $id: Now.ID['cpr_atf_step_close_term_task'],
            table: 'x_temp3_corppass_task',
            recordId: termTask.record_id,
            assert: 'record_successfully_updated',
            enforceSecurity: true,
            fieldValues: { state: 3 },
        })

        atf.server.recordValidation({
            $id: Now.ID['cpr_atf_step_validate_term_parent'],
            table: 'x_temp3_corppass_request',
            recordId: termReq.record_id,
            assert: 'record_validated',
            enforceSecurity: true,
            fieldValues: 'pass_status=complete^active=false^fin_nric=^fin_nric_masked=*****334M',
        })
    }
)

export const corppassRegressionSuite = TestSuite({
    $id: Now.ID['cpr_atf_suite_regression'],
    name: 'Corporate Pass Requests Regression Suite',
    description: 'Validates FIN/NRIC checks and New/Change/Terminate lifecycle transitions.',
    active: true,
    tests: [
        testInvalidFinNricRejected,
        testNewRequestAndFulfillmentTransition,
        testChangeAndTerminateTransitions,
    ],
})
