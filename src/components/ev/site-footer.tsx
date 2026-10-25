const links = [
  { label: "Maliyet", href: "#hesaplayici" },
  { label: "Menzil & Şarj", href: "#menzil-sarj" },
  { label: "Yazılar", href: "#blog" },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-xl font-bold">EV Hesapla</p>
          <p className="mt-2 max-w-sm text-sm text-ink-foreground/60">
            Elektrikli araca geçmeden önce rakamları görmek isteyenler için bağımsız bir hesaplama aracı.
          </p>
        </div>
        <nav className="flex gap-6 text-sm text-ink-foreground/70">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="hover:text-ink-foreground">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="mx-auto max-w-6xl border-t border-ink-foreground/10 px-4 py-4 text-xs text-ink-foreground/50 sm:px-6">
        © {new Date().getFullYear()} EV Hesapla
      </div>
    </footer>
  );
}
