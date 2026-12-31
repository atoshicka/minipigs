import type { PigLevelConfig } from "../types/pig.types";
import { INCOME_GROWTH_MULTIPLIER } from "./gameConfig";
import { getAssetPath } from "../utils/assetPath";
import type { TranslationKey } from "../services/i18n";

interface PigLevelData {
    level: number;
    image: string;
    name: TranslationKey;
    description: TranslationKey;
}

export const PIG_LEVELS_DATA: PigLevelData[] = [
    { level: 1, name: 'pig', description: 'pigDescription', image: "assets/pigs/minipig.png" },
    { level: 2, name: 'pigInABucket', description: 'pigInABucketDescription', image: "assets/pigs/piggyInABucket.png" },
    { level: 3, name: 'disgruntledPig', description: 'disgruntledPigDescription', image: "assets/pigs/disgruntledPig.png" },
    { level: 4, name: 'pigSpy', description: 'pigSpyDescription', image: "assets/pigs/pigSpy.png" },
    { level: 5, name: 'pigMusician', description: 'pigMusicianDescription', image: "assets/pigs/pigMusician.png" },
    { level: 6, name: 'pigGhost', description: 'pigGhostDescription', image: "assets/pigs/pigGhost.png" },
    { level: 7, name: 'pigBalloon', description: 'pigBalloonDescription', image: "assets/pigs/pigBall.png" },
    { level: 8, name: 'pigOrigami', description: 'pigOrigamiDescription', image: "assets/pigs/pigOrigami.png" },
    { level: 9, name: 'squarepig', description: 'squarepigDescription', image: "assets/pigs/squarepig.png" },
    { level: 10, name: 'pigFairy', description: 'pigFairyDescription', image: "assets/pigs/pigFairy.png" },
    { level: 11, name: 'pigWatermelon', description: 'pigWatermelonDescription', image: "assets/pigs/pigWatermelon.png" },
    { level: 12, name: 'pigTrinket', description: 'pigTrinketDescription', image: "assets/pigs/pigTrinket.png" },
    { level: 13, name: 'pigZombi', description: 'pigZombiDescription', image: "assets/pigs/pigZombi.png" },
    { level: 14, name: 'pigSushi', description: 'pigSushiDescription', image: "assets/pigs/pigSushi.png" },
    { level: 15, name: 'pigDemon', description: 'pigDemonDescription', image: "assets/pigs/pigDemon.png" },
    { level: 16, name: 'pigHog', description: 'pigHogDescription', image: "assets/pigs/pigHog.png" },
    { level: 17, name: 'pinataPig', description: 'pinataPigDescription', image: "assets/pigs/pinataPig.png" },
    { level: 18, name: 'pigNamesake', description: 'pigNamesakeDescription', image: "assets/pigs/pigNamesake.png" },
    { level: 19, name: 'piggyBank', description: 'piggyBankDescription', image: "assets/pigs/piggyBank.png" },
    { level: 20, name: 'teddyPig', description: 'teddyPigDescription', image: "assets/pigs/teddyPig.png" },
    { level: 21, name: 'strawberryPig', description: 'strawberryPigDescription', image: "assets/pigs/strawberryPig.png" },
    { level: 22, name: 'pigWithCrossbow', description: 'pigWithCrossbowDescription', image: "assets/pigs/pigWithCrossbow.png" },
    { level: 23, name: 'cloudPig', description: 'cloudPigDescription', image: "assets/pigs/cloudPig.png" },
    { level: 24, name: 'pigAngel', description: 'pigAngelDescription', image: "assets/pigs/pigAngel.png" },
    { level: 25, name: 'pigMonument', description: 'pigMonumentDescription', image: "assets/pigs/pigStatue.png" },
    { level: 26, name: 'iceCreamPig', description: 'iceCreamPigDescription', image: "assets/pigs/iceCreamPig.png" },
    { level: 27, name: 'ballerinaPig', description: 'ballerinaPigDescription', image: "assets/pigs/ballerinaPig.png" },
    { level: 28, name: 'pumpkinPig', description: 'pumpkinPigDescription', image: "assets/pigs/pumpkinPig.png" },
    { level: 29, name: 'sleepingPig', description: 'sleepingPigDescription', image: "assets/pigs/sleepingPig.png" },
    { level: 30, name: 'pigTea', description: 'pigTeaDescription', image: "assets/pigs/pigTea.png" },
    { level: 31, name: 'pigSnowman', description: 'pigSnowmanDescription', image: "assets/pigs/pigSnowman.png" },
    { level: 32, name: 'vampirePig', description: 'vampirePigDescription', image: "assets/pigs/vampirePig.png" },
    { level: 33, name: 'pigFish', description: 'pigFishDescription', image: "assets/pigs/pigFish.png" },
    { level: 34, name: 'pigMarmalade', description: 'pigMarmaladeDescription', image: "assets/pigs/pigMarmalade.png" },
    { level: 35, name: 'newYearsPig', description: 'newYearsPigDescription', image: "assets/pigs/newYearsPig.png" },
    { level: 36, name: 'pigKing', description: 'pigKingDescription', image: "assets/pigs/pigKing.png" },
    { level: 37, name: 'pigCowboy', description: 'pigCowboyDescription', image: "assets/pigs/pigCowboy.png" },
    { level: 38, name: 'pigBird', description: 'pigBirdDescription', image: "assets/pigs/pigBird.png" },
    { level: 39, name: 'pigMarshmallows', description: 'pigMarshmallowsDescription', image: "assets/pigs/pigMarshmallows.png" },
    { level: 40, name: 'pigOnTheMoon', description: 'pigOnTheMoonDescription', image: "assets/pigs/pigOnTheMoon.png" },
    { level: 41, name: 'pigMermaid', description: 'pigMermaidDescription', image: "assets/pigs/pigMermaid.png" },
    { level: 42, name: 'pigNeanderthal', description: 'pigNeanderthalDescription', image: "assets/pigs/pigNeanderthal.png" },
    { level: 43, name: 'pigCoffee', description: 'pigCoffeeDescription', image: "assets/pigs/pigCoffee.png" },
    { level: 44, name: 'pigRobot', description: 'pigRobotDescription', image: "assets/pigs/pigRobot.png" },
    { level: 45, name: 'pigLemon', description: 'pigLemonDescription', image: "assets/pigs/pigLemon.png" },
    { level: 46, name: 'pigSheriff', description: 'pigSheriffDescription', image: "assets/pigs/pigSheriff.png" },
    { level: 47, name: 'pigCow', description: 'pigCowDescription', image: "assets/pigs/pigCow.png" },
    { level: 48, name: 'pigStar', description: 'pigStarDescription', image: "assets/pigs/pigStar.png" },
    { level: 49, name: 'pigNinja', description: 'pigNinjaDescription', image: "assets/pigs/pigNinja.png" },
    { level: 50, name: 'pigScientist', description: 'pigScientistDescription', image: "assets/pigs/pigScientist.png" },
    { level: 51, name: 'pigCat', description: 'pigCatDescription', image: "assets/pigs/pigCat.png" },
    { level: 52, name: 'pigInHandcuffs', description: 'pigInHandcuffsDescription', image: "assets/pigs/pigInHandcuffs.png" },
    { level: 53, name: 'pigHacker', description: 'pigHackerDescription', image: "assets/pigs/pigHacker.png" },
    { level: 54, name: 'pigMochi', description: 'pigMochiDescription', image: "assets/pigs/pigMochi.png" },
    { level: 55, name: 'pigDiscoBall', description: 'pigDiscoBallDescription', image: "assets/pigs/pigDiscoball.png" },
    { level: 56, name: 'pigAlien', description: 'pigAlienDescription', image: "assets/pigs/pigAlien.png" },
    { level: 57, name: 'trophy', description: 'trophyDescription', image: "assets/pigs/trophy.png" },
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