import type { PigInstanceData } from './pig.types';

export interface Cell {
    id: string;
    row: number;
    col: number;
}

// виды апгрейдов в магазине

export type UpgradeType = 'fastPig' | 'bestPig' | 'doublePig' | 'elitePig' | 'richPig';

export interface UpgradeState {
    fastPig: {
        purchasedLevels: number;
    };
    bestPig: {
        purchasedLevels: number;
    };
    doublePig: {
        purchasedLevels: number;
    };
    elitePig: {
        purchasedLevels: number;
    }
    richPig: {
        purchasedLevels: number;
    }
}

export type TutorialStep =
  | 'welcome'
  | 'merge'
  | 'shopIntro'
  | 'shopArrow'
  | 'waitShopClose'
  | 'dexIntro'
  | 'dexArrow'
  | 'waitDexClose'
  | 'final'
  | 'finished';

  
// состояние игры
export interface GameState {
    currency: number; // текущее количество валюты у игрока
    board: PigInstanceData[]; // все свинки, которые сейчас лежат на поле
    catalog: Record<number, boolean>; // уровень свинки и значение открыта ли она у игрока
    upgrades: UpgradeState; // прогресс по всем апгрейдам магазина
    lastSpawnAt: number; // время последнего спавна новой свинки
    soundEnabled: boolean; // звук в игре
    tutorialStep: TutorialStep; // туториал для новичков
}