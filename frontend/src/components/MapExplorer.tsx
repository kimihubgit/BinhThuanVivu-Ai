"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { MapPin, Star, ExternalLink } from "lucide-react";
import { CATEGORY_LIST, Place } from "@/lib/types";

export default function MapExplorer({ places }: { places: Place[] }) {
  const [category, setCategory] = useState("all");
  const [selectedSlug, setSelectedSlug] = useState(places[0]?.slug || "");

  const filtered = useMemo(() => {
    return category === "all"
      ? places
      : places.filter((p) => p.category === category);
  }, [places, category]);

  const activePlace =
    filtered.find((p) => p.slug === selectedSlug) || filtered[0] || places[0];

  return (
    <div className="min-h-screen bg-[#f4f6f4] pb-16">
      <section className="bg-[#07120d] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold sm:text-4xl">
            Bản đồ địa điểm Bình Thuận
          </h1>
          <p className="mt-2 text-sm text-white/75">
            Chọn danh mục và bấm vào từng địa điểm để xem tọa độ thực tế trên bản đồ Phan Thiết – Mũi Né – Phú Quý.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={`rounded-full px-4 py-1.5 text-xs font-bold ${
                category === "all"
                  ? "bg-[#f2b33d] text-[#07120d]"
                  : "border border-white/15 bg-white/5 text-white/80"
              }`}
            >
              Tất cả ({places.length})
            </button>
            {CATEGORY_LIST.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setCategory(cat.slug)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold ${
                  category === cat.slug
                    ? "bg-[#f2b33d] text-[#07120d]"
                    : "border border-white/15 bg-white/5 text-white/80"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto mt-8 grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Sidebar list */}
        <div className="max-h-[640px] space-y-3 overflow-y-auto pr-1 lg:col-span-5">
          {filtered.map((p) => {
            const active = activePlace?.slug === p.slug;
            return (
              <button
                key={p.slug}
                type="button"
                onClick={() => setSelectedSlug(p.slug)}
                className={`flex w-full items-center gap-3.5 rounded-2xl border p-3 text-left transition ${
                  active
                    ? "border-[#166534] bg-[#eaf2ec] shadow-sm"
                    : "border-[#e4e9e5] bg-white hover:border-[#166534]/40"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.coverImage}
                  alt={p.name}
                  className="h-16 w-20 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate text-sm font-bold text-[#0f1a14]">
                      {p.name}
                    </h3>
                    <span className="inline-flex items-center gap-0.5 text-xs font-bold text-[#0f1a14]">
                      <Star className="h-3 w-3 fill-[#f2b33d] text-[#f2b33d]" />
                      {p.rating.toFixed(1)}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs text-[#5f6d64]">
                    {p.address}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between text-[11px] font-semibold text-[#166534]">
                    <span>{p.district}</span>
                    <span>{p.priceRange}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Map panel */}
        <div className="lg:col-span-7">
          {activePlace && (
            <div className="overflow-hidden rounded-3xl border border-[#e4e9e5] bg-white shadow-sm">
              <iframe
                key={activePlace.slug}
                title={`Bản đồ ${activePlace.name}`}
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${
                  activePlace.lng - 0.02
                }%2C${activePlace.lat - 0.02}%2C${activePlace.lng + 0.02}%2C${
                  activePlace.lat + 0.02
                }&layer=mapnik&marker=${activePlace.lat}%2C${activePlace.lng}`}
                className="h-[460px] w-full border-0"
              />
              <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#166534]">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{activePlace.district}</span>
                  </div>
                  <h2 className="mt-1 text-xl font-extrabold text-[#0f1a14]">
                    {activePlace.name}
                  </h2>
                  <p className="mt-1 text-xs text-[#5f6d64]">
                    {activePlace.address} · {activePlace.hours}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <Link
                    href={`/${activePlace.category}/${activePlace.slug}`}
                    className="rounded-full bg-[#166534] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0f4f28]"
                  >
                    Xem chi tiết
                  </Link>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${activePlace.lat},${activePlace.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[#e4e9e5] px-4 py-2.5 text-xs font-bold text-[#0f1a14] hover:bg-[#f4f6f4]"
                  >
                    <span>Chỉ đường</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
