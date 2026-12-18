import Link from "next/link";
import { MapPin, Star, Clock } from "lucide-react";
import { CATEGORIES, Place } from "@/lib/types";

interface PlaceCardProps {
  place: Place;
  showRank?: boolean;
  dark?: boolean;
}

export default function PlaceCard({
  place,
  showRank = false,
  dark = false,
}: PlaceCardProps) {
  const catMeta = CATEGORIES[place.category];

  return (
    <Link
      href={`/${place.category}/${place.slug}`}
      className={`group flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
        dark
          ? "border-white/10 bg-white/[0.04] hover:border-[#f2c77e]/40 hover:bg-white/[0.07]"
          : "border-[#e4e9e5] bg-white hover:border-[#166534]/35 hover:shadow-lg hover:shadow-[#0f1a14]/5"
      }`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0f1a14]/10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={place.coverImage}
          alt={place.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

        <div className="absolute top-3 left-3 flex items-center gap-2">
          {showRank && place.rank > 0 && (
            <span className="rounded-full bg-[#f2b33d] px-2.5 py-1 text-xs font-extrabold text-[#07120d] shadow">
              #{place.rank}
            </span>
          )}
          <span className="rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            {place.district}
          </span>
        </div>

        <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-[#0f1a14] shadow-sm">
          <Star className="h-3.5 w-3.5 fill-[#f2b33d] text-[#f2b33d]" />
          <span>{place.rating.toFixed(1)}</span>
          <span className="font-normal text-[#5f6d64]">({place.reviewCount})</span>
        </div>

        <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between text-xs text-white/90">
          <span className="rounded-md bg-[#166534]/90 px-2 py-0.5 text-[11px] font-semibold">
            {place.specialty || catMeta?.label || place.category}
          </span>
          <span className="font-semibold text-[#f2c77e]">{place.priceRange}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3
          className={`line-clamp-1 text-lg font-bold tracking-tight transition-colors ${
            dark
              ? "text-white group-hover:text-[#f2c77e]"
              : "text-[#0f1a14] group-hover:text-[#166534]"
          }`}
        >
          {place.name}
        </h3>
        <p
          className={`mt-1.5 line-clamp-2 text-sm leading-relaxed ${
            dark ? "text-white/70" : "text-[#5f6d64]"
          }`}
        >
          {place.tagline}
        </p>

        <div
          className={`mt-auto flex flex-col gap-1.5 border-t pt-3.5 text-xs ${
            dark
              ? "mt-4 border-white/10 text-white/65"
              : "mt-4 border-[#e4e9e5] text-[#5f6d64]"
          }`}
        >
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#166534]" />
            <span className="line-clamp-1">{place.address}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 shrink-0 text-[#f2b33d]" />
            <span className="line-clamp-1">{place.hours}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
