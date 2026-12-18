import RankingsClient from "@/components/RankingsClient";
import { getPlaces } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function RankingsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const sp = await searchParams;
  const { places } = await getPlaces({ sort: "rating" });
  return <RankingsClient places={places} initialQuery={sp.q || ""} />;
}
