import PriceMonitor from "@/app/_screens/projects/price-monitor/PriceMonitor";
import { getProjectMetadata } from "@/app/_screens/metadata";

export const metadata = getProjectMetadata("pl", "price-monitor");

export default function Page() {
  return <PriceMonitor locale="pl" />;
}
