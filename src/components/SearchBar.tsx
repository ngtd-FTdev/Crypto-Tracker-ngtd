import type { ChangeEvent } from "react";

interface SearchBarProps {
    searchQuery: string;
    onSearchChange: (query: string) => void;
    isDarkMode: boolean;
}

export const SearchBar = ({
    searchQuery,
    onSearchChange,
    isDarkMode,
}: SearchBarProps) => {
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        onSearchChange(e.target.value);
    };

    return (
        <div className="w-full">
            <input
                type="text"
                placeholder="Search by name or symbol (e.g., Bitcoin, BTC)..."
                value={searchQuery}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border-2 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isDarkMode
                        ? "border-gray-600 bg-gray-800 text-white placeholder-gray-400"
                        : "border-gray-300 bg-white text-gray-900 placeholder-gray-500"
                }`}
            />
        </div>
    );
};
