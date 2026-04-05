import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Insights = () => {
  const { transactions } = useContext(AppContext);

  // Filter expenses
  const expenses = transactions.filter(t => t.type === "expense");

  // Total expense
  const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);

  // Category calculation
  const categoryMap = {};

  expenses.forEach(t => {
    categoryMap[t.category] =
      (categoryMap[t.category] || 0) + t.amount;
  });

  // Find highest category
  const highestCategory = Object.keys(categoryMap).reduce((a, b) =>
    categoryMap[a] > categoryMap[b] ? a : b
  , Object.keys(categoryMap)[0]);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Insights</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <div className="bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-xl p-5 shadow-md">
          <h3 className="text-gray-500">Total Expenses</h3>
          <p className="text-2xl font-bold mt-2">₹ {totalExpense}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-xl p-5 shadow-md">
          <h3 className="text-gray-500">Top Spending Category</h3>
          <p className="text-2xl font-bold mt-2">
            {highestCategory || "No data"}
          </p>
        </div>

      </div>

      {/* Extra Insight */}
      <div className="bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-xl p-5 shadow-md">
        <h3 className="text-gray-500">Observation</h3>
        <p className="mt-2">
          You are spending most on <b>{highestCategory}</b>. Consider managing this category better.
        </p>
      </div>

    </div>
  );
};

export default Insights;