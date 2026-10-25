import { Zap } from "lucide-react";

const columns = [
  {
    title: "Araçlar",
    links: ["Maliyet Hesaplayıcı", "Araç Karşılaştır", "Şarj Haritası", "Menzil Hesabı"],
  },
  {
    title: "Kaynaklar",
    links: ["Blog", "Sıkça Sorulanlar", "EV Rehberi", "Teşvikler"],
  },
  {
    title: "Kurumsal",
    links: ["Hakkımızda", "İletişim", "Gizlilik", "Kullanım Koşulları"],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary">
                <Zap className="size-5 text-primary-foreground" fill="currentColor" />
              </span>
              <span className="text-lg font-semibold">
                EV<span className="text-primary">Hesapla</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-foreground/60">
              Türkiye'nin bağımsız elektrikli araç bilgi ve maliyet platformu. Daha akıllı,
              daha temiz ulaşım için.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-ink-foreground">{col.title}</h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-ink-foreground/60 transition-colors hover:text-ink-foreground">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-ink-foreground/10 pt-6 text-sm text-ink-foreground/50">
          © {new Date().getFullYear()} EV Hesapla. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
}
