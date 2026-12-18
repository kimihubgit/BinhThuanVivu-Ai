"use client";

import { useMemo, useState } from "react";
import { Search, Trophy } from "lucide-react";
import { CATEGORY_LIST, Place } from "@/lib/types";
import PlaceCard from "./PlaceCard";

export default function RankingsClient({
  places,
  initialQuery = "",
}: {
  places: Place[];
  initialQuery?: string;
}) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState(initialQuery);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return places
      .filter((p) => {
        if (category !== "all" && p.category !== category) return false;
        if (q) {
          const hay = `${p.name} ${p.tagline} ${p.address} ${p.district} ${p.specialty || ""}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
  }, [places, category, query]);

  return (
    <div className="min-h-screen bg-[#f4f6f4] pb-16">
      <section className="bg-[#07120d] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#f2c77e]/30 bg-[#f2c77e]/10 px-3.5 py-1 text-xs font-bold text-[#f2c77e]">
            <Trophy className="h-3.5 w-3.5" />
            <span>BẢNG XẾP HẠNG BÌNH THUẬN VIVU</span>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold sm:text-5xl">
            Bảng xếp hạng địa điểm xuất sắc nhất
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/75 sm:text-base">
            Chấm điểm trực tiếp dựa trên chất lượng thực tế, phản hồi từ người địa phương và du khách.
          </p>

          <div className="mt-7 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md sm:max-w-xl">
            <Search className="h-5 w-5 text-[#f2c77e]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm bất kỳ địa điểm, món ăn, khu vực nào..."
              className="w-full bg-transparent text-sm text-white placeholder:text-white/55 focus:outline-none"
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                category === "all"
                  ? "bg-[#f2b33d] text-[#07120d]"
                  : "border border-white/15 bg-white/5 text-white/80 hover:bg-white/10"
              }`}
            >
              Tất cả ({places.length})
            </button>
            {CATEGORY_LIST.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setCategory(cat.slug)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  category === cat.slug
                    ? "bg-[#f2b33d] text-[#07120d]"
                    : "border border-white/15 bg-white/5 text-white/80 hover:bg-white/10"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-sm font-bold text-[#5f6d64]">
          Hiển thị {filtered.length} địa điểm
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((place) => (
            <PlaceCard key={place.slug} place={place} showRank />
          ))}
        </div>
      </div>
    </div>
  );
}
