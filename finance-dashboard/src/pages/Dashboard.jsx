import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import SummaryCard from "../components/SummaryCard";
import Charts from "../components/Charts";

const Dashboard = () => {
  const { transactions } = useContext(AppContext);

  // ✅ CALCULATE VALUES
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  return (
    <div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard title="Income" value={income} />
        <SummaryCard title="Expenses" value={expense} />
        <SummaryCard title="Balance" value={balance} />
      </div>

      {/* Charts */}
      <div className="mt-6">
        <Charts transactions={transactions} />
      </div>

    </div>
  );
};

export default Dashboard;