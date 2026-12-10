/**
 * Who the MCP server is serving. `userId` comes from the on-behalf-of token's `sub`, `agent` from
 * its `act` claim: the agent acts for the user, it is never the user.
 */
export interface AgentActorV1 {
    userId: string;
    agent: string | null;
    scopes: string[];
}
export declare const AGENT_ACTIVITY_KINDS: readonly ["session.opened", "session.closed", "tool.called", "tool.completed", "tool.failed", "resource.read"];
export type AgentActivityKindV1 = (typeof AGENT_ACTIVITY_KINDS)[number];
/**
 * One line of the agent's activity feed. Payloads are already redacted by the producer: this
 * contract carries what a user may watch, not raw tool traffic.
 */
export interface AgentActivityEventV1 {
    version: 1;
    eventId: string;
    sessionId: string;
    occurredAt: string;
    kind: AgentActivityKindV1;
    actor: AgentActorV1;
    target: string | null;
    request: unknown;
    response: unknown;
    durationMs: number | null;
    outcome: 'success' | 'error' | null;
    error: {
        name: string;
        message: string;
    } | null;
}
export interface AgentSessionV1 {
    sessionId: string;
    actor: AgentActorV1;
    startedAt: string;
    lastSeenAt: string;
    open: boolean;
    toolCalls: number;
    errors: number;
}
export interface AgentActivityFeedV1 {
    sessions: AgentSessionV1[];
    events: AgentActivityEventV1[];
}
export declare const parseAgentActivityEventV1: (value: unknown) => AgentActivityEventV1;
