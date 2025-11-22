import React from "react";

export default function Hero({ title = "Blog", subtitle }) {
  return (
    <header className="mb-8">
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <h1 className="text-3xl font-bold">{title}</h1>
        {subtitle && <p className="text-gray-600 mt-2">{subtitle}</p>}
      </div>
    </header>
  );
}
