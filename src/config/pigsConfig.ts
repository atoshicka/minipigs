import type { PigLevelConfig } from "../types/pig.types";
import { INCOME_GROWTH_MULTIPLIER } from "./gameConfig";

interface PigLevelData {
    level: number;
    name: string;
    image: string;
}

export const PIG_LEVELS_DATA: PigLevelData[] = [
    { level: 1, name: "Свинка", image: "/assets/pigs/minipig.png" },
    { level: 2, name: "Свинка в ведре", image: "/assets/pigs/piggyInABucket.png" },
    { level: 3, name: "Недовольная свинка", image: "/assets/pigs/disgruntledPig.png" },
    { level: 4, name: "Свинка шпион", image: "/assets/pigs/pigSpy.png" },
    { level: 5, name: "Свинка музыкант", image: "/assets/pigs/pigMusician.png" },
    { level: 6, name: "Свинка призрак", image: "/assets/pigs/pigGhost.png" },
    { level: 7, name: "Свинка шарик", image: "/assets/pigs/pigBall.png" },
    { level: 8, name: "Свинка оригами", image: "/assets/pigs/pigOrigami.png" },
    { level: 9, name: "Квадратная свинка", image: "/assets/pigs/squarepig.png" },
    { level: 10, name: "Арбузная свинка", image: "/assets/pigs/pigWatermelon.png" },
    { level: 11, name: "Свинка суши", image: "/assets/pigs/pigSushi.png" },
    { level: 12, name: "Свинка демон", image: "/assets/pigs/pigDemon.png" },
    { level: 13, name: "Свинка кабанчик", image: "/assets/pigs/pigHog.png" },
    { level: 14, name: "Свинка пиньята", image: "/assets/pigs/pinataPig.png" },
    { level: 15, name: "Свинка копилка", image: "/assets/pigs/piggyBank.png" },
    { level: 16, name: "Плюшевая свинка", image: "/assets/pigs/teddyPig.png" },
    { level: 17, name: "Свинка клубничка", image: "/assets/pigs/strawberryPig.png" },
    { level: 18, name: "Свинка облачко", image: "/assets/pigs/cloudPig.png" },
    { level: 19, name: "Свинка ангел", image: "/assets/pigs/pigAngel.png" },
    { level: 20, name: "Свинка мороженое", image: "/assets/pigs/iceCreamPig.png" },
    { level: 21, name: "Свинка тыква", image: "/assets/pigs/pumpkinPig.png" },
    { level: 22, name: "Свинка снеговик", image: "/assets/pigs/pigSnowman.png" },
    { level: 23, name: "Свинка вампир", image: "/assets/pigs/vampirePig.png" },
    { level: 24, name: "Свинка мармелад", image: "/assets/pigs/pigMarmalade.png" },
    { level: 25, name: "Королевская свинка", image: "/assets/pigs/pigKing.png" },
];

export const PIG_LEVELS: PigLevelConfig[] = PIG_LEVELS_DATA.map((data) => ({
    ...data,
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