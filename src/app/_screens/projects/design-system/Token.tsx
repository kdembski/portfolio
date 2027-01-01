// Token path or package name shown as inline code.
export default function Token({ children }: { children: string }) {
  return (
    <code className="rounded-md bg-muted box-decoration-clone px-1 py-0.5 font-mono text-sm wrap-anywhere">
      {children}
    </code>
  );
}
