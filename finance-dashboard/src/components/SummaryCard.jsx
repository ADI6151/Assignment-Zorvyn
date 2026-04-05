const SummaryCard = ({ title, value }) => {
  return (
    <div className="bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-xl p-5 shadow-md">
      <h3 className="text-gray-400">{title}</h3>

      {/* ✅ VALUE SHOW HERE */}
      <p className="text-2xl font-bold mt-2">
        ₹ {value || 0}
      </p>
    </div>
  );
};

export default SummaryCard;