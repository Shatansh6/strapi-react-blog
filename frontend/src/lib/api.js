import axios from "axios";

const STRAPI = import.meta.env.VITE_STRAPI_URL || "http://localhost:1337";
const api = axios.create({ baseURL: `${STRAPI}/api` });

export async function getArticles(params = {}) {
  const response = await api.get("/articles", {
    params: {
      populate: "*",
      ...params,
    },
  });
  return response.data;
}

export async function getArticleBySlug(slug) {
  const response = await api.get("/articles", {
    params: {
      filters: { slug: { $eq: slug } },
      populate: "*",
    },
  });
  return response.data;
}

export async function getCategories() {
  const response = await api.get("/categories", {
    params: { populate: "*" },
  });
  return response.data;
}

export function buildImageUrl(image) {
  if (!image) return null;

  if (image.url) {
    return `${import.meta.env.VITE_STRAPI_URL}${image.url}`;
  }

  return null;
}

export function richTextToHTML(content) {
  if (!Array.isArray(content)) return "";
  return content
    .map(block =>
      block.children?.map(child => child.text).join("") || ""
    )
    .join("<br/>");
}
