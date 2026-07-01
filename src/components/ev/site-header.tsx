import { useState } from "react";
import { Zap, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Ana Sayfa", href: "#" },
  { label: "Araç Karşılaştır", href: "#karsilastir" },
  { label: "Maliyet Hesaplayıcı", href: "#hesaplayici" },
  { label: "Menzil & Şarj", href: "#menzil-sarj" },
  { label: "Şarj Noktaları", href: "#sarj" },
  { label: "Blog", href: "#blog" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[oklch(0.21_0.05_257)] text-white backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary">
            <Zap className="size-5 text-primary-foreground" fill="currentColor" />
          </span>
          <span className="text-lg font-semibold tracking-tight">
            EV<span className="text-[oklch(0.7_0.17_162)]">Hesapla</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button className="bg-[oklch(0.7_0.17_162)] text-[oklch(0.21_0.05_257)] hover:bg-[oklch(0.66_0.17_162)]">
            Hemen Hesapla
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-10 items-center justify-center rounded-md text-white lg:hidden"
          aria-label="Menüyü aç/kapat"
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 px-4 pb-4 lg:hidden">
          <nav className="flex flex-col gap-1 pt-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <Button className="mt-2 bg-[oklch(0.7_0.17_162)] text-[oklch(0.21_0.05_257)] hover:bg-[oklch(0.66_0.17_162)]">
              Hemen Hesapla
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
