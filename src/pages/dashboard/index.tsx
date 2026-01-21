import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAppStore } from "@/store";
import { cryptoApi, filterService } from "@/utils";
import { CryptoTable } from "@/components/CryptoTable";
import { Header } from "@/components/Header";
import { ErrorAlert } from "@/components/ErrorAlert";
import { FilterBar } from "@/components/FilterBar";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";

function Dashboard() {
    const queryClient = useQueryClient();

    const searchQuery = useAppStore((state) => state.searchQuery);
    const setSearchQuery = useAppStore((state) => state.setSearchQuery);
    const sortBy = useAppStore((state) => state.sortBy);
    const setSortBy = useAppStore((state) => state.setSortBy);
    const isDarkMode = useAppStore((state) => state.isDarkMode);
    const filteredCoins = useAppStore((state) => state.filteredCoins);
    const setFilteredCoins = useAppStore((state) => state.setFilteredCoins);
    const currentPage = useAppStore((state) => state.currentPage);
    const setTotalPages = useAppStore((state) => state.setTotalPages);

    const {
        data: coins = [],
        isLoading,
        error,
        refetch,
    } = useQuery({
        queryKey: ["cryptoData", currentPage],
        queryFn: () => cryptoApi.fetchMarketData(currentPage, 20),
        staleTime: 1000 * 60,
        retry: 3,
    });

    useEffect(() => {
        let result = filterService.searchCoins(coins, searchQuery);
        result = filterService.sortCoins(result, sortBy);
        setFilteredCoins(result);
        setTotalPages(Math.ceil(coins.length / 20));
    }, [coins, searchQuery, sortBy, setFilteredCoins, setTotalPages]);

    const handleRefresh = async () => {
        if (isLoading) return;
        setSortBy("rank");
        await refetch();
        queryClient.invalidateQueries({ queryKey: ["cryptoData"] });
    };

    const handleRetry = () => {
        queryClient.invalidateQueries({ queryKey: ["cryptoData"] });
        refetch();
    };

    return (
        <div
            className={
                isDarkMode ? "bg-[var(--bg-primary-dark)]" : "bg-gray-50"
            }
        >
            <Header />

            <div className="max-w-7xl mx-auto px-3 md:px-4 py-4 md:py-7">
                {error && (
                    <div className="mb-4 md:mb-6">
                        <ErrorAlert
                            message={
                                error instanceof Error
                                    ? error.message
                                    : "Failed to fetch data"
                            }
                            onRetry={handleRetry}
                            isDarkMode={isDarkMode}
                        />
                    </div>
                )}

                {!error && (
                    <>
                        <div className="mb-3 md:mb-3">
                            <div
                                className={`rounded-lg p-3 md:p-4 ${
                                    isDarkMode ? "bg-gray-800" : "bg-white"
                                }`}
                            >
                                <FilterBar
                                    onSearchChange={setSearchQuery}
                                    onRefresh={handleRefresh}
                                    isLoading={isLoading}
                                />
                            </div>
                        </div>

                        <div
                            className={`rounded-lg shadow-lg overflow-hidden mb-6 md:mb-8 ${
                                isDarkMode ? "bg-gray-800" : "bg-white"
                            }`}
                        >
                            {isLoading ? (
                                <LoadingSkeleton isDarkMode={isDarkMode} />
                            ) : filteredCoins.length === 0 ? (
                                <div
                                    className={`py-8 md:py-12 px-4 text-center ${
                                        isDarkMode ? "bg-gray-800" : "bg-white"
                                    }`}
                                >
                                    <p
                                        className={`text-base md:text-lg ${
                                            isDarkMode
                                                ? "text-gray-400"
                                                : "text-gray-500"
                                        }`}
                                    >
                                        {searchQuery
                                            ? "No cryptocurrencies found matching your search."
                                            : "No data available."}
                                    </p>
                                </div>
                            ) : (
                                <CryptoTable coins={filteredCoins} />
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default Dashboard;
