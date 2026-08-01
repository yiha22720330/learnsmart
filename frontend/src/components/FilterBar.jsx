function FilterBar({ filter, setFilter }) {
  return (
    <div className="flex gap-3 mb-6 flex-wrap">

      <button
        onClick={() => setFilter("all")}
        className={`px-4 py-2 rounded-lg ${
          filter === "all"
            ? "bg-blue-600 text-white"
            : "bg-white text-gray-700 border"
        }`}
      >
        All
      </button>

      <button
        onClick={() => setFilter("pending")}
        className={`px-4 py-2 rounded-lg ${
          filter === "pending"
            ? "bg-yellow-500 text-white"
            : "bg-white text-gray-700 border"
        }`}
      >
        Pending
      </button>

      <button
        onClick={() => setFilter("completed")}
        className={`px-4 py-2 rounded-lg ${
          filter === "completed"
            ? "bg-green-600 text-white"
            : "bg-white text-gray-700 border"
        }`}
      >
        Completed
      </button>

    </div>
  );
}

export default FilterBar;