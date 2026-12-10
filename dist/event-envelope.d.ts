export interface EventMeta {
    correlationId: string;
    producer: string;
}
/**
 * Broker wrapper for a domain event. Correlation metadata travels beside the event, so the
 * event itself stays a thin domain fact.
 */
export interface EventEnvelope<TEvent> {
    meta: EventMeta;
    data: TEvent;
}
export declare const parseEventEnvelope: <TEvent>(value: unknown, parseData: (data: unknown) => TEvent) => EventEnvelope<TEvent>;
