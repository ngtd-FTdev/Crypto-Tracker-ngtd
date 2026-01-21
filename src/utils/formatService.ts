export const formatService = {
    formatPrice: (price: number): string => {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(price);
    },

    formatPercentage: (percentage: number): string => {
        return `${percentage >= 0 ? "+" : ""}${percentage.toFixed(2)}%`;
    },

    formatMarketCap: (marketCap: number | null): string => {
        if (!marketCap) return "N/A";
        if (marketCap >= 1e12) {
            return `$${(marketCap / 1e12).toFixed(2)}T`;
        }
        if (marketCap >= 1e9) {
            return `$${(marketCap / 1e9).toFixed(2)}B`;
        }
        if (marketCap >= 1e6) {
            return `$${(marketCap / 1e6).toFixed(2)}M`;
        }
        return `$${marketCap.toFixed(2)}`;
    },

    formatVolume: (volume: number | null): string => {
        if (!volume) return "N/A";
        if (volume >= 1e9) {
            return `$${(volume / 1e9).toFixed(2)}B`;
        }
        if (volume >= 1e6) {
            return `$${(volume / 1e6).toFixed(2)}M`;
        }
        return `$${volume.toFixed(2)}`;
    },
};
