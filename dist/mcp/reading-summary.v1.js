"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseReadingSummaryV1 = void 0;
const contract_violation_error_1 = require("../contract-violation.error");
const guards_1 = require("../guards");
const parseReadingCardV1 = (value) => {
    const contract = 'reading card';
    const card = (0, guards_1.requireRecord)(value, contract);
    return {
        name: (0, guards_1.requireField)(card, 'name', guards_1.isNonEmptyString, contract),
        reversed: (0, guards_1.requireField)(card, 'reversed', guards_1.isBoolean, contract),
    };
};
const parseReadingSummaryV1 = (value) => {
    const contract = 'reading summary';
    const reading = (0, guards_1.requireRecord)(value, contract);
    if (!Array.isArray(reading.cards)) {
        throw new contract_violation_error_1.ContractViolationError(`${contract}: invalid cards`);
    }
    return {
        id: (0, guards_1.requireField)(reading, 'id', guards_1.isNonEmptyString, contract),
        readAt: (0, guards_1.requireField)(reading, 'readAt', guards_1.isIsoDateTime, contract),
        topic: (0, guards_1.requireField)(reading, 'topic', guards_1.isNonEmptyString, contract),
        spread: (0, guards_1.requireField)(reading, 'spread', guards_1.isNonEmptyString, contract),
        cards: reading.cards.map(parseReadingCardV1),
        summary: (0, guards_1.requireField)(reading, 'summary', guards_1.isNonEmptyString, contract),
    };
};
exports.parseReadingSummaryV1 = parseReadingSummaryV1;
