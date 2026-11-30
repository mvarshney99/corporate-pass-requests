/**
 * Pure domain logic for Corporate Pass Requests (zero Glide dependencies so it
 * can be unit-tested off-platform and reused across Business Rules and handlers).
 */

export const REQUEST_TYPES = Object.freeze({
    NEW: 'new',
    CHANGE: 'change',
    TERMINATE: 'terminate',
})

export const PASS_STATUSES = Object.freeze({
    OPEN: 'open',
    AWAITING_APPROVAL: 'awaiting_approval',
    IN_FULFILLMENT: 'in_fulfillment',
    AWAITING_USER_ACTIVATION: 'awaiting_user_activation',
    PENDING_ROLE_ASSIGNMENT: 'pending_role_assignment',
    COMPLETE: 'complete',
    REJECTED: 'rejected',
})

export const TASK_TYPES = Object.freeze({
    PROVISION: 'provision',
    MODIFY: 'modify',
    REVOKE: 'revoke',
})

const FIN_NRIC_REGEX = /^[STFGM]\d{7}[A-Z]$/

/**
 * Normalizes a FIN/NRIC string by trimming whitespace and uppercasing.
 * @param {string | null | undefined} value
 * @returns {string}
 */
export function normalizeFinNric(value) {
    return typeof value === 'string' ? value.trim().toUpperCase() : ''
}

/**
 * Validates Singapore FIN/NRIC format (^[STFGM]\d{7}[A-Z]$).
 * @param {string | null | undefined} value
 * @returns {boolean}
 */
export function isValidFinNric(value) {
    const normalized = normalizeFinNric(value)
    return FIN_NRIC_REGEX.test(normalized)
}

/**
 * Returns the next parent pass_status once the fulfillment child task completes.
 * - new       -> awaiting_user_activation (user must activate before role assignment)
 * - change    -> pending_role_assignment  (pass already active; skip user activation)
 * - terminate -> complete                 (revocation done; close immediately)
 * @param {string} requestType
 * @returns {string}
 */
export function getNextStatusAfterFulfillment(requestType) {
    switch (requestType) {
        case REQUEST_TYPES.NEW:
            return PASS_STATUSES.AWAITING_USER_ACTIVATION
        case REQUEST_TYPES.CHANGE:
            return PASS_STATUSES.PENDING_ROLE_ASSIGNMENT
        case REQUEST_TYPES.TERMINATE:
            return PASS_STATUSES.COMPLETE
        default:
            return PASS_STATUSES.AWAITING_USER_ACTIVATION
    }
}

/**
 * Maps parent request_type to child fulfillment task_type.
 * @param {string} requestType
 * @returns {string}
 */
export function getTaskTypeForRequest(requestType) {
    switch (requestType) {
        case REQUEST_TYPES.CHANGE:
            return TASK_TYPES.MODIFY
        case REQUEST_TYPES.TERMINATE:
            return TASK_TYPES.REVOKE
        case REQUEST_TYPES.NEW:
        default:
            return TASK_TYPES.PROVISION
    }
}

/**
 * Determines whether a Corporate Pass role selection is required for the given request type and status.
 * @param {string} requestType
 * @param {string} passStatus
 * @returns {boolean}
 */
export function isRoleRequiredForTransition(requestType, passStatus) {
    if (requestType === REQUEST_TYPES.TERMINATE) {
        return false
    }
    return passStatus !== PASS_STATUSES.OPEN && passStatus !== PASS_STATUSES.REJECTED
}
