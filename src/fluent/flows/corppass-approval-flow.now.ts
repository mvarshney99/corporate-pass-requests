import { action, Flow, trigger, wfa } from '@servicenow/sdk/automation'

export const corppassApprovalFlow = Flow(
    {
        $id: Now.ID['cpr_flow_approval_fulfillment'],
        name: 'Corporate Pass Approval and Fulfillment',
        description: 'Requests approval from Corporate Pass Approvers when a request moves to Awaiting Approval, creates a child fulfillment task upon approval, or marks rejected.',
        runAs: 'system',
    },
    wfa.trigger(
        trigger.record.createdOrUpdated,
        {
            $id: Now.ID['cpr_flow_trigger_awaiting_approval'],
            annotation: 'Trigger when a Corporate Pass Request enters Awaiting Approval',
        },
        {
            table: 'x_temp3_corppass_request',
            condition: 'pass_status=awaiting_approval',
            trigger_strategy: 'once',
        }
    ),
    (params) => {
        const approverGroupLookup = wfa.action(
            action.core.lookUpRecord,
            { $id: Now.ID['cpr_flow_lookup_approver_grp'] },
            {
                table: 'sys_user_group',
                conditions: 'name=Corporate Pass Approvers',
                if_multiple_records_are_found_action: 'use_first_record',
            }
        )

        const fulfillmentGroupLookup = wfa.action(
            action.core.lookUpRecord,
            { $id: Now.ID['cpr_flow_lookup_fulfill_grp'] },
            {
                table: 'sys_user_group',
                conditions: 'name=Corporate Pass Fulfillment Team',
                if_multiple_records_are_found_action: 'use_first_record',
            }
        )

        const approvalResult = wfa.action(
            action.core.askForApproval,
            { $id: Now.ID['cpr_flow_ask_approval'] },
            {
                record: wfa.dataPill(params.trigger.current, 'reference'),
                table: 'x_temp3_corppass_request',
                approval_reason: 'Approval required for Corporate Pass Request',
                approval_conditions: wfa.approvalRules({
                    conditionType: 'OR',
                    ruleSets: [
                        {
                            action: 'ApprovesRejects',
                            conditionType: 'AND',
                            rules: [
                                [
                                    {
                                        ruleType: 'Any',
                                        users: [],
                                        groups: [wfa.dataPill(approverGroupLookup.Record, 'reference')],
                                        manual: false,
                                    },
                                ],
                            ],
                        },
                    ],
                }),
            }
        )

        wfa.flowLogic.if(
            {
                $id: Now.ID['cpr_flow_if_approved'],
                condition: `${wfa.dataPill(approvalResult.approval_state, 'string')}=approved`,
                label: 'Approved',
            },
            () => {
                wfa.action(
                    action.core.updateRecord,
                    { $id: Now.ID['cpr_flow_set_in_fulfillment'] },
                    {
                        table_name: 'x_temp3_corppass_request',
                        record: wfa.dataPill(params.trigger.current, 'reference'),
                        values: TemplateValue({
                            pass_status: 'in_fulfillment',
                            approval: 'approved',
                            assignment_group: wfa.dataPill(fulfillmentGroupLookup.Record, 'reference'),
                            work_notes: 'Approval granted. Creating fulfillment child task.',
                        }),
                    }
                )

                wfa.action(
                    action.core.createTask,
                    { $id: Now.ID['cpr_flow_create_child_task'] },
                    {
                        task_table: 'x_temp3_corppass_task',
                        wait: false,
                        field_values: TemplateValue({
                            parent: wfa.dataPill(params.trigger.current, 'reference'),
                            short_description: 'Corporate Pass Fulfillment Task',
                            assignment_group: wfa.dataPill(fulfillmentGroupLookup.Record, 'reference'),
                            active: true,
                            state: 1,
                            priority: 3,
                        }),
                    }
                )
            }
        )

        wfa.flowLogic.else(
            {
                $id: Now.ID['cpr_flow_else_rejected'],
            },
            () => {
                wfa.action(
                    action.core.updateRecord,
                    { $id: Now.ID['cpr_flow_set_rejected'] },
                    {
                        table_name: 'x_temp3_corppass_request',
                        record: wfa.dataPill(params.trigger.current, 'reference'),
                        values: TemplateValue({
                            pass_status: 'rejected',
                            approval: 'rejected',
                            active: false,
                            state: 4,
                            work_notes: 'Corporate Pass Request was not approved.',
                        }),
                    }
                )
            }
        )
    }
)
