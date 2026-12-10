"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseSpreadDetailsV1 = void 0;
const contract_violation_error_1 = require("./contract-violation.error");
const guards_1 = require("./guards");
const parseSpreadCardV1 = (value) => {
    const contract = 'spread card';
    const card = (0, guards_1.requireRecord)(value, contract);
    return {
        positionKey: (0, guards_1.requireField)(card, 'positionKey', guards_1.isNonEmptyString, contract),
        cardId: (0, guards_1.requireField)(card, 'cardId', guards_1.isNonEmptyString, contract),
        reversed: (0, guards_1.requireField)(card, 'reversed', guards_1.isBoolean, contract),
    };
};
const parseSpreadDetailsV1 = (value) => {
    const contract = 'spread details';
    const spread = (0, guards_1.requireRecord)(value, contract);
    if (!Array.isArray(spread.cards)) {
        throw new contract_violation_error_1.ContractViolationError(`${contract}: invalid cards`);
    }
    return {
        spreadId: (0, guards_1.requireField)(spread, 'spreadId', guards_1.isUuid, contract),
        userId: (0, guards_1.requireField)(spread, 'userId', guards_1.isUuid, contract),
        question: (0, guards_1.requireField)(spread, 'question', guards_1.isNonEmptyString, contract),
        cards: spread.cards.map(parseSpreadCardV1),
        prediction: (0, guards_1.requireField)(spread, 'prediction', guards_1.isNonEmptyString, contract),
        createdAt: (0, guards_1.requireField)(spread, 'createdAt', guards_1.isIsoDateTime, contract),
    };
};
exports.parseSpreadDetailsV1 = parseSpreadDetailsV1;
