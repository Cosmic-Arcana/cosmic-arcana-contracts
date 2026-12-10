export interface RpcError {
    code: string;
    message: string;
    correlationId: string;
    retryable: boolean;
}
export declare const RPC_CORRELATION_ID_METADATA_KEY = "x-correlation-id";
