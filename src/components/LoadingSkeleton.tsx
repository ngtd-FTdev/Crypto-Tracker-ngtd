interface LoadingSkeletonProps {
    isDarkMode: boolean;
}

export const LoadingSkeleton = ({ isDarkMode }: LoadingSkeletonProps) => {
    return (
        <div className="w-full">
            {[...Array(10)].map((_, i) => (
                <div
                    key={i}
                    className={`border-b px-4 py-4 ${
                        isDarkMode ? "border-gray-700" : "border-gray-200"
                    }`}
                >
                    <div className="flex items-center gap-4">
                        <div
                            className={`h-8 w-8 rounded-full animate-pulse ${
                                isDarkMode ? "bg-gray-700" : "bg-gray-300"
                            }`}
                        />
                        <div className="flex-1">
                            <div
                                className={`mb-2 h-4 w-1/4 animate-pulse rounded ${
                                    isDarkMode ? "bg-gray-700" : "bg-gray-300"
                                }`}
                            />
                            <div
                                className={`h-3 w-1/3 animate-pulse rounded ${
                                    isDarkMode ? "bg-gray-700" : "bg-gray-300"
                                }`}
                            />
                        </div>
                        <div
                            className={`h-6 w-20 animate-pulse rounded ${
                                isDarkMode ? "bg-gray-700" : "bg-gray-300"
                            }`}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
};
