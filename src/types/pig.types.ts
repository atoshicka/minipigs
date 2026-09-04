import type { TranslationKey } from "../services/i18n";

export interface PigLevelConfig {
    level: number;
    image: string;
    baseIncomeAmount: number;
    name: TranslationKey;
    description: TranslationKey;
}

export interface PigInstanceData {
    instanceId: string;
    level: number; 
    cellId: string;
    lastIncomeAt: number;
    lastIncomeWasRich?: boolean;
}

export interface PigCatalogEntry {
    level: number;
    unblocked: boolean;
}