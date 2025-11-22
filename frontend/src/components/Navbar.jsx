import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow">
      <div className="max-w-6xl mx-auto p-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-indigo-600">Strapi Blog</Link>
        <div className="text-sm text-gray-600">React • Tailwind • Strapi</div>
      </div>
    </nav>
  );
}
