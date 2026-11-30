import { StringColumn, Table } from '@servicenow/sdk/core'

export const x_temp3_corppass_task = Table({
    name: 'x_temp3_corppass_task',
    label: 'Corporate Pass Fulfillment Task',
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
        prefix: 'CPT',
        number: 1000,
        numberOfDigits: 7,
    },
    schema: {
        task_type: StringColumn({
            label: 'Task Type',
            maxLength: 40,
            mandatory: true,
            default: 'provision',
            choices: {
                provision: { label: 'Provision Pass', sequence: 10 },
                modify: { label: 'Modify Pass', sequence: 20 },
                revoke: { label: 'Revoke Pass', sequence: 30 },
            },
        }),
        fulfillment_notes: StringColumn({
            label: 'Fulfillment Notes',
            maxLength: 1000,
        }),
    },
})
