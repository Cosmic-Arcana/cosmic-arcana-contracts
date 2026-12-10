"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseSpreadCreatedEnvelope = exports.parseSpreadCreatedV1 = exports.SPREAD_CREATED_QUEUE = exports.SPREAD_CREATED_EVENT = void 0;
const contract_violation_error_1 = require("./contract-violation.error");
const event_envelope_1 = require("./event-envelope");
const guards_1 = require("./guards");
exports.SPREAD_CREATED_EVENT = 'spread.created';
/**
 * A BullMQ queue is a work queue, not a topic: every consumer on it competes for jobs.
 * One queue is enough while history-service-api is the only projection.
 */
exports.SPREAD_CREATED_QUEUE = 'spread.created';
const parseSpreadCreatedV1 = (value) => {
    const contract = exports.SPREAD_CREATED_EVENT;
    const event = (0, guards_1.requireRecord)(value, contract);
    if (event.version !== 1) {
        throw new contract_violation_error_1.ContractViolationError(`${contract}: unsupported version ${String(event.version)}`);
    }
    return {
        version: 1,
        eventId: (0, guards_1.requireField)(event, 'eventId', guards_1.isUuid, contract),
        spreadId: (0, guards_1.requireField)(event, 'spreadId', guards_1.isUuid, contract),
        userId: (0, guards_1.requireField)(event, 'userId', guards_1.isUuid, contract),
        occurredAt: (0, guards_1.requireField)(event, 'occurredAt', guards_1.isIsoDateTime, contract),
    };
};
exports.parseSpreadCreatedV1 = parseSpreadCreatedV1;
const parseSpreadCreatedEnvelope = (value) => (0, event_envelope_1.parseEventEnvelope)(value, exports.parseSpreadCreatedV1);
exports.parseSpreadCreatedEnvelope = parseSpreadCreatedEnvelope;
