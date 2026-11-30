import { DateTimeColumn, ReferenceColumn, StringColumn, Table } from '@servicenow/sdk/core'

export const x_temp3_corppass_request = Table({
    name: 'x_temp3_corppass_request',
    label: 'Corporate Pass Request',
    extends: 'task',
    audit: true,
    accessibleFrom: 'public',
    allowWebServiceAccess: true,
    actions: {
        read: true,
        create: true,
        update: true,
    },
    autoNumber: {
        prefix: 'CPR',
        number: 1000,
        numberOfDigits: 7,
    },
    schema: {
        request_type: StringColumn({
            label: 'Request Type',
            maxLength: 40,
            mandatory: true,
            default: 'new',
            choices: {
                new: { label: 'New', sequence: 10 },
                change: { label: 'Change', sequence: 20 },
                terminate: { label: 'Terminate', sequence: 30 },
            },
        }),
        pass_status: StringColumn({
            label: 'Pass Status',
            maxLength: 40,
            mandatory: true,
            default: 'open',
            choices: {
                open: { label: 'Open', sequence: 10 },
                awaiting_approval: { label: 'Awaiting Approval', sequence: 20 },
                in_fulfillment: { label: 'In Fulfillment', sequence: 30 },
                awaiting_user_activation: { label: 'Awaiting User Activation', sequence: 40 },
                pending_role_assignment: { label: 'Pending Role Assignment', sequence: 50 },
                complete: { label: 'Complete', sequence: 60 },
                rejected: { label: 'Rejected', sequence: 70 },
            },
        }),
        requested_for: ReferenceColumn({
            label: 'Requested For',
            referenceTable: 'sys_user',
            mandatory: true,
        }),
        fin_nric: StringColumn({
            label: 'FIN / NRIC',
            maxLength: 20,
            mandatory: true,
        }),
        entity_uen: StringColumn({
            label: 'Entity UEN',
            maxLength: 20,
        }),
        corppass_role: StringColumn({
            label: 'Corporate Pass Role',
            maxLength: 60,
            choices: {
                admin_user: { label: 'Corppass Admin', sequence: 10 },
                approver_entity: { label: 'Approver', sequence: 20 },
                preparer: { label: 'Preparer', sequence: 30 },
                acceptor: { label: 'Acceptor', sequence: 40 },
                enquiry_user: { label: 'Enquiry User', sequence: 50 },
            },
        }),
        justification: StringColumn({
            label: 'Business Justification',
            maxLength: 1000,
        }),
        activated_on: DateTimeColumn({
            label: 'Activated On',
            readOnly: true,
        }),
        activated_by: ReferenceColumn({
            label: 'Activated By',
            referenceTable: 'sys_user',
            readOnly: true,
        }),
        role_assigned_on: DateTimeColumn({
            label: 'Role Assigned On',
            readOnly: true,
        }),
        role_assigned_by: ReferenceColumn({
            label: 'Role Assigned By',
            referenceTable: 'sys_user',
            readOnly: true,
        }),
    },
})
