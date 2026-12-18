"use client";

import Link from "next/link";
import { useState } from "react";
import {
  MapPin,
  Heart,
  Star,
  Clock,
  Phone,
  Check,
  Sparkles,
  ExternalLink,
  X,
  CheckCircle2,
} from "lucide-react";
import { CategoryMeta, CategorySlug, Place, Review } from "@/lib/types";
import ReviewSection from "./ReviewSection";

const CAT_DETAIL_THEME: Record<
  CategorySlug,
  { acc: string; unit: string; ctaLabel: string; rankTitle: string; tags: string[] }
> = {
  "an-uong": {
    acc: "#B4461E",
    unit: "/người",
    ctaLabel: "Đặt bàn ngay",
    rankTitle: "Top quán ăn",
    tags: ["#đặc sản", "#địa phương", "#giá tốt"],
  },
  "ca-phe": {
    acc: "#6B481C",
    unit: "/người",
    ctaLabel: "Đặt bàn",
    rankTitle: "Top quán cà phê",
    tags: ["#view đẹp", "#hẹn hò", "#làm việc"],
  },
  "khach-san": {
    acc: "#1D4ED8",
    unit: "/đêm",
    ctaLabel: "Kiểm tra phòng trống",
    rankTitle: "Top khách sạn",
    tags: ["#nghỉ dưỡng", "#biển đẹp", "#gia đình"],
  },
  "phong-tap": {
    acc: "#166534",
    unit: "/tháng",
    ctaLabel: "Đăng ký tập thử miễn phí",
    rankTitle: "Top phòng tập",
    tags: ["#tập gym", "#có PT", "#sạch đẹp"],
  },
  "tham-quan": {
    acc: "#0F766E",
    unit: "/vé",
    ctaLabel: "Xem chỉ đường Google Maps",
    rankTitle: "Top danh lam",
    tags: ["#check-in", "#bình minh", "#cảnh đẹp"],
  },
};

interface PlaceDetailClientProps {
  place: Place;
  catMeta: CategoryMeta;
  reviews: Review[];
  related: Place[];
}

export default function PlaceDetailClient({
  place,
  catMeta,
  reviews,
  related,
}: PlaceDetailClientProps) {
  const theme = CAT_DETAIL_THEME[place.category];
  const [saved, setSaved] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingDone, setBookingDone] = useState(false);

  const photos = [
    place.coverImage,
    ...(place.gallery || []).filter((g) => g && g !== place.coverImage),
  ];
  const gallerySlots = [0, 1, 2, 3, 4];

  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`;

  return (
    <div
      className="min-h-screen bg-[#FAFAF7] pb-20 text-ink"
      style={{ ["--acc" as string]: theme.acc }}
    >
      {/* Breadcrumb bar */}
      <div className="wrap pt-6 pb-4">
        <nav
          className="flex flex-wrap items-center gap-2 text-[13px] text-muted"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="hover:text-ink">
            Trang chủ
          </Link>
          <span>/</span>
          <Link href={`/${place.category}`} className="hover:text-ink">
            {catMeta.label}
          </Link>
          <span>/</span>
          <span className="font-semibold text-ink" aria-current="page">
            {place.name}
          </span>
        </nav>
      </div>

      {/* 5-photo Airbnb-style Bento Gallery Mosaic (1:1 topthaibinh.vn) */}
      <div className="wrap">
        <div className="grid h-[300px] grid-cols-2 gap-2.5 overflow-hidden rounded-2xl sm:h-[400px] md:h-[460px] md:grid-cols-4 md:grid-rows-2">
          {gallerySlots.map((idx) => {
            const img = photos[idx];
            const isMain = idx === 0;
            const hideOnMobile = idx >= 3 ? "hidden md:block" : "";
            return (
              <button
                key={idx}
                type="button"
                onClick={() => img && setLightboxImg(img)}
                className={`group relative overflow-hidden text-left ${
                  isMain ? "col-span-2 row-span-2" : ""
                } ${hideOnMobile}`}
                style={{ background: idx % 2 === 0 ? "#3E3130" : "#2E3A4A" }}
                aria-label={img ? `Xem ảnh ${place.name}` : "Chưa có ảnh"}
              >
                {img ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img}
                      alt={place.name}
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {isMain && (
                      <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-ink shadow-sm">
                        Ảnh thực tế · 12/2026
                      </span>
                    )}
                  </>
                ) : (
                  <span className="grid size-full place-items-center text-white/25">
                    <Sparkles className="h-9 w-9" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 2-column layout: left content + 380px sticky aside */}
      <div className="wrap my-9 grid items-start gap-12 max-lg:gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0">
          {/* Title, badges, rating & 3 action buttons */}
          <section className="border-b border-black/10 pb-9">
            <div className="flex flex-wrap gap-2 text-xs font-bold">
              {place.rank > 0 && (
                <span className="rounded-full bg-gold px-3 py-1.5 text-ink">
                  #{place.rank} {theme.rankTitle}
                </span>
              )}
              <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-emerald-800">
                ✓ Đã kiểm tra tận nơi
              </span>
              <span
                className="rounded-full px-3 py-1.5"
                style={{
                  background: "color-mix(in srgb, var(--acc) 12%, #fff)",
                  color: "var(--acc)",
                }}
              >
                {place.specialty || place.district}
              </span>
              {theme.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-black/10 bg-white px-3 py-1.5 text-ink/80"
                >
                  {t}
                </span>
              ))}
            </div>

            <h1 className="mt-4 font-serif text-[clamp(32px,4vw,56px)] leading-tight font-medium text-ink">
              {place.name}
            </h1>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[15px] text-muted">
              <span>
                <span className="text-gold">★★★★★</span>{" "}
                <b className="text-ink">
                  {place.rating.toFixed(1).replace(".", ",")}
                </b>{" "}
                ({place.reviewCount.toLocaleString("vi-VN")} đánh giá)
              </span>
              <span>{place.priceRange}</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {place.district} · Bình Thuận
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-black/10 bg-white px-5 text-base font-semibold text-ink transition hover:border-black/25"
              >
                <MapPin className="h-[18px] w-[18px]" style={{ color: "var(--acc)" }} />
                <span>Bản đồ</span>
              </a>

              <button
                type="button"
                onClick={() => setSaved((s) => !s)}
                aria-pressed={saved}
                className={`flex min-h-12 items-center justify-center gap-2 rounded-lg border bg-white px-5 text-base font-semibold transition ${
                  saved
                    ? "border-rose-300 text-rose-600"
                    : "border-black/10 text-ink hover:border-black/25"
                }`}
              >
                <Heart
                  className="h-[18px] w-[18px]"
                  fill={saved ? "currentColor" : "none"}
                  style={saved ? undefined : { color: "var(--acc)" }}
                />
                <span>{saved ? "Đã lưu" : "Lưu"}</span>
              </button>

              <a
                href="#danh-gia"
                className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-black/10 bg-white px-5 text-base font-semibold text-ink transition hover:border-black/25"
              >
                <Star className="h-[18px] w-[18px]" style={{ color: "var(--acc)" }} />
                <span>Đánh giá</span>
              </a>
            </div>
          </section>

          {/* Vì sao nên chọn */}
          <section className="border-b border-black/10 py-9">
            <h2 className="mb-4 text-2xl font-bold">Vì sao nên chọn</h2>
            <p className="mb-3 text-[16px] leading-7 font-medium text-[#3D332C]">
              {place.tagline}
            </p>
            <p className="text-[16px] leading-8 text-[#3D332C]">
              {place.description}
            </p>

            {place.highlights && place.highlights.length > 0 && (
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {place.highlights.map((h, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-black/5 bg-white p-4"
                  >
                    <Sparkles
                      className="h-6 w-6"
                      style={{ color: "var(--acc)" }}
                    />
                    <b className="mt-3 block text-sm leading-snug text-ink">
                      Điểm cộng #{i + 1}
                    </b>
                    <small className="mt-1 block text-xs leading-relaxed text-muted">
                      {h}
                    </small>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Thực đơn & giá */}
          {place.menuItems && place.menuItems.length > 0 && (
            <section className="border-b border-black/10 py-9">
              <h2 className="mb-4 text-2xl font-bold">Thực đơn &amp; giá</h2>
              <div className="overflow-hidden rounded-xl border border-black/5 bg-white">
                <div className="divide-y divide-black/5">
                  {place.menuItems.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between gap-4 px-5 py-4"
                    >
                      <div>
                        <div className="text-[15px] font-bold text-ink">
                          {item.name}
                        </div>
                        {item.note && (
                          <span
                            className="mt-1 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                            style={{
                              background:
                                "color-mix(in srgb, var(--acc) 12%, #fff)",
                              color: "var(--acc)",
                            }}
                          >
                            {item.note}
                          </span>
                        )}
                      </div>
                      <span
                        className="shrink-0 text-[15px] font-extrabold tabular-nums"
                        style={{ color: "var(--acc)" }}
                      >
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Tiện ích (1:1 topthaibinh.vn icon-box cards) */}
          {place.amenities && place.amenities.length > 0 && (
            <section className="border-b border-black/10 py-9">
              <h2 className="mb-4 text-2xl font-bold">Tiện ích</h2>
              <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3">
                {place.amenities.map((am) => (
                  <li
                    key={am}
                    className="flex items-center gap-3.5 rounded-lg border border-black/5 bg-white px-3.5 py-3"
                  >
                    <span
                      className="grid size-11 flex-none place-items-center rounded-md bg-black/[.04]"
                      style={{ color: "var(--acc)" }}
                    >
                      <Check className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <span className="min-w-0 text-[15px] leading-tight font-semibold text-ink">
                      {am}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Giờ mở cửa & vị trí */}
          <section className="border-b border-black/10 py-9">
            <h2 className="mb-4 text-2xl font-bold">Giờ mở cửa &amp; vị trí</h2>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-3.5 rounded-xl border border-black/5 bg-white p-5 text-[15px]">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0"
                    style={{ color: "var(--acc)" }}
                  />
                  <div>
                    <div className="text-xs font-bold text-muted uppercase">
                      Địa chỉ
                    </div>
                    <div className="mt-0.5 font-semibold text-ink">
                      {place.address}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0"
                    style={{ color: "var(--acc)" }}
                  />
                  <div>
                    <div className="text-xs font-bold text-muted uppercase">
                      Giờ mở cửa
                    </div>
                    <div className="mt-0.5 font-semibold text-ink">
                      {place.hours}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0"
                    style={{ color: "var(--acc)" }}
                  />
                  <div>
                    <div className="text-xs font-bold text-muted uppercase">
                      Liên hệ
                    </div>
                    <div className="mt-0.5 font-semibold text-ink">
                      {place.phone}
                    </div>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-black/5 bg-white">
                <iframe
                  title={`Bản đồ ${place.name}`}
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${
                    place.lng - 0.015
                  }%2C${place.lat - 0.015}%2C${place.lng + 0.015}%2C${
                    place.lat + 0.015
                  }&layer=mapnik&marker=${place.lat}%2C${place.lng}`}
                  className="h-56 w-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
          </section>

          {/* Đánh giá */}
          <div id="danh-gia" className="scroll-mt-24 pt-9">
            <ReviewSection
              slug={place.slug}
              initialReviews={reviews}
              initialRating={place.rating}
              initialCount={place.reviewCount}
            />
          </div>
        </div>

        {/* Sticky Right Sidebar (1:1 topthaibinh.vn) */}
        <aside className="sticky top-24 grid gap-4">
          <div className="rounded-xl border border-black/5 bg-white p-6 shadow-[0_12px_34px_rgba(60,40,20,.06)]">
            <div className="flex flex-wrap items-baseline gap-1.5">
              <b className="text-2xl font-extrabold tracking-tight text-ink">
                {place.priceRange}
              </b>
              <small className="text-sm text-muted">{theme.unit}</small>
            </div>

            <div className="mt-4 space-y-2.5 border-y border-black/5 py-4 text-sm text-muted">
              <div className="flex items-center justify-between gap-2">
                <span>Giờ mở cửa</span>
                <b className="text-ink">{place.hours}</b>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>Khu vực</span>
                <b className="text-ink">{place.district}</b>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>Hotline</span>
                <b className="text-ink">{place.phone}</b>
              </div>
            </div>

            {place.category === "tham-quan" ? (
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg font-bold text-white transition hover:opacity-95"
                style={{ background: "var(--acc)" }}
              >
                <span>{theme.ctaLabel}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setBookingDone(false);
                  setBookingOpen(true);
                }}
                className="mt-5 min-h-12 w-full rounded-lg font-bold text-white transition hover:opacity-95"
                style={{ background: "var(--acc)" }}
              >
                {theme.ctaLabel}
              </button>
            )}
          </div>

          <p className="text-center text-sm text-muted">
            Bạn là chủ cơ sở?{" "}
            <Link
              href={`/dang-dia-diem?nhan-trang=${place.slug}`}
              className="font-bold hover:underline"
              style={{ color: "var(--acc)" }}
            >
              Nhận trang miễn phí
            </Link>
          </p>
        </aside>
      </div>

      {/* Related Places */}
      {related && related.length > 0 && (
        <section className="wrap mt-10 border-t border-black/10 pt-10">
          <h2 className="mb-6 font-serif text-3xl font-medium text-ink">
            Gợi ý {catMeta.noun} khác tại Bình Thuận
          </h2>
          <div className="grid auto-rows-[260px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p, idx) => (
              <Link
                key={p.slug}
                href={`/${p.category}/${p.slug}`}
                className="group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-xl text-white shadow-md transition duration-500 hover:-translate-y-1"
                style={{ background: "#2E3A4A" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.coverImage}
                  alt={p.name}
                  loading="lazy"
                  className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 -z-10 bg-gradient-to-b from-black/20 via-transparent via-40% to-black/85" />
                <span className="absolute top-3 left-3 grid h-9 min-w-9 place-items-center rounded-lg bg-black/55 px-2 text-sm font-extrabold backdrop-blur-md">
                  0{idx + 1}
                </span>
                <div className="p-4">
                  <div className="text-xs font-semibold text-gold-soft">
                    ★ {p.rating.toFixed(1)} · {p.district}
                  </div>
                  <h3 className="mt-1 text-lg leading-tight font-extrabold">
                    {p.name}
                  </h3>
                  <div className="mt-1 text-xs text-white/80">{p.priceRange}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxImg(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            className="absolute top-5 right-5 grid size-11 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25"
            aria-label="Đóng ảnh"
          >
            <X className="h-6 w-6" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={lightboxImg}
            alt={place.name}
            className="max-h-[85vh] max-w-[92vw] rounded-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Quick Booking / Contact Modal */}
      {bookingOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setBookingOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-ink">
                {theme.ctaLabel} — {place.name}
              </h3>
              <button
                type="button"
                onClick={() => setBookingOpen(false)}
                className="rounded-full p-1 text-muted hover:bg-black/5"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {bookingDone ? (
              <div className="mt-5 rounded-xl bg-emerald-50 p-5 text-center text-emerald-900">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                <p className="mt-2 font-bold">Đã ghi nhận yêu cầu của bạn!</p>
                <p className="mt-1 text-xs">
                  Bạn cũng có thể gọi trực tiếp hotline{" "}
                  <b>{place.phone}</b> để xác nhận nhanh nhất.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setBookingDone(true);
                }}
                className="mt-4 space-y-3"
              >
                <input
                  type="text"
                  required
                  placeholder="Họ và tên *"
                  className="w-full rounded-xl border border-line px-4 py-2.5 text-sm focus:border-ink focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  placeholder="Số điện thoại *"
                  className="w-full rounded-xl border border-line px-4 py-2.5 text-sm focus:border-ink focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Ngày / khung giờ dự kiến"
                  className="w-full rounded-xl border border-line px-4 py-2.5 text-sm focus:border-ink focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-12 w-full rounded-xl font-bold text-white"
                  style={{ background: "var(--acc)" }}
                >
                  Xác nhận gửi yêu cầu
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
