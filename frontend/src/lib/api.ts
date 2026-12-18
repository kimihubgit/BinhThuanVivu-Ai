import { Article, HomePayload, Place, Review } from "./types";

export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8081";

async function fetchJSON<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    cache: "no-store",
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => res.statusText);
    throw new Error(`API ${res.status}: ${errText}`);
  }
  return res.json() as Promise<T>;
}

export async function getHomeData(): Promise<HomePayload> {
  return fetchJSON<HomePayload>("/api/home");
}

export interface PlacesQuery {
  category?: string;
  subcategory?: string;
  specialty?: string;
  district?: string;
  q?: string;
  sort?: string;
  featured?: boolean;
  limit?: number;
}

export async function getPlaces(
  query: PlacesQuery = {}
): Promise<{ total: number; places: Place[] }> {
  const params = new URLSearchParams();
  if (query.category) params.set("category", query.category);
  if (query.subcategory) params.set("subcategory", query.subcategory);
  if (query.specialty) params.set("specialty", query.specialty);
  if (query.district) params.set("district", query.district);
  if (query.q) params.set("q", query.q);
  if (query.sort) params.set("sort", query.sort);
  if (query.featured) params.set("featured", "true");
  if (query.limit) params.set("limit", String(query.limit));

  const qs = params.toString();
  return fetchJSON<{ total: number; places: Place[] }>(
    `/api/places${qs ? `?${qs}` : ""}`
  );
}

export async function getPlaceDetail(
  slug: string
): Promise<{ place: Place; reviews: Review[]; related: Place[] }> {
  return fetchJSON<{ place: Place; reviews: Review[]; related: Place[] }>(
    `/api/places/${encodeURIComponent(slug)}`
  );
}

export async function postReview(
  slug: string,
  body: { author: string; role: string; rating: number; comment: string }
): Promise<{ review: Review; rating: number; reviewCount: number }> {
  return fetchJSON(`/api/places/${encodeURIComponent(slug)}/reviews`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export async function getArticles(): Promise<{
  total: number;
  articles: Article[];
}> {
  return fetchJSON("/api/articles");
}

export async function getArticleDetail(
  slug: string
): Promise<{ article: Article }> {
  return fetchJSON(`/api/articles/${encodeURIComponent(slug)}`);
}

export async function submitPlace(payload: {
  name: string;
  category: string;
  district: string;
  address: string;
  phone: string;
  priceRange: string;
  hours: string;
  description: string;
  submitterName: string;
  submitterEmail: string;
}): Promise<{ message: string }> {
  return fetchJSON("/api/submissions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}
