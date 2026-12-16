import 'reflect-metadata';
import { Type } from 'class-transformer';
import {
  Allow,
  ArrayNotEmpty,
  IsArray,
  IsBoolean,
  IsDateString,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { TAROT_SHUFFLE_OPTIONS } from './tarot-message-patterns.js';

export class AuthenticatedRpcMetaDto {
  @IsString()
  @Matches(/^Bearer\s+\S+$/i)
  authorization!: string;

  @IsOptional()
  @IsDateString()
  issuedAt?: string;

  @IsOptional()
  @IsString()
  origin?: string;
}

export class HealthCheckRpcDto {
  @IsIn(['liveness'])
  probe!: 'liveness';
}

export class CreateTarotReadingDataDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(1_000)
  question!: string;
}

export class CreateTarotReadingRpcDto {
  @ValidateNested()
  @Type(() => AuthenticatedRpcMetaDto)
  meta!: AuthenticatedRpcMetaDto;

  @ValidateNested()
  @Type(() => CreateTarotReadingDataDto)
  data!: CreateTarotReadingDataDto;
}

export class GetTarotReadingDataDto {
  @IsUUID()
  readingId!: string;
}

export class GetTarotReadingRpcDto {
  @ValidateNested()
  @Type(() => AuthenticatedRpcMetaDto)
  meta!: AuthenticatedRpcMetaDto;

  @ValidateNested()
  @Type(() => GetTarotReadingDataDto)
  data!: GetTarotReadingDataDto;
}

export class DrawTarotCardsDataDto {
  @IsUUID()
  userId!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(1_000)
  question!: string;

  @IsString()
  @IsIn(['three-card'])
  spreadId!: string;

  @IsOptional()
  @IsIn([...TAROT_SHUFFLE_OPTIONS])
  shuffle?: (typeof TAROT_SHUFFLE_OPTIONS)[number];

  @IsDateString()
  askedAt!: string;
}

export class DrawTarotCardsRpcDto {
  @ValidateNested()
  @Type(() => AuthenticatedRpcMetaDto)
  meta!: AuthenticatedRpcMetaDto;

  @ValidateNested()
  @Type(() => DrawTarotCardsDataDto)
  data!: DrawTarotCardsDataDto;
}

export class GetTarotCardDataDto {
  @IsString()
  @IsNotEmpty()
  cardId!: string;
}

export class GetTarotCardRpcDto {
  @ValidateNested()
  @Type(() => AuthenticatedRpcMetaDto)
  meta!: AuthenticatedRpcMetaDto;

  @ValidateNested()
  @Type(() => GetTarotCardDataDto)
  data!: GetTarotCardDataDto;
}

export class DrawnTarotCardDto {
  @IsString()
  @IsNotEmpty()
  positionKey!: string;

  @IsString()
  @IsNotEmpty()
  positionLabel!: string;

  @IsString()
  @IsNotEmpty()
  cardId!: string;

  @IsString()
  @IsNotEmpty()
  cardName!: string;

  @IsBoolean()
  reversed!: boolean;

  @IsArray()
  @IsString({ each: true })
  keywords!: string[];

  @IsString()
  @IsNotEmpty()
  meaning!: string;
}

export class InterpretTarotReadingDataDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(1_000)
  question!: string;

  @IsArray()
  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => DrawnTarotCardDto)
  cards!: DrawnTarotCardDto[];

  @IsOptional()
  @Allow()
  cosmic?: unknown;
}

export class InterpretTarotReadingRpcDto {
  @ValidateNested()
  @Type(() => AuthenticatedRpcMetaDto)
  meta!: AuthenticatedRpcMetaDto;

  @ValidateNested()
  @Type(() => InterpretTarotReadingDataDto)
  data!: InterpretTarotReadingDataDto;
}
