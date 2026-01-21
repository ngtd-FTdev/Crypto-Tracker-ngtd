import Dashboard from "./pages/dashboard";
import { useAppStore } from "@/store/appStore";

function App() {
    const isDarkMode = useAppStore((state) => state.isDarkMode);

    return (
        <div
            className={`min-h-screen w-full transition-colors duration-300 ${
                isDarkMode
                    ? "bg-[var(--bg-primary-dark)] text-white"
                    : "bg-gray-50 text-gray-900"
            }`}
        >
            <main className="">
                <Dashboard />
            </main>
        </div>
    );
}

export default App;
