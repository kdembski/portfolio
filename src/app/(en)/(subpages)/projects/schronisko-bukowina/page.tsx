import SchroniskoBukowina from "@/app/_screens/projects/schronisko-bukowina/SchroniskoBukowina";
import { getProjectMetadata } from "@/app/_screens/metadata";

export const metadata = getProjectMetadata("en", "schronisko-bukowina");

export default function Page() {
  return <SchroniskoBukowina locale="en" />;
}
