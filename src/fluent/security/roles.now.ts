import { Role } from '@servicenow/sdk/core'

export const requesterRole = Role({
    name: 'x_temp3_corppass.requester',
    description: 'Allows users to submit Corporate Pass requests, upload supporting documents, and confirm pass activation.',
})

export const approverRole = Role({
    name: 'x_temp3_corppass.approver',
    description: 'Allows approvers to review and approve or reject Corporate Pass requests.',
})

export const fulfillerRole = Role({
    name: 'x_temp3_corppass.fulfiller',
    description: 'Allows fulfillment team members to execute provisioning, change, and revocation tasks and verify documents.',
})

export const auditorRole = Role({
    name: 'x_temp3_corppass.auditor',
    description: 'Provides read-only audit access to Corporate Pass requests, tasks, documents, and dashboards (excluding raw PII).',
})

export const adminRole = Role({
    name: 'x_temp3_corppass.admin',
    scopedAdmin: true,
    description: 'Corporate Pass Admin Team role responsible for role assignment, request closure, and application administration.',
    containsRoles: [requesterRole, approverRole, fulfillerRole, auditorRole],
})
