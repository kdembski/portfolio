import Projects from "@/app/_screens/projects/Projects";
import { getPageMetadata } from "@/app/_screens/metadata";

export const metadata = getPageMetadata("pl", "/projects");

export default function Page() {
  return <Projects locale="pl" />;
}
