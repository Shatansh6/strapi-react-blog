import React, { useEffect, useState } from "react";
import Hero from "../components/Hero";
import CategoryFilter from "../components/CategoryFilter";
import ArticleCard from "../components/ArticleCard";
import Pagination from "../components/Pagination";
import { getArticles, getCategories } from "../lib/api";

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [activeCat, setActiveCat] = useState(null);
  const [activeTag, setActiveTag] = useState(null);
  const [search, setSearch] = useState("");

  // pagination
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(1);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchArticles();
  }, [activeCat, activeTag, search, page]);

  async function fetchArticles() {
    setLoading(true);

    try {
      const params = {
        "pagination[page]": page,
        "pagination[pageSize]": 6,
      };

      if (activeCat) params["filters[category][id]"] = activeCat;
      if (activeTag) params["filters[tags][name][$eq]"] = activeTag;
      if (search) {
        params["filters[$or][0][title][$containsi]"] = search;
        params["filters[$or][1][description][$containsi]"] = search;
      }

      const res = await getArticles(params);

      setArticles(res.data || []);
      setPageCount(res.meta?.pagination?.pageCount || 1);
    } catch (err) {
      console.error(err);
      setArticles([]);
    } finally {
      setLoading(false);
    }
  }

  async function fetchCategories() {
    try {
      const res = await getCategories();
      setCategories(res.data || []);
    } catch (err) {
      console.error(err);
    }
  }

  // extract unique tags
  const uniqueTags = [
    ...new Map(
      articles
        .flatMap((a) => a.tags || [])
        .map((t) => [t.id, t])
    ).values(),
  ];

  return (
    <div>
      <Hero
        title="Blog"
        subtitle="Latest articles and updates from our platform"
      />

      {/* Search bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search articles..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="w-full p-3 rounded-lg border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        />
      </div>

      {/* Category Filter */}
      <CategoryFilter
        categories={categories}
        activeId={activeCat}
        onSelect={(id) => {
          setActiveCat(id);
          setActiveTag(null);
          setPage(1);
        }}
      />

      {/* Tag Filter */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => {
            setActiveTag(null);
            setPage(1);
          }}
          className={`px-3 py-1 rounded-full border ${
            !activeTag ? "bg-indigo-600 text-white" : "bg-white text-gray-700"
          }`}
        >
          All Tags
        </button>

        {uniqueTags.map((tag) => (
          <button
            key={tag.id}
            onClick={() => {
              setActiveTag(tag.name);
              setActiveCat(null);
              setPage(1);
            }}
            className={`px-3 py-1 rounded-full border ${
              activeTag === tag.name
                ? "bg-indigo-600 text-white"
                : "bg-white text-gray-700"
            }`}
          >
            #{tag.name}
          </button>
        ))}
      </div>

      {/* Articles grid */}
      {loading ? (
        <div className="text-center text-gray-600">Loading...</div>
      ) : articles.length === 0 ? (
        <div className="text-center text-gray-500">No posts found</div>
      ) : (
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}

      {/* Pagination */}
      <Pagination
        page={page}
        pageCount={pageCount}
        onPageChange={setPage}
      />
    </div>
  );
}
