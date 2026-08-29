import type { PigInstanceData } from './pig.types';

export interface Cell {
    id: string;
    row: number;
    col: number;
}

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


export interface GameState {
    currency: number;
    board: PigInstanceData[]; 
    catalog: Record<number, boolean>;
    upgrades: UpgradeState; 
    lastSpawnAt: number;
    soundEnabled: boolean;
    tutorialStep: TutorialStep;
    language: 'ru' | 'en';
    isPaused: boolean;
    incomeTickCounter: number;
}