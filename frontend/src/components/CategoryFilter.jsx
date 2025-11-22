import React from "react";

export default function CategoryFilter({ categories = [], activeId = null, onSelect }) {
  return (
    <div className="mb-6 flex flex-wrap gap-3">
      <button
        onClick={() => onSelect(null)}
        className={`px-4 py-2 rounded-full border ${
          activeId === null ? "bg-indigo-600 text-white" : "bg-white text-gray-700"
        }`}
      >
        All
      </button>

      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={`px-4 py-2 rounded-full border ${
            activeId === cat.id
              ? "bg-indigo-600 text-white"
              : "bg-white text-gray-700"
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
