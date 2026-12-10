export const TAROT_MESSAGE_PATTERNS = {
  createReading: 'tarot.reading.create',
  getReading: 'tarot.reading.get',
} as const;

export const AI_MESSAGE_PATTERNS = {
  drawCards: 'ai.tarot.draw',
  tarotCard: 'ai.tarot.card',
  createPrediction: 'ai.prediction.create',
  interpretReading: 'ai.reading.interpret',
  health: 'ai.health.check',
} as const;

export const HISTORY_MESSAGE_PATTERNS = {
  getHistory: 'history.spreads.get',
  deleteSpread: 'history.spreads.delete',
} as const;

export const NASA_MESSAGE_PATTERNS = {
  cosmicSnapshot: 'nasa.cosmic.snapshot',
  apod: 'nasa.cosmic.apod',
  nearEarthObjects: 'nasa.cosmic.near-earth-objects',
  health: 'nasa.health.check',
} as const;

export type TarotMessagePattern =
  (typeof TAROT_MESSAGE_PATTERNS)[keyof typeof TAROT_MESSAGE_PATTERNS];

export interface CreateTarotReadingRequestV1 {
  question: string;
}

export interface GetTarotReadingRequestV1 {
  readingId: string;
}

export const TAROT_SHUFFLE_OPTIONS = [
  'fisher-yates',
  'random-insertion',
  'random-sort',
  'random-rotation',
  'golden-seed',
] as const;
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

