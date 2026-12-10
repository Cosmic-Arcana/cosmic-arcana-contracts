import { TAROT_SHUFFLE_OPTIONS } from './tarot-message-patterns';
export declare class AuthenticatedRpcMetaDto {
    authorization: string;
    issuedAt?: string;
    origin?: string;
}
export declare class HealthCheckRpcDto {
    probe: 'liveness';
}
export declare class CreateTarotReadingDataDto {
    question: string;
}
export declare class CreateTarotReadingRpcDto {
    meta: AuthenticatedRpcMetaDto;
    data: CreateTarotReadingDataDto;
}
export declare class GetTarotReadingDataDto {
    readingId: string;
}
export declare class GetTarotReadingRpcDto {
    meta: AuthenticatedRpcMetaDto;
    data: GetTarotReadingDataDto;
}
export declare class DrawTarotCardsDataDto {
    userId: string;
    question: string;
    spreadId: string;
    shuffle?: (typeof TAROT_SHUFFLE_OPTIONS)[number];
    askedAt: string;
}
export declare class DrawTarotCardsRpcDto {
    meta: AuthenticatedRpcMetaDto;
    data: DrawTarotCardsDataDto;
}
export declare class GetTarotCardDataDto {
    cardId: string;
}
export declare class GetTarotCardRpcDto {
    meta: AuthenticatedRpcMetaDto;
    data: GetTarotCardDataDto;
}
export declare class DrawnTarotCardDto {
    positionKey: string;
    positionLabel: string;
    cardId: string;
    cardName: string;
    reversed: boolean;
    keywords: string[];
    meaning: string;
}
export declare class InterpretTarotReadingDataDto {
    question: string;
    cards: DrawnTarotCardDto[];
    cosmic?: unknown;
}
export declare class InterpretTarotReadingRpcDto {
    meta: AuthenticatedRpcMetaDto;
    data: InterpretTarotReadingDataDto;
}
