import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { GameState } from "../types/game.types";
import type { PigInstanceData } from "../types/pig.types";
import { Pig } from "../models/Pig";
import { generateId } from "../utils/id";
import { getEmptyCells, getRandomCells } from "../utils/grid";
import { saveToYandex, loadFromYandex, queueSaveToYandex } from "../services/yandexSdk";
import { START_CURRENCY, SPAWN_SPEED_UPGRADE, SPAWN_INTERVAL_MS, 
BEST_PIG_UPGRADE_BASE_COST, BEST__PIG__COST__MULTIPLIER, 
DOUBLE_PIG_CHANGE_PER_LEVEL,
DOUBLE_PIG_UPGRADE_BASE_COST,
DOUBLE_PIG_UPGRADE_COST_MULTIPLIER,
DOUBLE_PIG_MAX_LEVEL,
ELITE_PIG_UPGRADE_BASE_COST,
ELITE_PIG_UPGRADE_COST_MULTIPLIER,
ELITE_PIG_MAX_LEVEL,
ELITE_PIG_CHANGE_PER_LEVEL,
TUTORIAL_CELL_A,
TUTORIAL_CELL_B,
RICH_PIG_UPGRADE_BASE_COST,
RICH_PIG_UPGRADE_COST_MULTIPLIER,
RICH_PIG_MAX_LEVEL,
RICH_PIG_CHANCE_PER_LEVEL,
} from "../config/gameConfig";
import { PIG_LEVELS } from "../config/pigsConfig";

interface GameActions {
  spawnPig: () => void;
  collectIncome: () => void;
  mergePigs: (instanceIdA: string, instanceIdB: string) => boolean;
  movePig: (instanceId: string, targetCellId: string) => void;

  buySpawnSpeedUpgrade: () => boolean;
  getUpgradeCost: () => number | null;
  getSpawnIntervalMs: () => number;

  buyBestPigUpgrade: () => boolean;
  getBestPigUpgradeCost: () => number | null;
  getSpawnPigLevel: () => number;

  buyDoublePigUpgrade: () => boolean;
  getDoublePigUpgradeCost: () => number | null;
  getDoublePigChange: () => number;

  buyElitePigUpgrade: () => boolean;
  getElitePigUpgradeCost: () => number | null;
  getElitePigChange: () => number;

  buyRichPigUpgrade: () => boolean;
  getRichPigUpgradeCost: () => number | null;
  getRichPigChance: () => number;

  toggleSound: () => void;
  resetGame: () => void;

  startTutorialMerge: () => void;
  continueToShopArrow: () => void;
  onShopOpened: () => void;
  onShopClosed: () => void;
  continueToDexArrow: () => void;
  onDexOpened: () => void;
  onDexClosed: () => void;
  finishTutorial: () => void;

  setLanguage: (lang: "ru" | "en") => void;
  pauseGame: () => void;
  resumeGame: () => void;

  isGameCompleted: () => boolean;
}

type GameStore = GameState & GameActions;

const yandexStorage = createJSONStorage(() => ({
  getItem: async (name: string) => {
    const yandexData = await loadFromYandex();
    if (yandexData) {
      return JSON.stringify(yandexData);
    }
    return localStorage.getItem(name);
  },

  setItem: (name: string, value: string) => {
    localStorage.setItem(name, value);
    queueSaveToYandex(JSON.parse(value));
    return Promise.resolve();
  },

  removeItem: (name: string) => {
    localStorage.removeItem(name);
    saveToYandex({});
    return Promise.resolve();
  },
}));

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      currency: START_CURRENCY,
      board: [],
      catalog: {},
      upgrades: {
        fastPig: {
            purchasedLevels: 0,
        },
        bestPig: {
            purchasedLevels: 0,
        },
        doublePig: {
            purchasedLevels: 0,
        },
        elitePig: {
          purchasedLevels: 0,
        },
        richPig: {
          purchasedLevels: 0,
        },
      },
      lastSpawnAt: Date.now(),
      soundEnabled: true,
      tutorialStep: 'welcome',
      language: "ru",
      isPaused: false,
      incomeTickCounter: 0,
      incomeBoostActiveUntil: null,

      spawnPig: () => {
        if (get().isPaused) return;
        if (get().tutorialStep !== 'finished') return;

        const { board, catalog } = get();

        const emptyCells = getEmptyCells(board);
        if (emptyCells.length === 0) return;

        const spawnLevel = get().getSpawnPigLevel();
        const doubleChange = get().getDoublePigChange();
        const eliteChange = get().getElitePigChange();

        const shouldSpawnTwo = Math.random() < doubleChange && emptyCells.length >= 2;
        const pigsToSpawnCount = shouldSpawnTwo ? 2 : 1;
        const targetCells = getRandomCells(emptyCells, pigsToSpawnCount);

        const newPigs: PigInstanceData[] = targetCells.map((cell) => {
          const isElite = Math.random() < eliteChange;
          const level = isElite
          ? Math.min(spawnLevel + 1, PIG_LEVELS.length)
          : spawnLevel;

          const pig = new Pig({ instanceId: "", level, cellId: "", lastIncomeAt: 0, nextIncomeTick: 0 });

          return {
            instanceId: generateId(),
            level,
            cellId: cell.id,
            lastIncomeAt: Date.now(), 
            nextIncomeTick: get().incomeTickCounter + pig.getIncomeIntervalTicks(),
          };
        });

        const catalogUpgrade: Record<number, boolean> = {...catalog};
        newPigs.forEach((pig) => {
          catalogUpgrade[pig.level] = true;
        });

        set({
          board: [...board, ...newPigs],
          catalog: catalogUpgrade,
          lastSpawnAt: Date.now(),
        });
      },

      collectIncome: () => {
        if (get().isPaused) return;

        const { board, currency, incomeTickCounter } = get();
        const currentTick = incomeTickCounter + 1;
        const richChance = get().getRichPigChance();
        let earned = 0;

        const updatedBoard = board.map((pigData) => {
          if (currentTick < pigData.nextIncomeTick) return pigData;

          const pig = new Pig(pigData);
          const isRich = richChance > 0 && Math.random() < richChance;
          let amount = pig.getIncomeAmount();

          if (isRich) amount *= 2;

          earned += amount;

          return {
            ...pigData,
            lastIncomeAt: Date.now(),
            lastIncomeWasRich: isRich,
            nextIncomeTick: currentTick + pig.getIncomeIntervalTicks(),
          };
        });

        set({
          board: updatedBoard,
          currency: currency + earned,
          incomeTickCounter: currentTick,
        });
      },

      mergePigs: (instanceIdA, instanceIdB) => {
        const { board, catalog, tutorialStep } = get();

        const dataA = board.find((p) => p.instanceId === instanceIdA);
        const dataB = board.find((p) => p.instanceId === instanceIdB);

        if (!dataA || !dataB) return false;

        const pigA = new Pig(dataA);
        const pigB = new Pig(dataB);

        if (!pigA.canMergeWith(pigB)) return false;

        const newLevel = pigA.getNextLevel();
        const pigTemplate = new Pig({ instanceId: "", level: newLevel, cellId: "", lastIncomeAt: 0, nextIncomeTick: 0 });

        const mergedPig: PigInstanceData = {
          instanceId: generateId(),
          level: newLevel,
          cellId: dataB.cellId,
          lastIncomeAt: Date.now(),
          nextIncomeTick: get().incomeTickCounter + pigTemplate.getIncomeIntervalTicks(),
        };

        const boardWithoutOldPigs = board.filter(
          (p) => p.instanceId !== instanceIdA && p.instanceId !== instanceIdB
        );

        set({
          board: [...boardWithoutOldPigs, mergedPig],
          catalog: { ...catalog, [newLevel]: true },
          tutorialStep: tutorialStep === 'merge' ? 'shopIntro' : tutorialStep,
        });
        return true;
      },

      movePig: (instanceId, targetCellId) => {
        const { board } = get();

        const updatedBoard = board.map((pigData) => {
          if (pigData.instanceId === instanceId) {
            return { ...pigData, cellId: targetCellId };
          }
          return pigData;
        });

        set({ board: updatedBoard });
      },

      getSpawnIntervalMs: () => {
        const { purchasedLevels } = get().upgrades.fastPig;
        const reduction = purchasedLevels * SPAWN_SPEED_UPGRADE.intervalReductionMs;
        return Math.max(SPAWN_INTERVAL_MS - reduction, 500);
      },

      getUpgradeCost: () => {
        const { purchasedLevels } = get().upgrades.fastPig;
        if (purchasedLevels >= SPAWN_SPEED_UPGRADE.maxLevel) return null;

        const cost =
          SPAWN_SPEED_UPGRADE.baseCost *
          Math.pow(SPAWN_SPEED_UPGRADE.costMultiplier, purchasedLevels);
        return Math.floor(cost);
      },

      buySpawnSpeedUpgrade: () => {
        const { currency, upgrades } = get();
        const cost = get().getUpgradeCost();

        if (cost === null || currency < cost) return false;

        set({
          currency: currency - cost,
          upgrades: {
            ...upgrades,
            fastPig: {
                purchasedLevels: upgrades.fastPig.purchasedLevels + 1,
            },
          },
        });
        return true;
      },

      getSpawnPigLevel: () => {
        const { purchasedLevels } = get().upgrades.bestPig;
        const level = 1 + purchasedLevels;
        return Math.min(level, PIG_LEVELS.length);
      },

      getBestPigUpgradeCost: () => {
        const { purchasedLevels } = get().upgrades.bestPig;
        const maxPurchases = PIG_LEVELS.length - 1;
        if (purchasedLevels >= maxPurchases) return null;

        const cost = BEST_PIG_UPGRADE_BASE_COST * 
        Math.pow(BEST__PIG__COST__MULTIPLIER, purchasedLevels);
        return Math.floor(cost);
      },

      buyBestPigUpgrade: () => {
        const { currency, upgrades, board, catalog } = get();
        const cost = get().getBestPigUpgradeCost();
        if (cost === null || currency < cost) return false;

        const newPurchasedLevels = upgrades.bestPig.purchasedLevels + 1;
        const newSpawnLevel = Math.min(1 + newPurchasedLevels, PIG_LEVELS.length);

        const updatedBoard = board.map((pigData) =>
            pigData.level < newSpawnLevel
            ? { ...pigData, level: newSpawnLevel }
            : pigData
        );

        set({
            currency: currency - cost,
            board: updatedBoard,
            catalog: { ...catalog, [newSpawnLevel]: true },
            upgrades: {
                ...upgrades,
                bestPig: {
                    purchasedLevels: upgrades.bestPig.purchasedLevels + 1,
                },
            },
        });
        return true;
      },

      getDoublePigChange: () => {
        const { purchasedLevels } = get().upgrades.doublePig;
        return purchasedLevels * DOUBLE_PIG_CHANGE_PER_LEVEL;
      },

      getDoublePigUpgradeCost: () => {
          const { purchasedLevels } = get().upgrades.doublePig;
          if (purchasedLevels >= DOUBLE_PIG_MAX_LEVEL) return null;

          const cost = DOUBLE_PIG_UPGRADE_BASE_COST * 
          Math.pow(DOUBLE_PIG_UPGRADE_COST_MULTIPLIER, purchasedLevels);
           return Math.floor(cost);
      },

      buyDoublePigUpgrade: () => {
        const { currency, upgrades } = get();
        const cost = get().getDoublePigUpgradeCost();
        if (cost === null || currency < cost) return false;

        set({
            currency: currency - cost,
            upgrades: {
                ...upgrades,
                doublePig: {
                    purchasedLevels: upgrades.doublePig.purchasedLevels + 1,
                },
            },
        });
        return true;
      },

      getElitePigChange: () => {
        const { purchasedLevels } = get().upgrades.elitePig;
        return purchasedLevels * ELITE_PIG_CHANGE_PER_LEVEL;
      },

      getElitePigUpgradeCost: () => {
        const { purchasedLevels } = get().upgrades.elitePig;
        if (purchasedLevels >= ELITE_PIG_MAX_LEVEL) return null;

        const cost = ELITE_PIG_UPGRADE_BASE_COST *
        Math.pow(ELITE_PIG_UPGRADE_COST_MULTIPLIER, purchasedLevels);
        return Math.floor(cost);
      },

      buyElitePigUpgrade: () => {
        const { currency, upgrades } = get();
        const cost = get().getElitePigUpgradeCost();
        if (cost === null || currency < cost) return false;

        set({
          currency: currency - cost,
          upgrades: {
            ...upgrades,
            elitePig: { purchasedLevels: upgrades.elitePig.purchasedLevels + 1 },
          },
        });
        return true;
      },

      getRichPigChance: () => {
        const { purchasedLevels } = get().upgrades.richPig;
        return purchasedLevels * RICH_PIG_CHANCE_PER_LEVEL;
      },

      getRichPigUpgradeCost: () => {
        const { purchasedLevels } = get().upgrades.richPig;
        if (purchasedLevels >= RICH_PIG_MAX_LEVEL) return null;

        const cost =
          RICH_PIG_UPGRADE_BASE_COST *
          Math.pow(RICH_PIG_UPGRADE_COST_MULTIPLIER, purchasedLevels);
        return Math.floor(cost);
      },

      buyRichPigUpgrade: () => {
        const { currency, upgrades } = get();
        const cost = get().getRichPigUpgradeCost();
        if (cost === null || currency < cost) return false;

        set({
          currency: currency - cost,
          upgrades: {
            ...upgrades,
            richPig: { purchasedLevels: upgrades.richPig.purchasedLevels + 1 },
          },
        });

        return true;
      },

      toggleSound: () => {
        set({ soundEnabled: !get().soundEnabled });
      },

      resetGame: () => {
        localStorage.removeItem('piggy-merge-save');
        window.location.reload();
      },

      startTutorialMerge: () => {
        const { board, catalog, incomeTickCounter } = get();

        const template = new Pig({ instanceId: "", level: 1, cellId: "", lastIncomeAt: 0, nextIncomeTick: 0 });
        const nextTick = incomeTickCounter + template.getIncomeIntervalTicks();

        const pigA: PigInstanceData = {
          instanceId: generateId(),
          level: 1,
          cellId: TUTORIAL_CELL_A,
          lastIncomeAt: Date.now(),
          nextIncomeTick: nextTick,
        };
        const pigB: PigInstanceData = {
          instanceId: generateId(),
          level: 1,
          cellId: TUTORIAL_CELL_B,
          lastIncomeAt: Date.now(),
          nextIncomeTick: nextTick,
        };

        set({
          board: [...board, pigA, pigB],
          catalog: {...catalog, 1: true},
          tutorialStep: 'merge',
        });
      },

      finishTutorial: () => {
        set({ tutorialStep: 'finished' });
      },

      continueToShopArrow: () => {
        if (get().tutorialStep !== 'shopIntro') return;
        set({ tutorialStep: 'shopArrow' });
      },

      onShopOpened: () => {
        if (get().tutorialStep !== 'shopArrow') return;
        set({ tutorialStep: 'waitShopClose' });
      },

      onShopClosed: () => {
        if (get().tutorialStep !== 'waitShopClose') return;
        set({ tutorialStep: 'dexIntro' });
      },

      continueToDexArrow: () => {
        if (get().tutorialStep !== 'dexIntro') return;
        set({ tutorialStep: 'dexArrow' });
      },

      onDexOpened: () => {
        if (get().tutorialStep !== 'dexArrow') return;
        set({ tutorialStep: 'waitDexClose' });
      },

      onDexClosed: () => {
        if (get().tutorialStep !== 'waitDexClose') return;
        set({ tutorialStep: 'final' });
      },

      setLanguage: (lang) => {
        set({ language: lang });
      },

      pauseGame: () => {
        set({ isPaused: true });
      },

      resumeGame: () => {
        set({ isPaused: false });
      },

      isGameCompleted: () => {
        const { catalog } = get();
        return PIG_LEVELS.every((pigConfig) => catalog[pigConfig.level] === true);
      },

    }),

    {
      name: "piggy-merge-save",
      storage: yandexStorage,
    }
  )
);