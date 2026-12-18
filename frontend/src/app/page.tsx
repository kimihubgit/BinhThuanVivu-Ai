import HomeInteractive from "@/components/HomeInteractive";
import { getHomeData } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getHomeData();
  return <HomeInteractive data={data} />;
}
