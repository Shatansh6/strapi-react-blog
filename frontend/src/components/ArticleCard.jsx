import React from "react";
import { Link } from "react-router-dom";
import { buildImageUrl } from "../lib/api";

function richTextPreview(blocks) {
  if (!Array.isArray(blocks)) return "";

  return blocks
    .map((b) =>
      (b.children || [])
        .map((c) => c.text.replace(/<[^>]+>/g, ""))
        .join("")
    )
    .join(" ")
    .slice(0, 150);
}

export default function ArticleCard({ article }) {
  const a = article;
  const img = buildImageUrl(a.coverImage);

  return (
    <article className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden border border-gray-100">
      {img && (
        <img
          src={img}
          alt={a.title}
          className="w-full h-48 object-cover"
        />
      )}

      <div className="p-5">
        <span className="text-xs uppercase tracking-wide text-indigo-600 font-semibold">
          {a.category?.name}
        </span>

        <h2 className="text-xl font-bold mt-2 mb-2">
          {a.title}
        </h2>

        <p className="text-gray-600 text-sm mb-4">
          {richTextPreview(a.content)}...
        </p>

        <div className="flex items-center justify-between">
          <Link
            to={`/post/${a.slug}`}
            className="text-indigo-600 font-medium hover:underline"
          >
            Read more →
          </Link>

          <div className="text-xs text-gray-500">
            {(a.tags || []).map(t => t.name).join(", ")}
          </div>
        </div>
      </div>
    </article>
  );
}
