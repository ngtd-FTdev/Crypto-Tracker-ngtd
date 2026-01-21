import { Moon, Sun } from "lucide-react";
import { useAppStore } from "@/store";

export const Header = () => {
    const isDarkMode = useAppStore((state) => state.isDarkMode);
    const toggleDarkMode = useAppStore((state) => state.toggleDarkMode);

    return (
        <header
            className={`${
                isDarkMode
                    ? "bg-[var(--bg-primary-dark)] border-gray-800"
                    : "bg-white border-gray-200"
            } border-b py-4 px-4 md:px-6`}
        >
            <div className="flex items-center max-w-7xl px-0 md:px-4 mx-auto justify-between">
                <div className="flex items-center gap-4 md:gap-8">
                    <div className="flex items-center gap-2">
                        <h1
                            className={`text-lg md:text-[1.25rem] font-bold ${
                                isDarkMode ? "text-white" : "text-gray-900"
                            }`}
                        >
                            Crypto Tracker
                        </h1>
                    </div>
                </div>

                <div className="flex items-center gap-2 md:gap-4">
                    <button
                        onClick={toggleDarkMode}
                        className={`p-2 rounded-lg ${
                            isDarkMode
                                ? "bg-gray-800 hover:bg-gray-700"
                                : "bg-gray-100 hover:bg-gray-200"
                        } transition border`}
                    >
                        {isDarkMode ? (
                            <Sun size={16} className="text-gray-400" />
                        ) : (
                            <Moon size={16} className="text-gray-600" />
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
};
