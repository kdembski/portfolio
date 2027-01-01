import RootDocument from "@/app/_screens/RootDocument";
import { getRootMetadata } from "@/app/_screens/metadata";

export const metadata = getRootMetadata("en");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
