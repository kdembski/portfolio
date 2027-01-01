import SubpagesLayout from "@/app/_screens/SubpagesLayout";

export default function Layout({ children }: LayoutProps<"/">) {
  return <SubpagesLayout locale="en">{children}</SubpagesLayout>;
}
