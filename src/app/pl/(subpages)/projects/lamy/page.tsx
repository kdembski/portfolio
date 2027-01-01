import Lamy from "@/app/_screens/projects/lamy/Lamy";
import { getProjectMetadata } from "@/app/_screens/metadata";

export const metadata = getProjectMetadata("pl", "lamy");

export default function Page() {
  return <Lamy locale="pl" />;
}
