import type { CryptoData, SortBy } from "@/types";

export const filterService = {
    searchCoins: (coins: CryptoData[], query: string): CryptoData[] => {
        if (!query.trim()) return coins;
        const lowerQuery = query.toLowerCase();
        return coins.filter(
            (coin) =>
                coin.name.toLowerCase().includes(lowerQuery) ||
                coin.symbol.toLowerCase().includes(lowerQuery)
        );
    },

    sortCoins: (coins: CryptoData[], sortBy: SortBy): CryptoData[] => {
        const sorted = [...coins];

        switch (sortBy) {
            case "price-asc":
                return sorted.sort((a, b) => a.current_price - b.current_price);
            case "price-desc":
                return sorted.sort((a, b) => b.current_price - a.current_price);
            case "change-asc":
                return sorted.sort(
                    (a, b) =>
                        a.price_change_percentage_24h -
                        b.price_change_percentage_24h
                );
            case "change-desc":
                return sorted.sort(
                    (a, b) =>
                        b.price_change_percentage_24h -
                        a.price_change_percentage_24h
                );
            case "rank":
            default:
                return sorted.sort(
                    (a, b) =>
                        (a.market_cap_rank || 0) - (b.market_cap_rank || 0)
                );
        }
    },
};
