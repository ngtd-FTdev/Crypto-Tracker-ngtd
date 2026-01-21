export interface CryptoData {
    id: string;
    symbol: string;
    name: string;
    image: string;
    current_price: number;
    price_change_percentage_24h: number;
    market_cap_rank: number;
    market_cap: number | null;
    total_volume: number | null;
}

export type SortBy =
    | "rank"
    | "price-asc"
    | "price-desc"
    | "change-asc"
    | "change-desc";
