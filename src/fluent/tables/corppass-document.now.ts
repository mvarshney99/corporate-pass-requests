import { DateTimeColumn, ReferenceColumn, StringColumn, Table } from '@servicenow/sdk/core'

export const x_temp3_corppass_document = Table({
    name: 'x_temp3_corppass_document',
    label: 'Corporate Pass Supporting Document',
    display: 'document_name',
    audit: true,
    accessibleFrom: 'public',
    allowWebServiceAccess: true,
    actions: {
        read: true,
        create: true,
        update: true,
    },
    schema: {
        request: ReferenceColumn({
            label: 'Corporate Pass Request',
            referenceTable: 'x_temp3_corppass_request',
            mandatory: true,
        }),
        document_name: StringColumn({
            label: 'Document Name',
            maxLength: 160,
            mandatory: true,
        }),
        document_type: StringColumn({
            label: 'Document Type',
            maxLength: 60,
            mandatory: true,
            default: 'authorization_letter',
            dropdown: 'dropdown_without_none',
            choices: {
                authorization_letter: { label: 'Authorization Letter', sequence: 10 },
                identity_proof: { label: 'Identity Verification', sequence: 20 },
                role_matrix: { label: 'Role Matrix', sequence: 30 },
                termination_notice: { label: 'Termination Notice', sequence: 40 },
                other: { label: 'Other', sequence: 50 },
            },
        }),
        verification_status: StringColumn({
            label: 'Verification Status',
            maxLength: 40,
            mandatory: true,
            default: 'pending',
            dropdown: 'dropdown_without_none',
            choices: {
                pending: { label: 'Pending', sequence: 10 },
                verified: { label: 'Verified', sequence: 20 },
                rejected: { label: 'Rejected', sequence: 30 },
            },
        }),
        verified_by: ReferenceColumn({
            label: 'Verified By',
            referenceTable: 'sys_user',
            readOnly: true,
        }),
        verified_on: DateTimeColumn({
            label: 'Verified On',
            readOnly: true,
        }),
        notes: StringColumn({
            label: 'Verification Notes',
            maxLength: 1000,
        }),
    },
})
