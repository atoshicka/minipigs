export interface PigLevelConfig {
    level: number;
    image: string;
    baseIncomeAmount: number;
}

export interface PigInstanceData {
    instanceId: string;
    level: number; 
    cellId: string;
    lastIncomeAt: number;
    lastIncomeWasRich?: boolean;
    nextIncomeTick: number;
}

export interface PigCatalogEntry {
    level: number;
    unblocked: boolean;
}