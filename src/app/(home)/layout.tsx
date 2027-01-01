export default function HomeLayout({ children }: LayoutProps<"/">) {
  return <main className="mx-auto w-full max-w-3xl flex-1 px-3 sm:px-6 py-16">{children}</main>;
}
