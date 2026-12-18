import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Phone,
  Clock,
  Star,
  CheckCircle2,
  ChevronLeft,
  Wallet,
  Sparkles,
} from "lucide-react";
import { getPlaceDetail } from "@/lib/api";
import { CATEGORIES, isCategorySlug } from "@/lib/types";
import PlaceCard from "@/components/PlaceCard";
import ReviewSection from "@/components/ReviewSection";

export const dynamic = "force-dynamic";

export default async function PlaceDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;

  if (!isCategorySlug(category)) {
    notFound();
  }

  let detail;
  try {
    detail = await getPlaceDetail(slug);
  } catch {
    notFound();
  }

  const { place, reviews, related } = detail;
  const catMeta = CATEGORIES[category];

  return (
    <div className="min-h-screen bg-[#f4f6f4] pb-16">
      {/* Top Hero Banner */}
      <section className="bg-[#07120d] pb-12 pt-8 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href={`/${category}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f2c77e] hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Quay lại {catMeta.label}</span>
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                {place.rank > 0 && (
                  <span className="rounded-full bg-[#f2b33d] px-3 py-1 text-xs font-extrabold text-[#07120d]">
                    Top #{place.rank} {catMeta.label}
                  </span>
                )}
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold">
                  {place.district}
                </span>
                {place.specialty && (
                  <span className="rounded-full bg-[#166534] px-3 py-1 text-xs font-semibold">
                    {place.specialty}
                  </span>
                )}
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
                {place.name}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-white/75">
                {place.tagline}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-white/85">
                <div className="flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-[#f2b33d] text-[#f2b33d]" />
                  <b>{place.rating.toFixed(1)}</b>
                  <span className="text-white/60">({place.reviewCount} đánh giá)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Wallet className="h-4 w-4 text-[#f2c77e]" />
                  <span>{place.priceRange}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#f2c77e]" />
                  <span>{place.hours}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[16/10] overflow-hidden rounded-3xl border border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={place.coverImage}
                  alt={place.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left 8 cols */}
          <div className="space-y-8 lg:col-span-8">
            {/* Giới thiệu */}
            <section className="rounded-3xl border border-[#e4e9e5] bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold text-[#0f1a14]">Giới thiệu</h2>
              <p className="mt-3 text-base leading-relaxed text-[#0f1a14]/85">
                {place.description}
              </p>

              {place.highlights && place.highlights.length > 0 && (
                <div className="mt-6 border-t border-[#e4e9e5] pt-6">
                  <h3 className="flex items-center gap-2 text-lg font-extrabold text-[#0f1a14]">
                    <Sparkles className="h-5 w-5 text-[#166534]" />
                    <span>Vì sao nên chọn</span>
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {place.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm text-[#0f1a14]/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            {/* Thực đơn & giá */}
            {place.menuItems && place.menuItems.length > 0 && (
              <section className="rounded-3xl border border-[#e4e9e5] bg-white p-6 sm:p-8">
                <h2 className="text-2xl font-extrabold text-[#0f1a14]">
                  Thực đơn &amp; giá tham khảo
                </h2>
                <div className="mt-5 divide-y divide-[#e4e9e5]">
                  {place.menuItems.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between gap-4 py-3.5"
                    >
                      <div>
                        <div className="text-sm font-bold text-[#0f1a14]">
                          {item.name}
                        </div>
                        {item.note && (
                          <span className="mt-0.5 inline-block rounded bg-[#eaf2ec] px-2 py-0.5 text-[11px] font-semibold text-[#166534]">
                            {item.note}
                          </span>
                        )}
                      </div>
                      <span className="shrink-0 text-sm font-extrabold text-[#166534]">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Tiện ích */}
            {place.amenities && place.amenities.length > 0 && (
              <section className="rounded-3xl border border-[#e4e9e5] bg-white p-6 sm:p-8">
                <h2 className="text-2xl font-extrabold text-[#0f1a14]">Tiện ích</h2>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {place.amenities.map((am) => (
                    <span
                      key={am}
                      className="rounded-full border border-[#e4e9e5] bg-[#f4f6f4] px-4 py-2 text-xs font-semibold text-[#0f1a14]"
                    >
                      {am}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Reviews */}
            <ReviewSection
              slug={place.slug}
              initialReviews={reviews}
              initialRating={place.rating}
              initialCount={place.reviewCount}
            />
          </div>

          {/* Right 4 cols Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border border-[#e4e9e5] bg-white p-6">
              <h2 className="text-lg font-extrabold text-[#0f1a14]">
                Giờ mở cửa &amp; vị trí
              </h2>
              <div className="mt-4 space-y-3.5 text-sm text-[#0f1a14]/85">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]" />
                  <span>{place.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#166534]" />
                  <span>{place.hours}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#166534]" />
                  <span>{place.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Wallet className="h-4 w-4 shrink-0 text-[#166534]" />
                  <span className="font-semibold text-[#166534]">
                    {place.priceRange}
                  </span>
                </div>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl border border-[#e4e9e5]">
                <iframe
                  title={`Bản đồ ${place.name}`}
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${
                    place.lng - 0.015
                  }%2C${place.lat - 0.015}%2C${place.lng + 0.015}%2C${
                    place.lat + 0.015
                  }&layer=mapnik&marker=${place.lat}%2C${place.lng}`}
                  className="h-52 w-full border-0"
                  loading="lazy"
                />
              </div>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex w-full items-center justify-center rounded-full bg-[#166534] py-3 text-sm font-bold text-white transition hover:bg-[#0f4f28]"
              >
                Mở chỉ đường trên Google Maps
              </a>
            </div>
          </aside>
        </div>

        {/* Related Places */}
        {related && related.length > 0 && (
          <section className="mt-14">
            <h2 className="text-2xl font-extrabold text-[#0f1a14]">
              Gợi ý {catMeta.noun} khác tại Bình Thuận
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <PlaceCard key={p.slug} place={p} showRank />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
