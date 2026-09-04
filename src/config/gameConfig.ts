export const GRID_ROWS = 5;
export const GRID_COLS = 5;

export const SPAWN_INTERVAL_MS = 6000;

export const START_CURRENCY = 0;

export const PIG_INCOME_INTERVAL_MS = 1000;
export const INCOME_GROWTH_MULTIPLIER = 3;

export interface SpawnSpeedUpgradeConfig {
    maxLevel: number;
    baseCost: number; 
    costMultiplier: number;
    intervalReductionMs: number;
}

export const SPAWN_SPEED_UPGRADE: SpawnSpeedUpgradeConfig = {
    maxLevel: 40,
    baseCost: 1000,
    costMultiplier: 2,
    intervalReductionMs: 100,
};

export const BEST_PIG_UPGRADE_BASE_COST = 20000;
export const BEST__PIG__COST__MULTIPLIER = 4;

export const DOUBLE_PIG_UPGRADE_BASE_COST = 800000;
export const DOUBLE_PIG_UPGRADE_COST_MULTIPLIER = 2;
export const DOUBLE_PIG_MAX_LEVEL = 50;
export const DOUBLE_PIG_CHANGE_PER_LEVEL = 0.01;

export const ELITE_PIG_UPGRADE_BASE_COST = 1250000;
export const ELITE_PIG_UPGRADE_COST_MULTIPLIER = 3;
export const ELITE_PIG_MAX_LEVEL = 75;
export const ELITE_PIG_CHANGE_PER_LEVEL = 0.01;

export const RICH_PIG_UPGRADE_BASE_COST = 2000000;
export const RICH_PIG_UPGRADE_COST_MULTIPLIER = 2.5;
export const RICH_PIG_MAX_LEVEL = 50;
export const RICH_PIG_CHANCE_PER_LEVEL = 0.01;

export const TUTORIAL_CELL_A = 'r2c1';
export const TUTORIAL_CELL_B = 'r2c3';
