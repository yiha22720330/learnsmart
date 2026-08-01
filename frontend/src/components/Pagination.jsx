function Pagination({
  page,
  setPage,
  totalPages,
}) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex justify-center items-center gap-4 mt-8">

      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
        className="px-4 py-2 bg-white border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Previous
      </button>

      <span className="font-medium">
        Page {page} of {totalPages}
      </span>

      <button
        onClick={() => setPage(page + 1)}
        disabled={page === totalPages}
        className="px-4 py-2 bg-white border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Next
      </button>

    </div>
  );
}

export default Pagination;