export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
        <p>&copy; {new Date().getFullYear()} PlanHub. Project Atlas is an internal concept.</p>
        <p>Built with Next.js, shadcn/ui &amp; Framer Motion.</p>
      </div>
    </footer>
  );
}
