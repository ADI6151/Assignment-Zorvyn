import { createContext, useState, useEffect } from "react";


export const AppContext = createContext();

export const AppProvider = ({ children }) => {

  // Load from localStorage
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [
      { id: 1, date: "2026-04-01", amount: 5000, category: "Salary", type: "income" },
      { id: 2, date: "2026-04-02", amount: 200, category: "Food", type: "expense" },
    ];
  });

  const [search, setSearch] = useState("");
  const [role, setRole] = useState("viewer");
  const [darkMode, setDarkMode] = useState(false);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <AppContext.Provider value={{
      transactions,
      setTransactions,
      search,
      setSearch,
      role,
      setRole,
      darkMode,
      setDarkMode
    }}>
      {children}
    </AppContext.Provider>
  );
};