import type { PigLevelConfig } from "../types/pig.types";
import { INCOME_GROWTH_MULTIPLIER } from "./gameConfig";
import { getAssetPath } from "../utils/assetPath";

interface PigLevelData {
    level: number;
    image: string;
}

export const PIG_LEVELS_DATA: PigLevelData[] = [
    { level: 1, image: "assets/pigs/minipig.png" },
    { level: 2, image: "assets/pigs/piggyInABucket.png" },
    { level: 3, image: "assets/pigs/disgruntledPig.png" },
    { level: 4, image: "assets/pigs/pigSpy.png" },
    { level: 5, image: "assets/pigs/pigMusician.png" },
    { level: 6, image: "assets/pigs/pigGhost.png" },
    { level: 7, image: "assets/pigs/pigBall.png" },
    { level: 8, image: "assets/pigs/pigOrigami.png" },
    { level: 9, image: "assets/pigs/squarepig.png" },
    { level: 10, image: "assets/pigs/pigFairy.png" },
    { level: 11, image: "assets/pigs/pigWatermelon.png" },
    { level: 12, image: "assets/pigs/pigTrinket.png" },
    { level: 13, image: "assets/pigs/pigZombi.png" },
    { level: 14, image: "assets/pigs/pigSushi.png" },
    { level: 15, image: "assets/pigs/pigDemon.png" },
    { level: 16, image: "assets/pigs/pigHog.png" },
    { level: 17, image: "assets/pigs/pinataPig.png" },
    { level: 18, image: "assets/pigs/piggyBank.png" },
    { level: 19, image: "assets/pigs/teddyPig.png" },
    { level: 20, image: "assets/pigs/strawberryPig.png" },
    { level: 21, image: "assets/pigs/cloudPig.png" },
    { level: 22, image: "assets/pigs/pigAngel.png" },
    { level: 23, image: "assets/pigs/pigStatue.png" },
    { level: 24, image: "assets/pigs/iceCreamPig.png" },
    { level: 25, image: "assets/pigs/ballerinaPig.png" },
    { level: 26, image: "assets/pigs/pumpkinPig.png" },
    { level: 27, image: "assets/pigs/sleepingPig.png" },
    { level: 28, image: "assets/pigs/pigTea.png" },
    { level: 29, image: "assets/pigs/pigSnowman.png" },
    { level: 30, image: "assets/pigs/vampirePig.png" },
    { level: 31, image: "assets/pigs/pigFish.png" },
    { level: 32, image: "assets/pigs/pigMarmalade.png" },
    { level: 33, image: "assets/pigs/pigKing.png" },
    { level: 34, image: "assets/pigs/pigCowboy.png" },
    { level: 35, image: "assets/pigs/pigMarshmallows.png" },
    { level: 36, image: "assets/pigs/pigOnTheMoon.png" },
    { level: 37, image: "assets/pigs/pigMermaid.png" },
    { level: 38, image: "assets/pigs/pigNeanderthal.png" },
    { level: 39, image: "assets/pigs/pigCoffee.png" },
    { level: 40, image: "assets/pigs/pigRobot.png" },
    { level: 41, image: "assets/pigs/pigGroom.png" },
    { level: 42, image: "assets/pigs/pigBride.png" },
    { level: 43, image: "assets/pigs/pigLemon.png" },
];

export const PIG_LEVELS: PigLevelConfig[] = PIG_LEVELS_DATA.map((data) => ({
    ...data,
    image: getAssetPath(data.image),
    baseIncomeAmount: Math.pow(INCOME_GROWTH_MULTIPLIER, data.level - 1),
}));

export function getPigConfig(level: number): PigLevelConfig {
    const config = PIG_LEVELS.find((p) => p.level === level);
    if (!config) throw new Error(`Нет конфига для свинки уровня ${level}`);
    return config;
};

export function hasNextLevel(level: number): boolean {
    return PIG_LEVELS.some((p) => p.level === level + 1);
}