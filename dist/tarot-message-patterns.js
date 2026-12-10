"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TAROT_SHUFFLE_OPTIONS = exports.NASA_MESSAGE_PATTERNS = exports.HISTORY_MESSAGE_PATTERNS = exports.AI_MESSAGE_PATTERNS = exports.TAROT_MESSAGE_PATTERNS = void 0;
exports.TAROT_MESSAGE_PATTERNS = {
    createReading: 'tarot.reading.create',
    getReading: 'tarot.reading.get',
};
exports.AI_MESSAGE_PATTERNS = {
    drawCards: 'ai.tarot.draw',
    tarotCard: 'ai.tarot.card',
    createPrediction: 'ai.prediction.create',
    interpretReading: 'ai.reading.interpret',
    health: 'ai.health.check',
};
exports.HISTORY_MESSAGE_PATTERNS = {
    getHistory: 'history.spreads.get',
    deleteSpread: 'history.spreads.delete',
};
exports.NASA_MESSAGE_PATTERNS = {
    cosmicSnapshot: 'nasa.cosmic.snapshot',
    apod: 'nasa.cosmic.apod',
    nearEarthObjects: 'nasa.cosmic.near-earth-objects',
    health: 'nasa.health.check',
};
exports.TAROT_SHUFFLE_OPTIONS = [
    'fisher-yates',
    'random-insertion',
    'random-sort',
    'random-rotation',
    'golden-seed',
];
