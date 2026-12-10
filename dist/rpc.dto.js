"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InterpretTarotReadingRpcDto = exports.InterpretTarotReadingDataDto = exports.DrawnTarotCardDto = exports.GetTarotCardRpcDto = exports.GetTarotCardDataDto = exports.DrawTarotCardsRpcDto = exports.DrawTarotCardsDataDto = exports.GetTarotReadingRpcDto = exports.GetTarotReadingDataDto = exports.CreateTarotReadingRpcDto = exports.CreateTarotReadingDataDto = exports.HealthCheckRpcDto = exports.AuthenticatedRpcMetaDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const tarot_message_patterns_1 = require("./tarot-message-patterns");
class AuthenticatedRpcMetaDto {
    authorization;
    issuedAt;
    origin;
}
exports.AuthenticatedRpcMetaDto = AuthenticatedRpcMetaDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^Bearer\s+\S+$/i),
    __metadata("design:type", String)
], AuthenticatedRpcMetaDto.prototype, "authorization", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], AuthenticatedRpcMetaDto.prototype, "issuedAt", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AuthenticatedRpcMetaDto.prototype, "origin", void 0);
class HealthCheckRpcDto {
    probe;
}
exports.HealthCheckRpcDto = HealthCheckRpcDto;
__decorate([
    (0, class_validator_1.IsIn)(['liveness']),
    __metadata("design:type", String)
], HealthCheckRpcDto.prototype, "probe", void 0);
class CreateTarotReadingDataDto {
    question;
}
exports.CreateTarotReadingDataDto = CreateTarotReadingDataDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(1_000),
    __metadata("design:type", String)
], CreateTarotReadingDataDto.prototype, "question", void 0);
class CreateTarotReadingRpcDto {
    meta;
    data;
}
exports.CreateTarotReadingRpcDto = CreateTarotReadingRpcDto;
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => AuthenticatedRpcMetaDto),
    __metadata("design:type", AuthenticatedRpcMetaDto)
], CreateTarotReadingRpcDto.prototype, "meta", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => CreateTarotReadingDataDto),
    __metadata("design:type", CreateTarotReadingDataDto)
], CreateTarotReadingRpcDto.prototype, "data", void 0);
class GetTarotReadingDataDto {
    readingId;
}
exports.GetTarotReadingDataDto = GetTarotReadingDataDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], GetTarotReadingDataDto.prototype, "readingId", void 0);
class GetTarotReadingRpcDto {
    meta;
    data;
}
exports.GetTarotReadingRpcDto = GetTarotReadingRpcDto;
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => AuthenticatedRpcMetaDto),
    __metadata("design:type", AuthenticatedRpcMetaDto)
], GetTarotReadingRpcDto.prototype, "meta", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => GetTarotReadingDataDto),
    __metadata("design:type", GetTarotReadingDataDto)
], GetTarotReadingRpcDto.prototype, "data", void 0);
class DrawTarotCardsDataDto {
    userId;
    question;
    spreadId;
    shuffle;
    askedAt;
}
exports.DrawTarotCardsDataDto = DrawTarotCardsDataDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], DrawTarotCardsDataDto.prototype, "userId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(1_000),
    __metadata("design:type", String)
], DrawTarotCardsDataDto.prototype, "question", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['three-card']),
    __metadata("design:type", String)
], DrawTarotCardsDataDto.prototype, "spreadId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)([...tarot_message_patterns_1.TAROT_SHUFFLE_OPTIONS]),
    __metadata("design:type", Object)
], DrawTarotCardsDataDto.prototype, "shuffle", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], DrawTarotCardsDataDto.prototype, "askedAt", void 0);
class DrawTarotCardsRpcDto {
    meta;
    data;
}
exports.DrawTarotCardsRpcDto = DrawTarotCardsRpcDto;
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => AuthenticatedRpcMetaDto),
    __metadata("design:type", AuthenticatedRpcMetaDto)
], DrawTarotCardsRpcDto.prototype, "meta", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => DrawTarotCardsDataDto),
    __metadata("design:type", DrawTarotCardsDataDto)
], DrawTarotCardsRpcDto.prototype, "data", void 0);
class GetTarotCardDataDto {
    cardId;
}
exports.GetTarotCardDataDto = GetTarotCardDataDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], GetTarotCardDataDto.prototype, "cardId", void 0);
class GetTarotCardRpcDto {
    meta;
    data;
}
exports.GetTarotCardRpcDto = GetTarotCardRpcDto;
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => AuthenticatedRpcMetaDto),
    __metadata("design:type", AuthenticatedRpcMetaDto)
], GetTarotCardRpcDto.prototype, "meta", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => GetTarotCardDataDto),
    __metadata("design:type", GetTarotCardDataDto)
], GetTarotCardRpcDto.prototype, "data", void 0);
class DrawnTarotCardDto {
    positionKey;
    positionLabel;
    cardId;
    cardName;
    reversed;
    keywords;
    meaning;
}
exports.DrawnTarotCardDto = DrawnTarotCardDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], DrawnTarotCardDto.prototype, "positionKey", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], DrawnTarotCardDto.prototype, "positionLabel", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], DrawnTarotCardDto.prototype, "cardId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], DrawnTarotCardDto.prototype, "cardName", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], DrawnTarotCardDto.prototype, "reversed", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], DrawnTarotCardDto.prototype, "keywords", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], DrawnTarotCardDto.prototype, "meaning", void 0);
class InterpretTarotReadingDataDto {
    question;
    cards;
    cosmic;
}
exports.InterpretTarotReadingDataDto = InterpretTarotReadingDataDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(1_000),
    __metadata("design:type", String)
], InterpretTarotReadingDataDto.prototype, "question", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayNotEmpty)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => DrawnTarotCardDto),
    __metadata("design:type", Array)
], InterpretTarotReadingDataDto.prototype, "cards", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Allow)(),
    __metadata("design:type", Object)
], InterpretTarotReadingDataDto.prototype, "cosmic", void 0);
class InterpretTarotReadingRpcDto {
    meta;
    data;
}
exports.InterpretTarotReadingRpcDto = InterpretTarotReadingRpcDto;
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => AuthenticatedRpcMetaDto),
    __metadata("design:type", AuthenticatedRpcMetaDto)
], InterpretTarotReadingRpcDto.prototype, "meta", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => InterpretTarotReadingDataDto),
    __metadata("design:type", InterpretTarotReadingDataDto)
], InterpretTarotReadingRpcDto.prototype, "data", void 0);
