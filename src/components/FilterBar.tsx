import { RefreshCw, Search } from "lucide-react";
import { useAppStore } from "@/store";

interface FilterBarProps {
    onSearchChange: (query: string) => void;
    onRefresh: () => void;
    isLoading?: boolean;
}

export const FilterBar = ({
    onSearchChange,
    onRefresh,
    isLoading,
}: FilterBarProps) => {
    const isDarkMode = useAppStore((state) => state.isDarkMode);
    const searchQuery = useAppStore((state) => state.searchQuery);

    return (
        <div className="py-1 flex flex-col md:flex-row items-stretch md:items-center gap-3 md:gap-4">
            <div className="relative flex-1">
                <Search
                    size={16}
                    className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${
                        isDarkMode ? "text-gray-600" : "text-gray-400"
                    }`}
                />
                <input
                    type="text"
                    placeholder="Search by coin name or symbol (e.g. BTC)..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className={`w-full pl-10 pr-4 py-2 md:py-1 rounded-lg border ${
                        isDarkMode
                            ? "bg-gray-800 border-gray-700 text-white placeholder-gray-600"
                            : "bg-white border-gray-300 text-gray-900 placeholder-gray-400"
                    } focus:outline-none focus:ring-2 focus:ring-gray-500 text-sm md:text-base`}
                />
            </div>

            <div className="flex gap-2 md:gap-3">
                <button
                    onClick={onRefresh}
                    disabled={isLoading}
                    className="bg-cyan-500 py-2 md:py-1 px-3 md:px-3 text-white rounded-lg flex items-center justify-center md:justify-between gap-2 transition text-sm md:text-base flex-1 md:flex-none disabled:opacity-50 disabled:cursor-not-allowed hover:bg-cyan-600 disabled:hover:bg-cyan-500"
                >
                    <RefreshCw
                        size={16}
                        className={isLoading ? "animate-spin" : ""}
                    />
                    <span className="hidden md:inline">Refresh</span>
                </button>
            </div>
        </div>
    );
};
