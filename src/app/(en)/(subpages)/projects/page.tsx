import Projects from "@/app/_screens/projects/Projects";
import { getPageMetadata } from "@/app/_screens/metadata";

export const metadata = getPageMetadata("en", "/projects");

export default function Page() {
  return <Projects locale="en" />;
}
