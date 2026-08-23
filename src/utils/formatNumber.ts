const SUFFIXES = ["К", "М", "Б", "Т", "П"];

export function formatNumber(value: number): string {
    const num = Math.floor(value);

    if (num < 10000) {
        return num.toString();
    }

    const tier = Math.floor(Math.log10(num) / 3) - 1;
    const suffix = SUFFIXES[Math.min(tier, SUFFIXES.length - 1)];
    const divided = num / Math.pow(1000, tier + 1);
    const rounded = parseFloat(divided.toFixed(1));

    return `${rounded}${suffix}`;
}