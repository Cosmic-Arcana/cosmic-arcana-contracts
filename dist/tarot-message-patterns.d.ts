export declare const TAROT_MESSAGE_PATTERNS: {
    readonly createReading: "tarot.reading.create";
    readonly getReading: "tarot.reading.get";
};
export declare const AI_MESSAGE_PATTERNS: {
    readonly drawCards: "ai.tarot.draw";
    readonly tarotCard: "ai.tarot.card";
    readonly createPrediction: "ai.prediction.create";
    readonly interpretReading: "ai.reading.interpret";
    readonly health: "ai.health.check";
};
export declare const HISTORY_MESSAGE_PATTERNS: {
    readonly getHistory: "history.spreads.get";
    readonly deleteSpread: "history.spreads.delete";
};
export declare const NASA_MESSAGE_PATTERNS: {
    readonly cosmicSnapshot: "nasa.cosmic.snapshot";
    readonly apod: "nasa.cosmic.apod";
    readonly nearEarthObjects: "nasa.cosmic.near-earth-objects";
    readonly health: "nasa.health.check";
};
export type TarotMessagePattern = (typeof TAROT_MESSAGE_PATTERNS)[keyof typeof TAROT_MESSAGE_PATTERNS];
export interface CreateTarotReadingRequestV1 {
    question: string;
}
export interface GetTarotReadingRequestV1 {
    readingId: string;
}
export declare const TAROT_SHUFFLE_OPTIONS: readonly ["fisher-yates", "random-insertion", "random-sort", "random-rotation", "golden-seed"];
export type TarotShuffleOptionV1 = (typeof TAROT_SHUFFLE_OPTIONS)[number];
export interface DrawTarotCardsRequestV1 {
    userId: string;
    question: string;
    spreadId: string;
    shuffle?: TarotShuffleOptionV1;
    askedAt: string;
}
export interface DrawnTarotCardV1 {
    positionKey: string;
    positionLabel: string;
    cardId: string;
    cardName: string;
    reversed: boolean;
    keywords: readonly string[];
    meaning: string;
}
export interface DrawTarotCardsResponseV1 {
    spreadId: string;
    shuffle: TarotShuffleOptionV1;
    cards: DrawnTarotCardV1[];
}
export interface InterpretTarotReadingRequestV1 {
    question: string;
    cards: DrawnTarotCardV1[];
    cosmic?: unknown;
}
export interface InterpretTarotReadingResponseV1 {
    interpretation: string;
    fictional: true;
}
