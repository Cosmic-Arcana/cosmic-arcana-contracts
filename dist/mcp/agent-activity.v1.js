"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseAgentActivityEventV1 = exports.AGENT_ACTIVITY_KINDS = void 0;
const contract_violation_error_1 = require("../contract-violation.error");
const guards_1 = require("../guards");
exports.AGENT_ACTIVITY_KINDS = [
    'session.opened',
    'session.closed',
    'tool.called',
    'tool.completed',
    'tool.failed',
    'resource.read',
];
const parseActor = (value) => {
    const contract = 'agent actor';
    const actor = (0, guards_1.requireRecord)(value, contract);
    const scopes = actor.scopes;
    if (!Array.isArray(scopes) || scopes.some((scope) => typeof scope !== 'string')) {
        throw new contract_violation_error_1.ContractViolationError(`${contract}: invalid scopes`);
    }
    return {
        userId: (0, guards_1.requireField)(actor, 'userId', guards_1.isNonEmptyString, contract),
        agent: typeof actor.agent === 'string' ? actor.agent : null,
        scopes: scopes,
    };
};
const parseAgentActivityEventV1 = (value) => {
    const contract = 'agent activity event';
    const event = (0, guards_1.requireRecord)(value, contract);
    if (event.version !== 1) {
        throw new contract_violation_error_1.ContractViolationError(`${contract}: unsupported version ${String(event.version)}`);
    }
    const kind = event.kind;
    if (!exports.AGENT_ACTIVITY_KINDS.includes(kind)) {
        throw new contract_violation_error_1.ContractViolationError(`${contract}: unknown kind ${String(kind)}`);
    }
    const outcome = event.outcome ?? null;
    if (outcome !== null && outcome !== 'success' && outcome !== 'error') {
        throw new contract_violation_error_1.ContractViolationError(`${contract}: invalid outcome ${String(outcome)}`);
    }
    return {
        version: 1,
        eventId: (0, guards_1.requireField)(event, 'eventId', guards_1.isNonEmptyString, contract),
        sessionId: (0, guards_1.requireField)(event, 'sessionId', guards_1.isNonEmptyString, contract),
        occurredAt: (0, guards_1.requireField)(event, 'occurredAt', guards_1.isIsoDateTime, contract),
        kind: kind,
        actor: parseActor(event.actor),
        target: typeof event.target === 'string' ? event.target : null,
        request: event.request ?? null,
        response: event.response ?? null,
        durationMs: typeof event.durationMs === 'number' ? event.durationMs : null,
        outcome,
        error: event.error && typeof event.error === 'object'
            ? {
                name: String(event.error.name ?? 'Error'),
                message: String(event.error.message ?? ''),
            }
            : null,
    };
};
exports.parseAgentActivityEventV1 = parseAgentActivityEventV1;
