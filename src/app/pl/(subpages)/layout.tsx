import SubpagesLayout from "@/app/_screens/SubpagesLayout";

export default function Layout({ children }: LayoutProps<"/pl">) {
  return <SubpagesLayout locale="pl">{children}</SubpagesLayout>;
}
