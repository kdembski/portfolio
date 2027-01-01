import DesignSystem from "@/app/_screens/projects/design-system/DesignSystem";
import { getProjectMetadata } from "@/app/_screens/metadata";

export const metadata = getProjectMetadata("en", "design-system");

export default function Page() {
  return <DesignSystem locale="en" />;
}
