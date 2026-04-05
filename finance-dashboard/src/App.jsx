import { useState, useContext, useEffect } from "react";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Insights from "./pages/Insights";
import { AppContext } from "./context/AppContext";

function App() {
  const [page, setPage] = useState("dashboard");

  const { setRole, darkMode, setDarkMode } = useContext(AppContext);

  // ✅ Dark mode logic (correct)
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className="flex bg-gray-100 dark:bg-gray-900 min-h-screen">

      {/* Sidebar */}
      <div className="w-64 h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white p-6 shadow-lg">
        <h2 className="text-3xl font-bold mb-8">💰 FinTrack</h2>

        <div className="space-y-3">
          <button
            className="w-full text-left p-3 rounded-lg hover:bg-gray-700 transition"
            onClick={() => setPage("dashboard")}
          >
            📊 Dashboard
          </button>

          <button
            className="w-full text-left p-3 rounded-lg hover:bg-gray-700 transition"
            onClick={() => setPage("transactions")}
          >
            💳 Transactions
          </button>

          <button
            className="w-full text-left p-3 rounded-lg hover:bg-gray-700 transition"
            onClick={() => setPage("insights")}
          >
            📈 Insights
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">

          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
            {page.charAt(0).toUpperCase() + page.slice(1)}
          </h1>

          <div className="flex gap-3">

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-3 py-2 bg-gray-200 dark:bg-gray-700 text-black dark:text-white rounded-lg"
            >
              {darkMode ? "☀️ Light" : "🌙 Dark"}
            </button>

            {/* Role Switch */}
            <select
              className="border p-2 rounded-lg shadow-sm dark:bg-gray-800 dark:text-white"
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>

          </div>
        </div>

        {/* Pages */}
        {page === "dashboard" && <Dashboard />}
        {page === "transactions" && <Transactions />}
        {page === "insights" && <Insights />}

      </div>
    </div>
  );
}

export default App;