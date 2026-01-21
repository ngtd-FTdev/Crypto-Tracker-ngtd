import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SortBy, CryptoData } from "@/types";

export interface AppState {
    searchQuery: string;
    sortBy: SortBy;
    isDarkMode: boolean;
    filteredCoins: CryptoData[];
    currentPage: number;
    totalPages: number;

    setSearchQuery: (query: string) => void;
    setSortBy: (sortBy: SortBy) => void;
    setIsDarkMode: (isDarkMode: boolean) => void;
    toggleDarkMode: () => void;
    setFilteredCoins: (coins: CryptoData[]) => void;
    setCurrentPage: (page: number) => void;
    setTotalPages: (pages: number) => void;
    resetFilters: () => void;
}

export const useAppStore = create<AppState>()(
    persist(
        (set) => ({
            searchQuery: "",
            sortBy: "rank",
            isDarkMode: false,
            filteredCoins: [],
            currentPage: 1,
            totalPages: 1,

            setSearchQuery: (query: string) => set({ searchQuery: query }),
            setSortBy: (sortBy: SortBy) => set({ sortBy }),
            setIsDarkMode: (isDarkMode: boolean) => set({ isDarkMode }),
            toggleDarkMode: () =>
                set((state) => ({ isDarkMode: !state.isDarkMode })),
            setFilteredCoins: (coins: CryptoData[]) =>
                set({ filteredCoins: coins }),
            setCurrentPage: (page: number) => set({ currentPage: page }),
            setTotalPages: (pages: number) => set({ totalPages: pages }),
            resetFilters: () => set({ searchQuery: "", sortBy: "rank" }),
        }),
        {
            name: "app-store",
            partialize: (state) => ({
                isDarkMode: state.isDarkMode,
            }),
        }
    )
);
