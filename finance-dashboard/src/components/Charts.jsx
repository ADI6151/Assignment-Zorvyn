import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444"];

const Charts = ({ transactions }) => {

  const lineData = transactions.map((t) => ({
    date: t.date,
    amount: t.amount,
  }));

  const categoryData = {};
  transactions.forEach((t) => {
    if (t.type === "expense") {
      categoryData[t.category] =
        (categoryData[t.category] || 0) + t.amount;
    }
  });

  const pieData = Object.keys(categoryData).map((key) => ({
    name: key,
    value: categoryData[key],
  }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

      <div className="bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-xl p-5 shadow-md">
        <h3 className="font-semibold text-gray-700 mb-3">Spending Trend</h3>
        <LineChart width={350} height={250} data={lineData}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="amount" stroke="#3B82F6" />
        </LineChart>
      </div>

      <div className="bg-white rounded-xl p-5 shadow-md">
        <h3 className="font-semibold text-gray-700 mb-3">Expense Breakdown</h3>
        <PieChart width={300} height={250}>
          <Pie data={pieData} dataKey="value" outerRadius={80}>
            {pieData.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </div>

    </div>
  );
};

export default Charts;