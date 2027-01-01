import About from "@/app/_screens/about/About";
import { getPageMetadata } from "@/app/_screens/metadata";

export const metadata = getPageMetadata("en", "/about");

export default function Page() {
  return <About locale="en" />;
}
