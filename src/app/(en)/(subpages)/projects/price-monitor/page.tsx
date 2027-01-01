import PriceMonitor from "@/app/_screens/projects/price-monitor/PriceMonitor";
import { getProjectMetadata } from "@/app/_screens/metadata";

export const metadata = getProjectMetadata("en", "price-monitor");

export default function Page() {
  return <PriceMonitor locale="en" />;
}
