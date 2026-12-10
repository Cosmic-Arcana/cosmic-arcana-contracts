"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PREVIOUS_READINGS_LIMIT = exports.MCP_TOOLS = exports.MCP_HTTP_ROUTE = exports.MCP_SERVER_NAME = void 0;
/** Identity of the MCP server an agent connects to, and the tools it may call. */
exports.MCP_SERVER_NAME = 'cosmic-arcana-mcp';
/** Path the MCP transport is mounted on. */
exports.MCP_HTTP_ROUTE = 'mcp';
exports.MCP_TOOLS = {
    previousReadings: 'get_previous_readings',
};
exports.PREVIOUS_READINGS_LIMIT = { min: 1, max: 10, default: 3 };
