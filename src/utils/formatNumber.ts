const SUFFIXES = ["K", "M", "B", "T", "Q", "Qu", "Sx", "Sp", "Oc", "No", "Dc", "UDc", "DDc", "TDc"];

const HIGH_PRECISION_TIER = 2;

export function formatNumber(value: number): string {
    const num = Math.floor(value);

    if (num < 10000) {
        return num.toString();
    }

    const tier = Math.floor(Math.log10(num) / 3) - 1;
    const suffix = SUFFIXES[Math.min(tier, SUFFIXES.length - 1)];
    const divided = num / Math.pow(1000, tier + 1);
    const decimals = tier >= HIGH_PRECISION_TIER ? 3 : 2;
    const rounded = parseFloat(divided.toFixed(decimals));

    return `${rounded}${suffix}`;
}