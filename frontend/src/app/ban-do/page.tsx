import MapExplorer from "@/components/MapExplorer";
import { getPlaces } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function MapPage() {
  const { places } = await getPlaces();
  return <MapExplorer places={places} />;
}
