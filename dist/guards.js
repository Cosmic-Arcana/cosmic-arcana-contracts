"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireField = exports.requireRecord = exports.isCorrelationId = exports.isBoolean = exports.isNonEmptyString = exports.isIsoDateTime = exports.isUuid = exports.isRecord = void 0;
const contract_violation_error_1 = require("./contract-violation.error");
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ISO_8601_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,6})?(Z|[+-]\d{2}:\d{2})$/;
const CORRELATION_ID_PATTERN = /^[A-Za-z0-9_-]{8,128}$/;
const isRecord = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);
exports.isRecord = isRecord;
const isUuid = (value) => typeof value === 'string' && UUID_PATTERN.test(value);
exports.isUuid = isUuid;
const isIsoDateTime = (value) => typeof value === 'string' && ISO_8601_PATTERN.test(value) && !Number.isNaN(Date.parse(value));
exports.isIsoDateTime = isIsoDateTime;
const isNonEmptyString = (value) => typeof value === 'string' && value.length > 0;
exports.isNonEmptyString = isNonEmptyString;
const isBoolean = (value) => typeof value === 'boolean';
exports.isBoolean = isBoolean;
const isCorrelationId = (value) => typeof value === 'string' && CORRELATION_ID_PATTERN.test(value);
exports.isCorrelationId = isCorrelationId;
const requireRecord = (value, contract) => {
    if (!(0, exports.isRecord)(value)) {
        throw new contract_violation_error_1.ContractViolationError(`${contract}: expected an object`);
    }
    return value;
};
exports.requireRecord = requireRecord;
const requireField = (record, key, guard, contract) => {
    const value = record[key];
    if (!guard(value)) {
        throw new contract_violation_error_1.ContractViolationError(`${contract}: invalid ${key}`);
    }
    return value;
};
exports.requireField = requireField;
