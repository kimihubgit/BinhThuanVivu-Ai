import { notFound } from "next/navigation";
import CategoryExplorer from "@/components/CategoryExplorer";
import { getPlaces } from "@/lib/api";
import { CATEGORIES, isCategorySlug } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ subcategory?: string; district?: string }>;
}) {
  const { category } = await params;
  const sp = await searchParams;

  if (!isCategorySlug(category)) {
    notFound();
  }

  const meta = CATEGORIES[category];
  const { places } = await getPlaces({ category });

  return (
    <CategoryExplorer
      meta={meta}
      initialPlaces={places}
      initialSubcategory={sp.subcategory || "all"}
      initialDistrict={sp.district || "all"}
    />
  );
}
