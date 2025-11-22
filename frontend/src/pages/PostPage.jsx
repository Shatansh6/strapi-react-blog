import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getArticleBySlug, buildImageUrl } from "../lib/api";
import { renderRichText } from "../utils/richtext";

export default function PostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPost();
  }, [slug]);

  async function loadPost() {
    setLoading(true);
    try {
      const res = await getArticleBySlug(slug);
      setPost(res.data?.[0] || null);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="p-4">Loading...</div>;
  if (!post) return <div className="p-4">Post not found</div>;

  const a = post;
  const img = buildImageUrl(a.coverImage);

  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      <Link to="/" className="text-indigo-600 mb-4 inline-block">
        ← Back
      </Link>

      <h1 className="text-4xl font-bold mb-4">{a.title}</h1>

      {img && (
        <img
          src={img}
          alt={a.title}
          className="w-full h-80 object-cover rounded-lg mb-6 shadow"
        />
      )}

      <div className="prose max-w-none">
        {renderRichText(a.content)}
      </div>
    </div>
  );
}
