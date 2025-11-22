import React from "react";

export default function Pagination({ page, pageCount, onPageChange }) {
  if (!pageCount || pageCount <= 1) return null;

  return (
    <div className="flex justify-center items-center gap-4 mt-10">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="px-4 py-2 rounded bg-gray-200 disabled:opacity-50 hover:bg-gray-300"
      >
        Prev
      </button>

      <span className="text-gray-700 font-medium">
        {page} / {pageCount}
      </span>

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === pageCount}
        className="px-4 py-2 rounded bg-gray-200 disabled:opacity-50 hover:bg-gray-300"
      >
        Next
      </button>
    </div>
  );
}
