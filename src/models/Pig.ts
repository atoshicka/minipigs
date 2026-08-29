import type { PigLevelConfig, PigInstanceData } from "../types/pig.types";
import { getPigConfig, hasNextLevel } from "../config/pigsConfig";
import { PIG_INCOME_INTERVAL_MS } from "../config/gameConfig";

export class Pig {
    readonly instanceId: string; // id свинки на поле
    readonly level: number; // уровень свинки на поле
    cellId: string; // id ячейки где находится конкретная свинка
    lastIncomeAt: number; // последнее получение дохода свинки
    nextIncomeTick: number;

    constructor(data: PigInstanceData) {
        this.instanceId = data.instanceId;
        this.level = data.level;
        this.cellId = data.cellId;
        this.lastIncomeAt = data.lastIncomeAt;
        this.nextIncomeTick = data.nextIncomeTick;
    }

    // получение конфигурации для уровня свинки
    private get config(): PigLevelConfig {
        return getPigConfig(this.level);
    }

    get image(): string {
        return this.config.image;
    }

    // сколько валюты приносит свинка за один тик
    getIncomeAmount(): number {
        return this.config.baseIncomeAmount;
    }

    getIncomeIntervalMs(): number {
        return PIG_INCOME_INTERVAL_MS;
    }

    isMaxLevel(): boolean {
        return !hasNextLevel(this.level);
    }

    // объединение двух свинок при условии, что они имеют разный id, но одинаковый уровень
    canMergeWith(other: Pig): boolean {
        return other.instanceId !== this.instanceId && 
        other.level === this.level &&
        !this.isMaxLevel();
    }

    // получение нового уровня при объединении
    getNextLevel(): number {
        return this.level + 1;
    }

    getIncomeIntervalTicks(): number {
        return Math.max(Math.round(this.config.baseIncomeAmount / 1000), 1)
    }

    // данные для хранения в сторе
    toData(): PigInstanceData {
        return {
            instanceId: this.instanceId,
            level: this.level,
            cellId: this.cellId,
            lastIncomeAt: this.lastIncomeAt,
            nextIncomeTick: this.nextIncomeTick,
        };
    }
}
