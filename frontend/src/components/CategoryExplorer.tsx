"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, Clock, Trophy, Star, ArrowRight } from "lucide-react";
import { CategoryMeta, CategorySlug, Place } from "@/lib/types";

interface CategoryExplorerProps {
  meta: CategoryMeta;
  initialPlaces: Place[];
  initialSubcategory?: string;
  initialDistrict?: string;
}

const CAT_THEME: Record<
  CategorySlug,
  { acc: string; heroBg: string; titleTop: string; minPrice: string; extraChips?: string[] }
> = {
  "an-uong": {
    acc: "#B4461E",
    heroBg:
      "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=1800&q=80",
    titleTop: "Top quán ăn",
    minPrice: "từ 25k",
    extraChips: ["Lẩu thả", "Bánh căn", "Răng mực nướng", "Bánh quai vạc"],
  },
  "ca-phe": {
    acc: "#6B481C",
    heroBg:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1800&q=80",
    titleTop: "Top quán cà phê",
    minPrice: "từ 35k",
  },
  "khach-san": {
    acc: "#1D4ED8",
    heroBg:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1800&q=80",
    titleTop: "Top khách sạn & resort",
    minPrice: "từ 750k",
  },
  "phong-tap": {
    acc: "#166534",
    heroBg:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1800&q=80",
    titleTop: "Top phòng tập",
    minPrice: "từ 450k",
  },
  "tham-quan": {
    acc: "#0F766E",
    heroBg:
      "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1800&q=80",
    titleTop: "Top danh lam",
    minPrice: "Miễn phí",
  },
};

export default function CategoryExplorer({
  meta,
  initialPlaces,
  initialSubcategory = "all",
  initialDistrict = "all",
}: CategoryExplorerProps) {
  const theme = CAT_THEME[meta.slug];
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState(initialSubcategory);
  const [district, setDistrict] = useState(initialDistrict);
  const [sort, setSort] = useState<"newest" | "rank" | "rating">("rank");
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);

  const toggleSave = (slug: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  // Build filter pills: for an-uong use actual specialties like topthaibinh.vn, otherwise subcategories
  const filterPills = useMemo(() => {
    if (meta.slug === "an-uong") {
      const specs = ["Lẩu thả", "Bánh căn", "Răng mực nướng", "Bánh quai vạc"];
      return [
        { value: "all", label: "Tất cả", count: initialPlaces.length },
        ...specs.map((sp) => ({
          value: `spec:${sp}`,
          label: sp,
          count: initialPlaces.filter(
            (p) =>
              p.specialty?.toLowerCase() === sp.toLowerCase() ||
              p.name.toLowerCase().includes(sp.toLowerCase())
          ).length,
        })),
        {
          value: "hai-san",
          label: "Hải sản",
          count: initialPlaces.filter((p) => p.subcategory === "hai-san").length,
        },
      ];
    }

    return meta.subcategories.map((s) => ({
      value: s.value,
      label: s.label,
      count:
        s.value === "all"
          ? initialPlaces.length
          : initialPlaces.filter((p) => p.subcategory === s.value).length,
    }));
  }, [meta, initialPlaces]);

  const districts = useMemo(() => {
    const set = new Set<string>();
    initialPlaces.forEach((p) => {
      if (p.district) set.add(p.district);
    });
    return ["all", ...Array.from(set)];
  }, [initialPlaces]);

  const stats = useMemo(() => {
    const totalReviews = initialPlaces.reduce((s, p) => s + (p.reviewCount || 0), 0);
    const avg =
      initialPlaces.length > 0
        ? initialPlaces.reduce((s, p) => s + p.rating, 0) / initialPlaces.length
        : 4.8;
    return { totalReviews, avg };
  }, [initialPlaces]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = initialPlaces.filter((p) => {
      if (activeFilter !== "all") {
        if (activeFilter.startsWith("spec:")) {
          const sp = activeFilter.slice(5).toLowerCase();
          const match =
            p.specialty?.toLowerCase() === sp ||
            p.name.toLowerCase().includes(sp);
          if (!match) return false;
        } else if (p.subcategory !== activeFilter) {
          return false;
        }
      }
      if (district !== "all" && p.district !== district) return false;
      if (q) {
        const hay = `${p.name} ${p.tagline} ${p.address} ${p.district} ${
          p.specialty || ""
        }`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sort === "newest") {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sort === "rating") {
        return b.rating - a.rating || b.reviewCount - a.reviewCount;
      }
      return (a.rank || 999) - (b.rank || 999);
    });
  }, [initialPlaces, query, activeFilter, district, sort]);

  const renderPhotoCard = (place: Place, idx: number, isFeat = false) => {
    const isSaved = savedSlugs.includes(place.slug);
    const num = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
    return (
      <Link
        href={`/${place.category}/${place.slug}`}
        className="card group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-xl text-white shadow-[0_10px_30px_-12px_rgba(0,0,0,.45)] ring-1 ring-black/5 transition duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_24px_50px_-16px_rgba(0,0,0,.55)]"
        style={{ background: theme.acc }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={place.coverImage}
          alt={place.name}
          loading="lazy"
          className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
        />
        <span className="absolute inset-0 -z-10 bg-gradient-to-b from-black/25 via-transparent via-40% to-black/85" />

        <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
          <span
            className={`grid place-items-center rounded-lg px-2 font-extrabold tabular-nums shadow-md ${
              isFeat
                ? "h-14 min-w-14 bg-gold text-2xl text-ink"
                : idx === 0
                  ? "h-10 min-w-10 bg-gold text-lg text-ink"
                  : "h-10 min-w-10 bg-black/50 text-lg text-white backdrop-blur-md"
            }`}
          >
            {num}
          </span>
          <button
            type="button"
            onClick={(e) => toggleSave(place.slug, e)}
            aria-label={`Lưu ${place.name}`}
            aria-pressed={isSaved}
            className={`grid size-10 place-items-center rounded-full backdrop-blur-md transition ${
              isSaved
                ? "bg-white text-[#c2410c]"
                : "bg-black/25 text-white hover:bg-white hover:text-[#c2410c]"
            }`}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill={isSaved ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
            </svg>
          </button>
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-white/85">
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 backdrop-blur-sm">
              {place.specialty || place.district}
            </span>
            <span className="font-bold text-gold-soft">
              ★ {place.rating.toFixed(1)}
            </span>
            <span className="opacity-75">({place.reviewCount})</span>
          </div>

          <h3
            className={`mt-2 leading-tight font-extrabold ${
              isFeat ? "text-2xl sm:text-3xl" : "text-lg"
            }`}
          >
            {place.name}
          </h3>

          {isFeat && (
            <p className="mt-2 line-clamp-2 max-w-md text-sm text-white/80">
              {place.tagline}
            </p>
          )}

          <div className="mt-2.5 flex items-center justify-between gap-2 text-xs text-white/75">
            <span className="truncate">{place.address}</span>
            <span className="shrink-0 font-bold text-gold-soft">
              {place.priceRange}
            </span>
          </div>
        </div>
      </Link>
    );
  };

  return (
    <div style={{ ["--acc" as string]: theme.acc }}>
      {/* ==================== 1. FULL-BLEED DARK HERO (1:1 topthaibinh.vn) ==================== */}
      <section className="relative isolate overflow-hidden bg-night text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={theme.heroBg}
          alt=""
          className="absolute inset-0 -z-20 size-full object-cover opacity-40"
        />
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(100deg, rgba(7,18,13,.92) 0%, rgba(7,18,13,.72) 55%, rgba(7,18,13,.45) 100%)",
          }}
        />

        <div className="wrap pt-32 pb-14 sm:pt-40 sm:pb-16">
          <nav
            className="flex flex-wrap items-center gap-2 text-[13px] text-white/60"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-white">
              Trang chủ
            </Link>
            <span>/</span>
            <Link href="/xep-hang" className="hover:text-white">
              Xếp hạng
            </Link>
            <span>/</span>
            <span className="font-semibold text-white" aria-current="page">
              {meta.label}
            </span>
          </nav>

          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-bold tracking-[.14em] text-gold-soft uppercase backdrop-blur">
            Bảng xếp hạng · cập nhật tháng 12, 2026
          </p>

          <h1 className="mt-5 max-w-4xl font-serif text-[clamp(38px,6vw,76px)] leading-[1.04] font-medium tracking-tight">
            <span className="block">{theme.titleTop}</span>
            <i className="block text-gold-soft">Bình Thuận</i>
          </h1>

          <p className="mt-5 max-w-2xl text-[clamp(15px,1.3vw,18px)] leading-relaxed text-white/75">
            {meta.heroSubtitle}
          </p>

          {/* 4-column glass stats bar */}
          <dl className="mt-10 grid max-w-3xl grid-cols-2 overflow-hidden rounded-lg border border-white/15 bg-white/[.06] backdrop-blur-md sm:grid-cols-4">
            <div className="px-5 py-4">
              <dt className="sr-only">{meta.noun}</dt>
              <dd className="text-2xl font-extrabold tracking-tight">
                {initialPlaces.length}
              </dd>
              <dd className="text-[13px] whitespace-nowrap text-white/60">
                {meta.noun}
              </dd>
            </div>
            <div className="border-l border-white/15 px-5 py-4">
              <dt className="sr-only">điểm trung bình</dt>
              <dd className="text-2xl font-extrabold tracking-tight">
                ★ {stats.avg.toFixed(1)}
              </dd>
              <dd className="text-[13px] whitespace-nowrap text-white/60">
                điểm trung bình
              </dd>
            </div>
            <div className="border-t border-white/15 px-5 py-4 sm:border-t-0 sm:border-l">
              <dt className="sr-only">mức giá</dt>
              <dd className="text-2xl font-extrabold tracking-tight">
                {theme.minPrice}
              </dd>
              <dd className="text-[13px] whitespace-nowrap text-white/60">
                mức giá
              </dd>
            </div>
            <div className="border-t border-l border-white/15 px-5 py-4 sm:border-t-0">
              <dt className="sr-only">lượt đánh giá</dt>
              <dd className="text-2xl font-extrabold tracking-tight">
                {stats.totalReviews.toLocaleString("vi-VN")}
              </dd>
              <dd className="text-[13px] whitespace-nowrap text-white/60">
                lượt đánh giá
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ==================== MAIN (#FAFAF7) ==================== */}
      <div className="bg-[#FAFAF7]">
        {/* SEC 1: BẢNG VÀNG BENTO GRID */}
        <section className="wrap pt-14 pb-6" aria-labelledby="top-h">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p
                className="text-xs font-bold tracking-[.16em] uppercase"
                style={{ color: "var(--acc)" }}
              >
                Bảng vàng · tháng 12, 2026
              </p>
              <h2
                id="top-h"
                className="mt-2 font-serif text-[clamp(28px,3.4vw,44px)] leading-tight font-medium tracking-tight"
              >
                {initialPlaces.length} {meta.noun}{" "}
                <i style={{ color: "var(--acc)" }}>nổi bật nhất</i>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-muted">
              Bài được kiểm chứng thực tế bởi người địa phương. Chọn lọc theo
              chất lượng, không xếp hạng theo quảng cáo.
            </p>
          </div>

          <div className="grid auto-rows-[270px] gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {initialPlaces.slice(0, 5).map((place, idx) => (
              <div
                key={place.slug}
                className={idx === 0 ? "sm:col-span-2 sm:row-span-2" : ""}
              >
                {renderPhotoCard(place, idx, idx === 0)}
              </div>
            ))}
          </div>
        </section>

        {/* SEC 2: GRADIENT CTA BANNER */}
        <div className="wrap py-8">
          <section
            className="relative overflow-hidden rounded-2xl p-8 text-white sm:p-12"
            style={{
              background:
                "linear-gradient(120deg, var(--acc), color-mix(in oklab, var(--acc) 55%, black))",
            }}
          >
            <div className="relative flex flex-wrap items-center justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="font-serif text-[clamp(26px,3vw,38px)] leading-tight font-medium">
                  Biết {meta.noun} ngon mà chưa có trong danh sách?
                </h2>
                <p className="mt-2 text-white/80">
                  Gửi cho tụi mình — người địa phương sẽ ghé kiểm tra và chấm
                  điểm trong tuần.
                </p>
              </div>
              <Link
                href="/dang-dia-diem"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-bold text-ink transition hover:-translate-y-0.5"
              >
                <span>Đăng địa điểm</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        </div>

        {/* SEC 3: TẤT CẢ + STICKY GLASS TOOLBAR + FULL-BLEED PHOTO GRID */}
        <section className="pt-6 pb-20" aria-labelledby="all-h">
          <div className="wrap mb-5">
            <h2
              id="all-h"
              className="text-[clamp(24px,2.6vw,34px)] font-extrabold tracking-tight"
            >
              Tất cả {meta.noun}{" "}
              <span className="text-muted">({filtered.length})</span>
            </h2>
          </div>

          <div className="sticky top-0 z-20 border-y border-black/5 bg-white/85 backdrop-blur-xl backdrop-saturate-150">
            <div className="wrap flex flex-wrap items-center gap-3 py-3 max-sm:gap-2 max-sm:py-2.5">
              <div className="flex min-h-11 min-w-[min(100%,260px)] flex-1 items-center gap-2 rounded-full bg-paper px-4 max-sm:basis-full">
                <Search className="h-4 w-4 shrink-0 text-muted" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Tìm ${meta.noun}, món đặc sản…`}
                  className="min-w-0 flex-1 border-0 bg-transparent text-sm font-semibold text-ink outline-none placeholder:font-medium placeholder:text-muted"
                />
              </div>

              <div
                className="-mx-1 flex min-w-0 flex-[2] gap-2 overflow-x-auto px-1 py-1 [scrollbar-width:none] max-sm:basis-full"
                role="group"
                aria-label="Lọc theo loại hình"
              >
                {filterPills.map((pill) => {
                  const active = activeFilter === pill.value;
                  return (
                    <button
                      key={pill.value}
                      type="button"
                      onClick={() => setActiveFilter(pill.value)}
                      aria-pressed={active}
                      className={`inline-flex min-h-10 flex-none items-center gap-2 rounded-full px-4 text-sm font-semibold transition ${
                        active
                          ? "text-white shadow-md"
                          : "bg-paper text-ink/80 hover:bg-black/[.06]"
                      }`}
                      style={active ? { background: "var(--acc)" } : undefined}
                    >
                      <span>{pill.label}</span>
                      <span
                        className={`rounded-full px-1.5 text-[11px] font-bold tabular-nums ${
                          active
                            ? "bg-white/25 text-white"
                            : "bg-white text-muted"
                        }`}
                      >
                        {pill.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 max-sm:w-full">
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="min-h-10 rounded-full bg-paper px-3.5 text-xs font-semibold text-ink outline-none"
                >
                  <option value="all">Toàn tỉnh</option>
                  {districts
                    .filter((d) => d !== "all")
                    .map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                </select>

                <div
                  className="flex rounded-full bg-paper p-1 max-sm:flex-1"
                  role="radiogroup"
                  aria-label="Sắp xếp"
                >
                  {[
                    { key: "rank", label: "Xếp hạng", icon: Trophy },
                    { key: "newest", label: "Mới nhất", icon: Clock },
                    { key: "rating", label: "Đánh giá", icon: Star },
                  ].map((s) => {
                    const Icon = s.icon;
                    const active = sort === s.key;
                    return (
                      <button
                        key={s.key}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() =>
                          setSort(s.key as "newest" | "rank" | "rating")
                        }
                        className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold transition max-sm:flex-1 max-sm:justify-center ${
                          active
                            ? "bg-white text-ink shadow-sm"
                            : "text-muted hover:text-ink"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">{s.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="wrap pt-6">
            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-line bg-white p-12 text-center">
                <p className="text-base font-bold text-ink">
                  Không tìm thấy {meta.noun} phù hợp với bộ lọc hiện tại.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveFilter("all");
                    setDistrict("all");
                  }}
                  className="mt-4 rounded-full px-5 py-2.5 text-xs font-bold text-white"
                  style={{ background: "var(--acc)" }}
                >
                  Xóa bộ lọc
                </button>
              </div>
            ) : (
              <div className="grid auto-rows-[260px] gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filtered.map((place, idx) => (
                  <div key={place.slug}>{renderPhotoCard(place, idx, false)}</div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
