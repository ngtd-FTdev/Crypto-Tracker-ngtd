import type { CryptoData } from "@/types";
import { formatService } from "@/utils";
import { useAppStore } from "@/store";
import { MoveDownRight, MoveUpRight, ArrowUp, ArrowDown } from "lucide-react";

interface CryptoTableProps {
    coins: CryptoData[];
}

export const CryptoTable = ({ coins }: CryptoTableProps) => {
    const isDarkMode = useAppStore((state) => state.isDarkMode);
    const sortBy = useAppStore((state) => state.sortBy);
    const setSortBy = useAppStore((state) => state.setSortBy);

    const handlePriceSort = () => {
        setSortBy(sortBy === "price-asc" ? "price-desc" : "price-asc");
    };

    const handleChangeSort = () => {
        setSortBy(sortBy === "change-asc" ? "change-desc" : "change-asc");
    };

    const handleRankSort = () => {
        setSortBy("rank");
    };

    return (
        <div>
            {/* Mobile Sort Controls */}
            <div className="md:hidden px-3 py-3 flex gap-2 flex-wrap border-b border-gray-700">
                <button
                    onClick={handleRankSort}
                    className={`px-3 py-1.5 rounded text-xs font-medium transition ${
                        sortBy === "rank"
                            ? "bg-cyan-500 text-white"
                            : isDarkMode
                            ? "bg-gray-700 text-gray-400 hover:text-white"
                            : "bg-gray-200 text-gray-700 hover:text-gray-900"
                    }`}
                >
                    Rank
                </button>
                <button
                    onClick={handlePriceSort}
                    className={`px-3 py-1.5 rounded text-xs font-medium transition flex items-center gap-1 ${
                        sortBy.includes("price")
                            ? "bg-cyan-500 text-white"
                            : isDarkMode
                            ? "bg-gray-700 text-gray-400 hover:text-white"
                            : "bg-gray-200 text-gray-700 hover:text-gray-900"
                    }`}
                >
                    Price{" "}
                    {sortBy === "price-asc" ? (
                        <ArrowUp size={14} />
                    ) : sortBy === "price-desc" ? (
                        <ArrowDown size={14} />
                    ) : null}
                </button>
                <button
                    onClick={handleChangeSort}
                    className={`px-3 py-1.5 rounded text-xs font-medium transition flex items-center gap-1 ${
                        sortBy.includes("change")
                            ? "bg-cyan-500 text-white"
                            : isDarkMode
                            ? "bg-gray-700 text-gray-400 hover:text-white"
                            : "bg-gray-200 text-gray-700 hover:text-gray-900"
                    }`}
                >
                    Change{" "}
                    {sortBy === "change-asc" ? (
                        <ArrowUp size={14} />
                    ) : sortBy === "change-desc" ? (
                        <ArrowDown size={14} />
                    ) : null}
                </button>
            </div>

            {/* Desktop Table */}
            <div
                className={`hidden md:block overflow-x-auto ${
                    isDarkMode ? "bg-gray-800" : "bg-white"
                }`}
            >
                <table className="w-full border-collapse">
                    <thead>
                        <tr
                            className={`border-b-2 ${
                                isDarkMode
                                    ? "border-gray-700 bg-gray-900"
                                    : "border-gray-200 bg-gray-50"
                            }`}
                        >
                            <th
                                onClick={handleRankSort}
                                className={`px-6 py-4 text-left font-semibold cursor-pointer transition ${
                                    isDarkMode
                                        ? "text-gray-400 hover:text-cyan-400"
                                        : "text-gray-700 hover:text-cyan-600"
                                }`}
                            >
                                <span className="flex items-center gap-1">
                                    #
                                    {sortBy === "rank" && (
                                        <ArrowDown size={14} />
                                    )}
                                </span>
                            </th>
                            <th
                                className={`px-6 py-4 text-left font-semibold ${
                                    isDarkMode
                                        ? "text-gray-400"
                                        : "text-gray-700"
                                }`}
                            >
                                COIN
                            </th>
                            <th
                                onClick={handlePriceSort}
                                className={`px-6 py-4 text-right font-semibold cursor-pointer transition ${
                                    isDarkMode
                                        ? "text-gray-400 hover:text-cyan-400"
                                        : "text-gray-700 hover:text-cyan-600"
                                }`}
                            >
                                <span className="flex items-center justify-end gap-1">
                                    Price
                                    {sortBy === "price-asc" ? (
                                        <ArrowUp size={14} />
                                    ) : sortBy === "price-desc" ? (
                                        <ArrowDown size={14} />
                                    ) : null}
                                </span>
                            </th>
                            <th
                                onClick={handleChangeSort}
                                className={`px-6 py-4 text-right font-semibold cursor-pointer transition ${
                                    isDarkMode
                                        ? "text-gray-400 hover:text-cyan-400"
                                        : "text-gray-700 hover:text-cyan-600"
                                }`}
                            >
                                <span className="flex items-center justify-end gap-1">
                                    24h Change
                                    {sortBy === "change-asc" ? (
                                        <ArrowUp size={14} />
                                    ) : sortBy === "change-desc" ? (
                                        <ArrowDown size={14} />
                                    ) : null}
                                </span>
                            </th>
                            <th
                                className={`px-6 py-4 text-right font-semibold ${
                                    isDarkMode
                                        ? "text-gray-400"
                                        : "text-gray-700"
                                }`}
                            >
                                MARKET CAP
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {coins.map((coin) => (
                            <tr
                                key={coin.id}
                                className={`border-b transition-colors ${
                                    isDarkMode
                                        ? "border-gray-700 hover:bg-gray-700"
                                        : "border-gray-200 hover:bg-gray-50"
                                }`}
                            >
                                <td
                                    className={`px-6 py-4 font-medium ${
                                        isDarkMode
                                            ? "text-gray-300"
                                            : "text-gray-900"
                                    }`}
                                >
                                    {coin.market_cap_rank}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={coin.image}
                                            alt={coin.name}
                                            className="h-8 w-8 rounded-full"
                                        />
                                        <div>
                                            <p
                                                className={`font-medium ${
                                                    isDarkMode
                                                        ? "text-white"
                                                        : "text-gray-900"
                                                }`}
                                            >
                                                {coin.name}
                                            </p>
                                            <p
                                                className={`text-sm ${
                                                    isDarkMode
                                                        ? "text-gray-500"
                                                        : "text-gray-500"
                                                }`}
                                            >
                                                {coin.symbol.toUpperCase()}
                                            </p>
                                        </div>
                                    </div>
                                </td>
                                <td
                                    className={`px-6 py-4 text-right font-medium ${
                                        isDarkMode
                                            ? "text-white"
                                            : "text-gray-900"
                                    }`}
                                >
                                    {formatService.formatPrice(
                                        coin.current_price
                                    )}
                                </td>
                                <td
                                    className={`px-6 py-4 flex items-center justify-end gap-2 text-right font-medium ${
                                        coin.price_change_percentage_24h >= 0
                                            ? "text-green-500"
                                            : "text-red-500"
                                    }`}
                                >
                                    <span>
                                        {coin.price_change_percentage_24h >=
                                        0 ? (
                                            <MoveUpRight size={16} />
                                        ) : (
                                            <MoveDownRight size={16} />
                                        )}
                                    </span>
                                    <span>
                                        {formatService.formatPercentage(
                                            coin.price_change_percentage_24h
                                        )}
                                    </span>
                                </td>
                                <td
                                    className={`px-6 py-4 text-right ${
                                        isDarkMode
                                            ? "text-gray-300"
                                            : "text-gray-700"
                                    }`}
                                >
                                    {formatService.formatMarketCap(
                                        coin.market_cap || 0
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile Card View */}
            <div className="md:hidden space-y-3">
                {coins.map((coin) => (
                    <div
                        key={coin.id}
                        className={`p-4 rounded-lg border ${
                            isDarkMode
                                ? "bg-gray-800 border-gray-700"
                                : "bg-white border-gray-200"
                        }`}
                    >
                        <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-2">
                                <span
                                    className={`text-xs font-semibold px-2 py-1 rounded ${
                                        isDarkMode
                                            ? "bg-gray-700 text-gray-300"
                                            : "bg-gray-100 text-gray-700"
                                    }`}
                                >
                                    #{coin.market_cap_rank}
                                </span>
                                <img
                                    src={coin.image}
                                    alt={coin.name}
                                    className="h-6 w-6 rounded-full"
                                />
                                <div>
                                    <p
                                        className={`font-semibold text-sm ${
                                            isDarkMode
                                                ? "text-white"
                                                : "text-gray-900"
                                        }`}
                                    >
                                        {coin.name}
                                    </p>
                                    <p
                                        className={`text-xs ${
                                            isDarkMode
                                                ? "text-gray-500"
                                                : "text-gray-500"
                                        }`}
                                    >
                                        {coin.symbol.toUpperCase()}
                                    </p>
                                </div>
                            </div>
                            <div
                                className={`text-right font-semibold ${
                                    isDarkMode ? "text-white" : "text-gray-900"
                                }`}
                            >
                                {formatService.formatPrice(coin.current_price)}
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex-1">
                                <p
                                    className={`text-xs mb-1 ${
                                        isDarkMode
                                            ? "text-gray-500"
                                            : "text-gray-600"
                                    }`}
                                >
                                    24h Change
                                </p>
                                <p
                                    className={`text-sm font-semibold flex items-center gap-1 ${
                                        coin.price_change_percentage_24h >= 0
                                            ? "text-green-500"
                                            : "text-red-500"
                                    }`}
                                >
                                    {coin.price_change_percentage_24h >= 0 ? (
                                        <MoveUpRight size={14} />
                                    ) : (
                                        <MoveDownRight size={14} />
                                    )}
                                    {formatService.formatPercentage(
                                        coin.price_change_percentage_24h
                                    )}
                                </p>
                            </div>

                            <div className="flex-1 text-right">
                                <p
                                    className={`text-xs mb-1 ${
                                        isDarkMode
                                            ? "text-gray-500"
                                            : "text-gray-600"
                                    }`}
                                >
                                    Market Cap
                                </p>
                                <p
                                    className={`text-sm font-semibold ${
                                        isDarkMode
                                            ? "text-gray-300"
                                            : "text-gray-700"
                                    }`}
                                >
                                    {formatService.formatMarketCap(
                                        coin.market_cap || 0
                                    )}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
