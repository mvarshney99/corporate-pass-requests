import { default_view, Form, List } from '@servicenow/sdk/core'

export const corppassRequestForm = Form({
    table: 'x_temp3_corppass_request',
    view: default_view,
    sections: [
        {
            caption: 'Corporate Pass Request',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { type: 'table_field', field: 'number' },
                        { type: 'table_field', field: 'request_type' },
                        { type: 'table_field', field: 'pass_status' },
                        { type: 'table_field', field: 'requested_for' },
                        { type: 'table_field', field: 'fin_nric' },
                    ],
                    rightElements: [
                        { type: 'table_field', field: 'entity_uen' },
                        { type: 'table_field', field: 'corppass_role' },
                        { type: 'table_field', field: 'approval' },
                        { type: 'table_field', field: 'assignment_group' },
                        { type: 'table_field', field: 'assigned_to' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { type: 'table_field', field: 'short_description' },
                        { type: 'table_field', field: 'justification' },
                    ],
                },
            ],
        },
        {
            caption: 'Activation & Role Assignment Audit',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { type: 'table_field', field: 'activated_by' },
                        { type: 'table_field', field: 'activated_on' },
                    ],
                    rightElements: [
                        { type: 'table_field', field: 'role_assigned_by' },
                        { type: 'table_field', field: 'role_assigned_on' },
                    ],
                },
            ],
        },
        {
            caption: 'Notes & Activity',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { type: 'table_field', field: 'work_notes' },
                        { type: 'formatter', formatterRef: 'Activities_Filtered' },
                    ],
                },
            ],
        },
    ],
})

// PII Safeguard: fin_nric is intentionally omitted from default list columns.
export const corppassRequestList = List({
    table: 'x_temp3_corppass_request',
    view: default_view,
    columns: [
        'number',
        'request_type',
        'pass_status',
        'requested_for',
        'corppass_role',
        'approval',
        'assignment_group',
        'sys_updated_on',
    ],
})

export const corppassTaskForm = Form({
    table: 'x_temp3_corppass_task',
    view: default_view,
    sections: [
        {
            caption: 'Fulfillment Task',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { type: 'table_field', field: 'number' },
                        { type: 'table_field', field: 'parent' },
                        { type: 'table_field', field: 'task_type' },
                    ],
                    rightElements: [
                        { type: 'table_field', field: 'state' },
                        { type: 'table_field', field: 'assignment_group' },
                        { type: 'table_field', field: 'assigned_to' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { type: 'table_field', field: 'short_description' },
                        { type: 'table_field', field: 'description' },
                        { type: 'table_field', field: 'fulfillment_notes' },
                        { type: 'table_field', field: 'work_notes' },
                        { type: 'formatter', formatterRef: 'Activities_Filtered' },
                    ],
                },
            ],
        },
    ],
})

export const corppassTaskList = List({
    table: 'x_temp3_corppass_task',
    view: default_view,
    columns: ['number', 'parent', 'task_type', 'state', 'assignment_group', 'assigned_to', 'sys_updated_on'],
})

export const corppassDocumentList = List({
    table: 'x_temp3_corppass_document',
    view: default_view,
    columns: ['document_name', 'request', 'document_type', 'verification_status', 'verified_by', 'verified_on'],
})
