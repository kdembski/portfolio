import About from "@/app/_screens/about/About";
import { getPageMetadata } from "@/app/_screens/metadata";

export const metadata = getPageMetadata("pl", "/about");

export default function Page() {
  return <About locale="pl" />;
}
