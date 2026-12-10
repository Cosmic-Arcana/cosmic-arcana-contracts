export declare const OidcScope: {
    readonly OPENID: "openid";
    readonly PROFILE: "profile";
    readonly EMAIL: "email";
    readonly OFFLINE_ACCESS: "offline_access";
};
export declare const AgentScope: {
    readonly READ: "agents:read";
    readonly CREATE: "agents:create";
    readonly GRANT: "agents:grant";
    readonly REVOKE: "agents:revoke";
};
export declare const SpreadScope: {
    readonly CREATE: "spreads:create";
    readonly READ: "spreads:read";
    readonly DELETE: "spreads:delete";
};
export declare const AccountScope: {
    readonly DELETE: "account:delete";
};
export declare const HistoryScope: {
    readonly READ: "history:read";
    readonly DELETE: "history:delete";
};
type ValuesOf<T> = T[keyof T];
export type Scope = ValuesOf<typeof OidcScope> | ValuesOf<typeof AgentScope> | ValuesOf<typeof AccountScope> | ValuesOf<typeof SpreadScope> | ValuesOf<typeof HistoryScope>;
export declare const DELEGABLE_SCOPES: readonly ["spreads:create", "spreads:read", "history:read"];
export type DelegableScope = (typeof DELEGABLE_SCOPES)[number];
export {};
