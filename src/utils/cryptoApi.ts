import axios from "axios";
import type { CryptoData } from "@/types";

const COINGECKO_API =
    import.meta.env.BASE_URL_CRYPTO ||
    "https://api.coingecko.com/api/v3/coins/markets";

export const cryptoApi = {
    fetchMarketData: async (
        page: number = 1,
        perPage: number = 100
    ): Promise<CryptoData[]> => {
        try {
            const response = await axios.get<CryptoData[]>(COINGECKO_API, {
                params: {
                    vs_currency: "usd",
                    order: "market_cap_desc",
                    per_page: perPage,
                    page,
                    sparkline: false,
                },
            });
            return response.data;
        } catch (error) {
            if (axios.isAxiosError(error)) {
                throw new Error(
                    error.response?.data?.message ||
                        "Failed to fetch cryptocurrency data"
                );
            }
            throw error;
        }
    },
};
