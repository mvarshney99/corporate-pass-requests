import test from 'node:test'
import assert from 'node:assert/strict'
import {
    buildDefaultShortDescription,
    getImmutableFieldViolation,
    getNextStatusAfterFulfillment,
    getTaskTypeForRequest,
    isRoleRequiredForTransition,
    isValidFinNric,
    maskFinNricLast4,
    normalizeFinNric,
    PASS_STATUSES,
    REQUEST_TYPES,
    TASK_TYPES,
} from '../corppass-logic.js'

test('normalizeFinNric trims whitespace and uppercases input', () => {
    assert.equal(normalizeFinNric('  s1234567a '), 'S1234567A')
    assert.equal(normalizeFinNric(null), '')
})

test('isValidFinNric accepts valid S, T, F, G, M identifiers and rejects malformed values', () => {
    assert.equal(isValidFinNric('S1234567A'), true)
    assert.equal(isValidFinNric('t7654321z'), true)
    assert.equal(isValidFinNric('F1234567N'), true)
    assert.equal(isValidFinNric('G9876543M'), true)
    assert.equal(isValidFinNric('M0000001K'), true)

    assert.equal(isValidFinNric('A1234567B'), false)
    assert.equal(isValidFinNric('S123456A'), false)
    assert.equal(isValidFinNric('S12345678A'), false)
    assert.equal(isValidFinNric('S12345671'), false)
    assert.equal(isValidFinNric(''), false)
})

test('maskFinNricLast4 shows only the last 4 characters', () => {
    assert.equal(maskFinNricLast4('s1234567a'), '*****567A')
    assert.equal(maskFinNricLast4('G9876543M'), '*****543M')
    assert.equal(maskFinNricLast4(''), '****')
})

test('buildDefaultShortDescription formats readable request summary', () => {
    assert.equal(buildDefaultShortDescription('new', 'Mohit Varshney'), 'Corporate Pass New Request - Mohit Varshney')
    assert.equal(buildDefaultShortDescription('terminate', ''), 'Corporate Pass Terminate Request')
})

test('getNextStatusAfterFulfillment routes New, Change, and Terminate accurately', () => {
    assert.equal(getNextStatusAfterFulfillment(REQUEST_TYPES.NEW), PASS_STATUSES.AWAITING_USER_ACTIVATION)
    assert.equal(getNextStatusAfterFulfillment(REQUEST_TYPES.CHANGE), PASS_STATUSES.PENDING_ROLE_ASSIGNMENT)
    assert.equal(getNextStatusAfterFulfillment(REQUEST_TYPES.TERMINATE), PASS_STATUSES.COMPLETE)
})

test('getTaskTypeForRequest maps request_type to child task_type', () => {
    assert.equal(getTaskTypeForRequest(REQUEST_TYPES.NEW), TASK_TYPES.PROVISION)
    assert.equal(getTaskTypeForRequest(REQUEST_TYPES.CHANGE), TASK_TYPES.MODIFY)
    assert.equal(getTaskTypeForRequest(REQUEST_TYPES.TERMINATE), TASK_TYPES.REVOKE)
})

test('isRoleRequiredForTransition enforces Corporate Pass role for New and Change requests', () => {
    assert.equal(isRoleRequiredForTransition(REQUEST_TYPES.NEW, PASS_STATUSES.OPEN), true)
    assert.equal(isRoleRequiredForTransition(REQUEST_TYPES.NEW, PASS_STATUSES.AWAITING_APPROVAL), true)
    assert.equal(isRoleRequiredForTransition(REQUEST_TYPES.CHANGE, PASS_STATUSES.OPEN), true)
    assert.equal(isRoleRequiredForTransition(REQUEST_TYPES.TERMINATE, PASS_STATUSES.OPEN), false)
    assert.equal(isRoleRequiredForTransition(REQUEST_TYPES.NEW, PASS_STATUSES.REJECTED), false)
})

test('getImmutableFieldViolation locks request_type and fin_nric after submission while permitting closure wipe', () => {
    // Editable while Open (including transition from Open to Awaiting Approval)
    assert.equal(
        getImmutableFieldViolation({
            previousStatus: PASS_STATUSES.OPEN,
            currentStatus: PASS_STATUSES.AWAITING_APPROVAL,
            previousRequestType: REQUEST_TYPES.NEW,
            currentRequestType: REQUEST_TYPES.CHANGE,
            previousFinNric: 'S1234567A',
            currentFinNric: 'S7654321Z',
        }),
        null
    )

    // Unchanged request_type and fin_nric allowed during downstream updates
    assert.equal(
        getImmutableFieldViolation({
            previousStatus: PASS_STATUSES.AWAITING_USER_ACTIVATION,
            currentStatus: PASS_STATUSES.PENDING_ROLE_ASSIGNMENT,
            previousRequestType: REQUEST_TYPES.NEW,
            currentRequestType: REQUEST_TYPES.NEW,
            previousFinNric: 'S1234567A',
            currentFinNric: ' s1234567a ',
        }),
        null
    )

    // Blocks request_type change after submission
    assert.match(
        getImmutableFieldViolation({
            previousStatus: PASS_STATUSES.AWAITING_APPROVAL,
            currentStatus: PASS_STATUSES.AWAITING_APPROVAL,
            previousRequestType: REQUEST_TYPES.NEW,
            currentRequestType: REQUEST_TYPES.TERMINATE,
            previousFinNric: 'S1234567A',
            currentFinNric: 'S1234567A',
        }) || '',
        /Request Type cannot be modified/
    )

    // Blocks fin_nric change after submission in non-closing states
    assert.match(
        getImmutableFieldViolation({
            previousStatus: PASS_STATUSES.IN_FULFILLMENT,
            currentStatus: PASS_STATUSES.IN_FULFILLMENT,
            previousRequestType: REQUEST_TYPES.NEW,
            currentRequestType: REQUEST_TYPES.NEW,
            previousFinNric: 'S1234567A',
            currentFinNric: 'G9876543M',
        }) || '',
        /FIN \/ NRIC cannot be modified/
    )

    // Allows wiping fin_nric to empty string when closing (Complete or Rejected)
    assert.equal(
        getImmutableFieldViolation({
            previousStatus: PASS_STATUSES.PENDING_ROLE_ASSIGNMENT,
            currentStatus: PASS_STATUSES.COMPLETE,
            previousRequestType: REQUEST_TYPES.NEW,
            currentRequestType: REQUEST_TYPES.NEW,
            previousFinNric: 'S1234567A',
            currentFinNric: '',
        }),
        null
    )
    assert.equal(
        getImmutableFieldViolation({
            previousStatus: PASS_STATUSES.AWAITING_APPROVAL,
            currentStatus: PASS_STATUSES.REJECTED,
            previousRequestType: REQUEST_TYPES.NEW,
            currentRequestType: REQUEST_TYPES.NEW,
            previousFinNric: 'S1234567A',
            currentFinNric: '',
        }),
        null
    )
})
