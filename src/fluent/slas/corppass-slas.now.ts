import { Sla } from '@servicenow/sdk/core'

export const corppassRequestResolutionSla = Sla({
    $id: Now.ID['cpr_sla_request_resolution'],
    name: 'Corporate Pass Request Resolution SLA',
    table: 'x_temp3_corppass_request',
    type: 'SLA',
    target: 'resolution',
    active: true,
    duration: Duration({ days: 5 }),
    scheduleSource: 'no_schedule',
    conditions: {
        start: 'active=true',
        pause: 'pass_status=awaiting_user_activation',
        resume: 'pass_status!=awaiting_user_activation',
        stop: 'pass_status=complete^ORpass_status=rejected',
    },
})

export const corppassTaskFulfillmentSla = Sla({
    $id: Now.ID['cpr_sla_task_fulfillment'],
    name: 'Corporate Pass Fulfillment Task SLA',
    table: 'x_temp3_corppass_task',
    type: 'OLA',
    target: 'resolution',
    active: true,
    duration: Duration({ days: 2 }),
    scheduleSource: 'no_schedule',
    conditions: {
        start: 'active=true',
        stop: 'state=3^ORstate=4^ORstate=7',
    },
})
