import Contact from "@/app/_screens/Contact";
import { getPageMetadata } from "@/app/_screens/metadata";

export const metadata = getPageMetadata("en", "/contact");

export default function Page() {
  return <Contact locale="en" />;
}
