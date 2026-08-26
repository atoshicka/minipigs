export interface PigLevelConfig {
    level: number;
    name: string;
    image: string;
    baseIncomeAmount: number; // сколько валюты дает свинка за один тик
}

// конкретная свинка, лежащая в настоящее время на поле.

export interface PigInstanceData {
    instanceId: string; // уникальный id свинки на поле
    level: number; 
    cellId: string; // id ячейки поля, в которой сейчас стоит свинка
    lastIncomeAt: number; // время последнего получения валюты
    lastIncomeWasRich?: boolean;
}

export interface PigCatalogEntry {
    level: number;
    unblocked: boolean;
}