import { Link } from "@tanstack/react-router";
import { TOOLS } from "@/lib/tools";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-xl font-bold">EV Hesapla</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-foreground/80">
            Elektrikli araca geçmeden önce rakamları görmek isteyenler için bağımsız, basit hesaplayıcılar.
          </p>
        </div>
        <nav aria-label="Alt menü" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-foreground/80">
          {TOOLS.map((t) => (
            <Link key={t.to} to={t.to} className="py-1 hover:text-ink-foreground hover:underline">
              {t.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mx-auto max-w-6xl border-t border-ink-foreground/15 px-4 py-4 text-xs leading-relaxed text-ink-foreground/70 sm:px-6">
        © {new Date().getFullYear()} EV Hesapla · Sonuçlar tahminidir. Hazır gelen fiyatlar örnek
        değerdir, güncel piyasa fiyatı değildir.
      </div>
    </footer>
  );
}
