import type { ReadingSummaryV1 } from './reading-summary.v1';
/** Identity of the MCP server an agent connects to, and the tools it may call. */
export declare const MCP_SERVER_NAME = "cosmic-arcana-mcp";
/** Path the MCP transport is mounted on. */
export declare const MCP_HTTP_ROUTE = "mcp";
export declare const MCP_TOOLS: {
    readonly previousReadings: "get_previous_readings";
};
export type McpToolName = (typeof MCP_TOOLS)[keyof typeof MCP_TOOLS];
export declare const PREVIOUS_READINGS_LIMIT: {
    readonly min: 1;
    readonly max: 10;
    readonly default: 3;
};
export interface PreviousReadingsInputV1 {
    limit: number;
}
export interface PreviousReadingsOutputV1 {
    readings: ReadingSummaryV1[];
}
