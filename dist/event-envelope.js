"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseEventEnvelope = void 0;
const guards_1 = require("./guards");
const parseEventEnvelope = (value, parseData) => {
    const contract = 'event envelope';
    const envelope = (0, guards_1.requireRecord)(value, contract);
    const meta = (0, guards_1.requireRecord)(envelope.meta, `${contract} meta`);
    return {
        meta: {
            correlationId: (0, guards_1.requireField)(meta, 'correlationId', guards_1.isCorrelationId, contract),
            producer: (0, guards_1.requireField)(meta, 'producer', guards_1.isNonEmptyString, contract),
        },
        data: parseData(envelope.data),
    };
};
exports.parseEventEnvelope = parseEventEnvelope;
