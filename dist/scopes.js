"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DELEGABLE_SCOPES = exports.HistoryScope = exports.AccountScope = exports.SpreadScope = exports.AgentScope = exports.OidcScope = void 0;
exports.OidcScope = {
    OPENID: 'openid',
    PROFILE: 'profile',
    EMAIL: 'email',
    OFFLINE_ACCESS: 'offline_access',
};
exports.AgentScope = {
    READ: 'agents:read',
    CREATE: 'agents:create',
    GRANT: 'agents:grant',
    REVOKE: 'agents:revoke',
};
exports.SpreadScope = {
    CREATE: 'spreads:create',
    READ: 'spreads:read',
    DELETE: 'spreads:delete',
};
exports.AccountScope = {
    DELETE: 'account:delete',
};
exports.HistoryScope = {
    READ: 'history:read',
    DELETE: 'history:delete',
};
exports.DELEGABLE_SCOPES = [
    exports.SpreadScope.CREATE,
    exports.SpreadScope.READ,
    exports.HistoryScope.READ,
];
