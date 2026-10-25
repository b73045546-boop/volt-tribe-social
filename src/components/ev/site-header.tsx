import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/ev/logo.png";

const navItems = [
  { label: "Maliyet", href: "#hesaplayici" },
  { label: "Menzil & Şarj", href: "#menzil-sarj" },
  { label: "Yazılar", href: "#blog" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#" aria-label="EV Hesapla ana sayfa">
          <img src={logo} alt="EV Hesapla" className="h-8 w-auto" />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-10 items-center justify-center md:hidden"
          aria-label="Menüyü aç/kapat"
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col border-t border-border px-4 py-2 md:hidden">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="py-3 text-base font-medium"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
