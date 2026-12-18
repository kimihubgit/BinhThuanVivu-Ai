import { notFound } from "next/navigation";
import { getPlaceDetail } from "@/lib/api";
import { CATEGORIES, isCategorySlug } from "@/lib/types";
import PlaceDetailClient from "@/components/PlaceDetailClient";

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

  return (
    <PlaceDetailClient
      place={detail.place}
      catMeta={CATEGORIES[category]}
      reviews={detail.reviews}
      related={detail.related}
    />
  );
}
