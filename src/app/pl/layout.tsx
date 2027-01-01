import RootDocument from "@/app/_screens/RootDocument";
import { getRootMetadata } from "@/app/_screens/metadata";

export const metadata = getRootMetadata("pl");

export default function RootLayout({ children }: LayoutProps<"/pl">) {
  return <RootDocument locale="pl">{children}</RootDocument>;
}
