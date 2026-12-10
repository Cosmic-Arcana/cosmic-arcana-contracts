export interface SpreadCardV1 {
    positionKey: string;
    cardId: string;
    reversed: boolean;
}
/** tarot-service-api's `GET /spreads/:spreadId` response: the source-of-truth spread. */
export interface SpreadDetailsV1 {
    spreadId: string;
    userId: string;
    question: string;
    cards: SpreadCardV1[];
    prediction: string;
    createdAt: string;
}
export declare const parseSpreadDetailsV1: (value: unknown) => SpreadDetailsV1;
