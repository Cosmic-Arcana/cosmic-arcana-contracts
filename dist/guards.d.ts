export type Guard<T> = (value: unknown) => value is T;
export declare const isRecord: (value: unknown) => value is Record<string, unknown>;
export declare const isUuid: Guard<string>;
export declare const isIsoDateTime: Guard<string>;
export declare const isNonEmptyString: Guard<string>;
export declare const isBoolean: Guard<boolean>;
export declare const isCorrelationId: Guard<string>;
export declare const requireRecord: (value: unknown, contract: string) => Record<string, unknown>;
export declare const requireField: <T>(record: Record<string, unknown>, key: string, guard: Guard<T>, contract: string) => T;
