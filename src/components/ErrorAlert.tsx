interface ErrorAlertProps {
    message: string;
    onRetry: () => void;
    isDarkMode: boolean;
}

export const ErrorAlert = ({
    message,
    onRetry,
    isDarkMode,
}: ErrorAlertProps) => {
    return (
        <div
            className={`rounded-lg border-l-4 p-4 ${
                isDarkMode
                    ? "border-red-600 bg-red-900 text-red-100"
                    : "border-red-500 bg-red-50 text-red-800"
            }`}
        >
            <div className="flex items-center justify-between gap-4">
                <div>
                    <h3 className="font-semibold">Error Loading Data</h3>
                    <p className="text-sm">{message}</p>
                </div>
                <button
                    onClick={onRetry}
                    className={`whitespace-nowrap rounded px-4 py-2 font-semibold transition-all ${
                        isDarkMode
                            ? "bg-red-700 hover:bg-red-600"
                            : "bg-red-600 text-white hover:bg-red-700"
                    }`}
                >
                    Try Again
                </button>
            </div>
        </div>
    );
};
