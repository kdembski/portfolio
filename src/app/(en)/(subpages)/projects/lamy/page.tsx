import Lamy from "@/app/_screens/projects/lamy/Lamy";
import { getProjectMetadata } from "@/app/_screens/metadata";

export const metadata = getProjectMetadata("en", "lamy");

export default function Page() {
  return <Lamy locale="en" />;
}
