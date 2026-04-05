import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import AddTransactionModal from "./AddTransactionModal";


const TransactionTable = () => {
  const { transactions, search, setSearch, role } = useContext(AppContext);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filtered = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-xl shadow-md p-5">

      <input
        type="text"
        placeholder="Search category..."
        className="border p-2 mb-4 w-full rounded"
        onChange={(e) => setSearch(e.target.value)}
      />

      {role === "admin" && (
        <button
           onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow mb-4"
          >
         + Add Transaction
        </button>
        
      )}

      <div className="overflow-x-auto">
        <table className="w-full bg-white dark:bg-gray-800">

          <thead className="bg-gray-100">
            <tr>
              <th className="p-2">Date</th>
              <th className="p-2">Amount</th>
              <th className="p-2">Category</th>
              <th className="p-2">Type</th>
            </tr>
          </thead>

          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center p-4">
                  No transactions found
                </td>
              </tr>
            ) : (
              filtered.map((t) => (
                <tr key={t.id} className="text-center hover:bg-gray-50">
                  <td className="p-2">{t.date}</td>
                  <td className="p-2 font-semibold">₹ {t.amount}</td>
                  <td className="p-2">{t.category}</td>
                  <td className="p-2">
                    <span className={t.type === "income" ? "text-green-600" : "text-red-500"}>
                      {t.type}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>

    </div>
  );
};

export default TransactionTable;