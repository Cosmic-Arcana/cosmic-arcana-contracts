/**
 * What the agent is allowed to see about a past reading. Deliberately a summary: the agent gets
 * enough to reason about history without the full prediction text of every past reading.
 */
export interface ReadingCardV1 {
    name: string;
    reversed: boolean;
}
export interface ReadingSummaryV1 {
    id: string;
    readAt: string;
    topic: string;
    spread: string;
    cards: ReadingCardV1[];
    summary: string;
}
export declare const parseReadingSummaryV1: (value: unknown) => ReadingSummaryV1;
