"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  Star,
  Plus,
  Minus,
  Crosshair,
  SlidersHorizontal,
  X,
  ExternalLink,
  Heart,
  MapPin,
} from "lucide-react";
import "leaflet/dist/leaflet.css";
import type LType from "leaflet";
import { CATEGORY_LIST, CategorySlug, Place } from "@/lib/types";

const CAT_ACC: Record<string, string> = {
  all: "#166534",
  "an-uong": "#B4461E",
  "ca-phe": "#6B481C",
  "khach-san": "#1D4ED8",
  "phong-tap": "#166534",
  "tham-quan": "#0F766E",
};

const CAT_NOUN: Record<string, string> = {
  all: "địa điểm",
  "an-uong": "quán ăn",
  "ca-phe": "quán cà phê",
  "khach-san": "chỗ nghỉ",
  "phong-tap": "phòng tập",
  "tham-quan": "điểm tham quan",
};

export default function MapExplorer({ places }: { places: Place[] }) {
  const [category, setCategory] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [selectedDistricts, setSelectedDistricts] = useState<string[]>([]);
  const [minRating, setMinRating] = useState<number>(0);
  const [sort, setSort] = useState<"rank" | "rating" | "reviews">("rank");
  const [showMap, setShowMap] = useState(true);
  const [layer, setLayer] = useState<"map" | "sat">("map");
  const [moveSearch, setMoveSearch] = useState(false);
  const [boundsBox, setBoundsBox] = useState<{
    s: number;
    w: number;
    n: number;
    e: number;
  } | null>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const leafletRef = useRef<typeof LType | null>(null);
  const mapRef = useRef<LType.Map | null>(null);
  const tileLayerRef = useRef<LType.TileLayer | null>(null);
  const markersLayerRef = useRef<LType.LayerGroup | null>(null);

  const acc = CAT_ACC[category] || "#166534";

  const districts = useMemo(() => {
    const counts = new Map<string, number>();
    places.forEach((p) => {
      if (category !== "all" && p.category !== category) return;
      if (p.district) counts.set(p.district, (counts.get(p.district) || 0) + 1);
    });
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [places, category]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return places
      .filter((p) => {
        if (category !== "all" && p.category !== category) return false;
        if (selectedDistricts.length > 0 && !selectedDistricts.includes(p.district))
          return false;
        if (minRating > 0 && p.rating < minRating) return false;
        if (q) {
          const hay = `${p.name} ${p.tagline} ${p.address} ${p.district} ${
            p.specialty || ""
          }`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        if (moveSearch && boundsBox) {
          if (
            p.lat < boundsBox.s ||
            p.lat > boundsBox.n ||
            p.lng < boundsBox.w ||
            p.lng > boundsBox.e
          ) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sort === "rating")
          return b.rating - a.rating || b.reviewCount - a.reviewCount;
        if (sort === "reviews") return b.reviewCount - a.reviewCount;
        return (a.rank || 999) - (b.rank || 999);
      });
  }, [places, category, selectedDistricts, minRating, query, moveSearch, boundsBox, sort]);

  const selectedPlace = useMemo(
    () => filtered.find((p) => p.slug === selectedSlug) || null,
    [filtered, selectedSlug]
  );

  // Initialize Leaflet map once
  useEffect(() => {
    if (!showMap || !mapContainerRef.current) return;
    let cancelled = false;

    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !mapContainerRef.current) return;
      leafletRef.current = L;

      if (!mapRef.current) {
        const map = L.map(mapContainerRef.current, {
          center: [10.935, 108.16],
          zoom: 12,
          zoomControl: false,
        });

        const tile = L.tileLayer(
          "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
          {
            attribution: "© OpenStreetMap",
            maxZoom: 19,
          }
        ).addTo(map);

        const group = L.layerGroup().addTo(map);
        mapRef.current = map;
        tileLayerRef.current = tile;
        markersLayerRef.current = group;

        map.on("moveend", () => {
          const b = map.getBounds();
          setBoundsBox({
            s: b.getSouth(),
            w: b.getWest(),
            n: b.getNorth(),
            e: b.getEast(),
          });
        });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [showMap]);

  // Destroy map cleanly when showMap toggled off
  useEffect(() => {
    if (!showMap && mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      markersLayerRef.current = null;
    }
  }, [showMap]);

  // Switch Map / Satellite tile layer
  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    if (!L || !map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const url =
      layer === "sat"
        ? "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
        : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";

    tileLayerRef.current = L.tileLayer(url, {
      attribution: layer === "sat" ? "© Esri" : "© OpenStreetMap",
      maxZoom: 19,
    }).addTo(map);
  }, [layer]);

  // Render custom pill markers whenever filtered / hover / selection changes
  useEffect(() => {
    const L = leafletRef.current;
    const group = markersLayerRef.current;
    if (!L || !group) return;

    group.clearLayers();

    filtered.forEach((p) => {
      if (!p.lat || !p.lng) return;
      const isActive = p.slug === selectedSlug || p.slug === hoveredSlug;
      const pinColor = CAT_ACC[p.category] || "#166534";

      const icon = L.divIcon({
        className: "bt-pin-wrap",
        html: `<div style="
          display:inline-flex;
          align-items:center;
          gap:4px;
          padding:5px 10px;
          border-radius:999px;
          font-family:var(--font-sans);
          font-size:12px;
          font-weight:800;
          white-space:nowrap;
          cursor:pointer;
          transition:transform .15s ease;
          transform:${isActive ? "scale(1.14)" : "scale(1)"};
          background:${isActive ? pinColor : "#ffffff"};
          color:${isActive ? "#ffffff" : "#0f1a14"};
          border:2px solid ${isActive ? "#ffffff" : pinColor};
          box-shadow:0 6px 16px rgba(15,26,20,${isActive ? ".32" : ".18"});
        "><span style="color:${isActive ? "#f2c77e" : "#f2b33d"}">★</span>${p.rating.toFixed(1)}</div>`,
        iconSize: [54, 28],
        iconAnchor: [27, 14],
      });

      const marker = L.marker([p.lat, p.lng], {
        icon,
        zIndexOffset: isActive ? 500 : 0,
      });

      marker.on("click", () => {
        setSelectedSlug(p.slug);
        mapRef.current?.flyTo([p.lat, p.lng], Math.max(mapRef.current.getZoom(), 14), {
          duration: 0.6,
        });
      });

      marker.addTo(group);
    });
  }, [filtered, hoveredSlug, selectedSlug]);

  const toggleDistrict = (d: string) => {
    setSelectedDistricts((prev) =>
      prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]
    );
  };

  const clearFilters = () => {
    setQuery("");
    setSelectedDistricts([]);
    setMinRating(0);
    setMoveSearch(false);
  };

  const toggleSave = (slug: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const focusPlace = (p: Place) => {
    setSelectedSlug(p.slug);
    if (mapRef.current && p.lat && p.lng) {
      mapRef.current.flyTo([p.lat, p.lng], 14, { duration: 0.6 });
    }
  };

  return (
    <div
      className="min-h-screen bg-[#FAFAF7] text-ink"
      style={{ ["--acc" as string]: acc }}
    >
      {/* Breadcrumb */}
      <div className="border-b border-black/5 bg-white">
        <div className="wrap flex items-center justify-between py-2.5 text-xs text-muted">
          <nav className="flex items-center gap-2" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-ink">
              Trang chủ
            </Link>
            <span>/</span>
            <span className="font-semibold text-ink">Bản đồ</span>
          </nav>
          <span className="hidden font-semibold sm:inline">
            Bình Thuận · Phan Thiết · Mũi Né · Phú Quý
          </span>
        </div>
      </div>

      {/* Top Toolbar (1:1 topthaibinh.vn/ban-do .top) */}
      <div className="sticky top-0 z-30 border-b border-black/10 bg-white/95 backdrop-blur-md">
        <div className="wrap flex flex-wrap items-center gap-3 py-3">
          {/* Category Tabs */}
          <div
            className="flex items-center gap-1 overflow-x-auto rounded-full bg-paper p-1 [scrollbar-width:none]"
            role="tablist"
            aria-label="Chọn mục tìm kiếm"
          >
            <button
              type="button"
              role="tab"
              aria-selected={category === "all"}
              onClick={() => {
                setCategory("all");
                setSelectedSlug(null);
              }}
              className={`rounded-full px-3.5 py-2 text-xs font-bold whitespace-nowrap transition sm:text-sm ${
                category === "all"
                  ? "bg-ink text-white shadow-sm"
                  : "text-muted hover:text-ink"
              }`}
            >
              Tất cả
            </button>
            {CATEGORY_LIST.map((cat) => {
              const active = category === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCategory(cat.slug);
                    setSelectedSlug(null);
                  }}
                  className={`rounded-full px-3.5 py-2 text-xs font-bold whitespace-nowrap transition sm:text-sm ${
                    active ? "text-white shadow-sm" : "text-muted hover:text-ink"
                  }`}
                  style={
                    active
                      ? { background: CAT_ACC[cat.slug as CategorySlug] }
                      : undefined
                  }
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search input */}
          <label className="flex min-h-10 min-w-[200px] flex-1 items-center gap-2 rounded-full border border-black/10 bg-paper px-4 focus-within:border-ink focus-within:bg-white">
            <Search className="h-4 w-4 shrink-0 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm theo tên, đường, đặc sản…"
              className="w-full bg-transparent text-sm font-medium text-ink outline-none placeholder:text-muted"
            />
          </label>

          {/* Mobile filter trigger */}
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 text-xs font-bold text-ink xl:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Bộ lọc</span>
          </button>

          {/* Show Map Toggle Switch (1:1 topthaibinh.vn) */}
          <label className="hidden cursor-pointer items-center gap-2.5 select-none lg:inline-flex">
            <span className="text-xs font-bold text-ink">Hiện bản đồ</span>
            <button
              type="button"
              role="switch"
              aria-checked={showMap}
              onClick={() => setShowMap((v) => !v)}
              className={`relative h-6 w-11 rounded-full transition-colors ${
                showMap ? "" : "bg-black/20"
              }`}
              style={showMap ? { background: "var(--acc)" } : undefined}
            >
              <span
                className={`block size-5 translate-y-0.5 rounded-full bg-white shadow transition-transform ${
                  showMap ? "translate-x-[22px]" : "translate-x-0.5"
                }`}
              />
            </button>
          </label>
        </div>
      </div>

      {/* Main 3-Panel Split App */}
      <div
        className={`grid min-h-[calc(100vh-140px)] ${
          showMap
            ? "lg:grid-cols-[minmax(0,1fr)_48%] xl:grid-cols-[260px_minmax(0,1fr)_46%]"
            : "xl:grid-cols-[260px_minmax(0,1fr)]"
        }`}
      >
        {/* PANEL 1: LEFT FILTERS SIDEBAR */}
        <aside
          className={`border-r border-black/10 bg-white p-5 ${
            mobileFiltersOpen
              ? "fixed inset-0 z-50 overflow-y-auto xl:static"
              : "hidden xl:block"
          }`}
          aria-label="Bộ lọc"
        >
          <div className="flex items-center justify-between border-b border-black/10 pb-3.5">
            <h2 className="text-base font-extrabold text-ink">Bộ lọc</h2>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-bold hover:underline"
                style={{ color: "var(--acc)" }}
              >
                Xoá tất cả
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="rounded-full p-1 text-muted xl:hidden"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Khu vực */}
          <div className="mt-5">
            <h3 className="text-xs font-bold tracking-wider text-muted uppercase">
              Khu vực
            </h3>
            <div className="mt-3 space-y-2">
              {districts.map(([dist, cnt]) => {
                const checked = selectedDistricts.includes(dist);
                return (
                  <label
                    key={dist}
                    className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-1.5 text-sm hover:bg-paper"
                  >
                    <span className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleDistrict(dist)}
                        className="size-4 rounded accent-[#166534]"
                      />
                      <span className="font-medium text-ink">{dist}</span>
                    </span>
                    <span className="text-xs font-semibold text-muted tabular-nums">
                      {cnt}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Đánh giá */}
          <div className="mt-6 border-t border-black/10 pt-5">
            <h3 className="text-xs font-bold tracking-wider text-muted uppercase">
              Đánh giá tối thiểu
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                { val: 0, label: "Tất cả" },
                { val: 4.7, label: "★ 4.7+" },
                { val: 4.8, label: "★ 4.8+" },
                { val: 4.9, label: "★ 4.9+" },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setMinRating(opt.val)}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                    minRating === opt.val
                      ? "text-white"
                      : "bg-paper text-ink/80 hover:bg-black/10"
                  }`}
                  style={
                    minRating === opt.val
                      ? { background: "var(--acc)" }
                      : undefined
                  }
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {mobileFiltersOpen && (
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-8 w-full rounded-xl py-3 text-sm font-bold text-white xl:hidden"
              style={{ background: "var(--acc)" }}
            >
              Xem {filtered.length} {CAT_NOUN[category]}
            </button>
          )}
        </aside>

        {/* PANEL 2: MIDDLE RESULTS GRID */}
        <section
          className="overflow-y-auto bg-[#FAFAF7] p-5 lg:max-h-[calc(100vh-140px)]"
          aria-label="Kết quả"
        >
          <div className="flex flex-wrap items-end justify-between gap-3 pb-4">
            <div>
              <p
                className="text-[11px] font-bold tracking-[.14em] uppercase"
                style={{ color: "var(--acc)" }}
              >
                Bản đồ Bình Thuận Vivu
              </p>
              <h1 className="mt-0.5 text-xl font-extrabold text-ink sm:text-2xl">
                <b>{filtered.length}</b> {CAT_NOUN[category]}
              </h1>
            </div>

            <label className="flex items-center gap-2 text-xs font-semibold text-muted">
              <span>Sắp xếp</span>
              <select
                value={sort}
                onChange={(e) =>
                  setSort(e.target.value as "rank" | "rating" | "reviews")
                }
                className="rounded-lg border border-black/10 bg-white px-2.5 py-1.5 text-xs font-bold text-ink outline-none"
              >
                <option value="rank">Xếp hạng cao nhất</option>
                <option value="rating">Điểm đánh giá</option>
                <option value="reviews">Nhiều đánh giá nhất</option>
              </select>
            </label>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-black/10 bg-white p-10 text-center">
              <p className="text-sm font-bold text-ink">
                Không có kết quả phù hợp. Thử nới bộ lọc hoặc kéo bản đồ sang khu
                khác.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 rounded-full px-5 py-2 text-xs font-bold text-white"
                style={{ background: "var(--acc)" }}
              >
                Xoá bộ lọc
              </button>
            </div>
          ) : (
            <div
              className={`grid gap-4 ${
                showMap
                  ? "sm:grid-cols-2"
                  : "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              }`}
            >
              {filtered.map((p) => {
                const isSel = selectedSlug === p.slug;
                const isSaved = savedSlugs.includes(p.slug);
                return (
                  <article
                    key={p.slug}
                    onMouseEnter={() => setHoveredSlug(p.slug)}
                    onMouseLeave={() => setHoveredSlug(null)}
                    onClick={() => focusPlace(p)}
                    className={`group cursor-pointer overflow-hidden rounded-xl border bg-white transition ${
                      isSel
                        ? "border-2 shadow-md"
                        : "border-black/10 hover:-translate-y-0.5 hover:shadow-md"
                    }`}
                    style={isSel ? { borderColor: "var(--acc)" } : undefined}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-black/10">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.coverImage}
                        alt={p.name}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-2.5 left-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-ink shadow-sm">
                        {p.district}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => toggleSave(p.slug, e)}
                        aria-label={`Lưu ${p.name}`}
                        className={`absolute top-2.5 right-2.5 grid size-8 place-items-center rounded-full backdrop-blur-md transition ${
                          isSaved
                            ? "bg-white text-rose-600"
                            : "bg-black/35 text-white hover:bg-white hover:text-rose-600"
                        }`}
                      >
                        <Heart
                          className="h-4 w-4"
                          fill={isSaved ? "currentColor" : "none"}
                        />
                      </button>
                    </div>

                    <div className="p-3.5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="line-clamp-1 text-sm font-extrabold text-ink">
                          <Link
                            href={`/${p.category}/${p.slug}`}
                            onClick={(e) => e.stopPropagation()}
                            className="hover:underline"
                          >
                            {p.name}
                          </Link>
                        </h3>
                        <span className="inline-flex shrink-0 items-center gap-0.5 text-xs font-bold text-ink">
                          <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                          {p.rating.toFixed(1)}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-1 text-xs text-muted">
                        {p.address}
                      </p>
                      <div className="mt-2.5 flex items-center justify-between border-t border-black/5 pt-2.5 text-xs">
                        <span
                          className="font-bold"
                          style={{ color: "var(--acc)" }}
                        >
                          {p.priceRange}
                        </span>
                        <Link
                          href={`/${p.category}/${p.slug}`}
                          onClick={(e) => e.stopPropagation()}
                          className="font-bold text-ink hover:underline"
                        >
                          Chi tiết →
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* PANEL 3: RIGHT INTERACTIVE LEAFLET MAP */}
        {showMap && (
          <section
            className="relative h-[520px] w-full bg-[#e4e9e5] lg:sticky lg:top-[64px] lg:h-[calc(100vh-140px)]"
            aria-label="Bản đồ tương tác"
          >
            <div ref={mapContainerRef} className="size-full" />

            {/* Top-left floating UI: Bản đồ | Vệ tinh + Tìm khi kéo */}
            <div className="pointer-events-auto absolute top-4 left-4 z-[800] flex flex-wrap items-center gap-2">
              <div className="flex rounded-full bg-white p-1 shadow-lg ring-1 ring-black/10">
                <button
                  type="button"
                  onClick={() => setLayer("map")}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    layer === "map"
                      ? "bg-ink text-white"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  Bản đồ
                </button>
                <button
                  type="button"
                  onClick={() => setLayer("sat")}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    layer === "sat"
                      ? "bg-ink text-white"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  Vệ tinh
                </button>
              </div>

              <label className="flex cursor-pointer items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-ink shadow-lg ring-1 ring-black/10">
                <input
                  type="checkbox"
                  checked={moveSearch}
                  onChange={(e) => setMoveSearch(e.target.checked)}
                  className="size-3.5 accent-[#166534]"
                />
                <span>Tìm khi di chuyển bản đồ</span>
              </label>
            </div>

            {/* Bottom-right floating UI: Zoom + / - / Locate */}
            <div className="pointer-events-auto absolute right-4 bottom-6 z-[800] flex flex-col gap-2">
              <button
                type="button"
                aria-label="Phóng to"
                onClick={() => mapRef.current?.zoomIn()}
                className="grid size-10 place-items-center rounded-full bg-white text-ink shadow-lg ring-1 ring-black/10 hover:bg-paper"
              >
                <Plus className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Thu nhỏ"
                onClick={() => mapRef.current?.zoomOut()}
                className="grid size-10 place-items-center rounded-full bg-white text-ink shadow-lg ring-1 ring-black/10 hover:bg-paper"
              >
                <Minus className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Về trung tâm Phan Thiết"
                onClick={() => mapRef.current?.flyTo([10.935, 108.16], 12, { duration: 0.7 })}
                className="grid size-10 place-items-center rounded-full text-white shadow-lg"
                style={{ background: "var(--acc)" }}
              >
                <Crosshair className="h-4 w-4" />
              </button>
            </div>

            {/* Selected Place Floating Card */}
            {selectedPlace && (
              <div className="pointer-events-auto absolute right-16 bottom-6 left-4 z-[800] max-w-md rounded-2xl bg-white p-3 shadow-2xl ring-1 ring-black/10">
                <button
                  type="button"
                  onClick={() => setSelectedSlug(null)}
                  className="absolute top-2.5 right-2.5 rounded-full p-1 text-muted hover:bg-paper"
                  aria-label="Đóng"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="flex gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={selectedPlace.coverImage}
                    alt={selectedPlace.name}
                    className="h-20 w-24 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1 pr-5">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-muted">
                      <MapPin className="h-3 w-3" style={{ color: "var(--acc)" }} />
                      <span>{selectedPlace.district}</span>
                      <span>·</span>
                      <span className="text-ink">
                        ★ {selectedPlace.rating.toFixed(1)}
                      </span>
                    </div>
                    <h3 className="mt-0.5 truncate text-sm font-extrabold text-ink">
                      {selectedPlace.name}
                    </h3>
                    <p className="truncate text-xs text-muted">
                      {selectedPlace.address}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <Link
                        href={`/${selectedPlace.category}/${selectedPlace.slug}`}
                        className="rounded-full px-3 py-1 text-[11px] font-bold text-white"
                        style={{ background: "var(--acc)" }}
                      >
                        Xem chi tiết
                      </Link>
                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${selectedPlace.lat},${selectedPlace.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-black/10 px-2.5 py-1 text-[11px] font-bold text-ink hover:bg-paper"
                      >
                        <span>Chỉ đường</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
