import { type EventEnvelope } from './event-envelope';
export declare const SPREAD_CREATED_EVENT = "spread.created";
/**
 * A BullMQ queue is a work queue, not a topic: every consumer on it competes for jobs.
 * One queue is enough while history-service-api is the only projection.
 */
export declare const SPREAD_CREATED_QUEUE = "spread.created";
/** Thin past-tense fact. Consumers that need the spread's content re-query tarot-service-api. */
export interface SpreadCreatedV1 {
    version: 1;
    eventId: string;
    spreadId: string;
    userId: string;
    occurredAt: string;
}
export type SpreadCreatedEnvelope = EventEnvelope<SpreadCreatedV1>;
export declare const parseSpreadCreatedV1: (value: unknown) => SpreadCreatedV1;
export declare const parseSpreadCreatedEnvelope: (value: unknown) => SpreadCreatedEnvelope;
