import Home from "@/app/_screens/Home";
import { getPageMetadata } from "@/app/_screens/metadata";

export const metadata = getPageMetadata("en", "/");

export default function Page() {
  return <Home locale="en" />;
}
