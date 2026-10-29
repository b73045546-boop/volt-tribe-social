import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import logo from "@/assets/ev/logo.png";
import { TOOLS } from "@/lib/tools";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" aria-label="EV Hesapla ana sayfa" onClick={() => setOpen(false)}>
          <img src={logo} alt="EV Hesapla" width={102} height={32} className="h-8 w-auto" />
        </Link>

        <nav aria-label="Hesaplayıcılar" className="hidden items-center gap-8 md:flex">
          {TOOLS.map((tool) => (
            <Link
              key={tool.to}
              to={tool.to}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground underline decoration-primary decoration-2 underline-offset-8", "aria-current": "page" }}
            >
              {tool.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-11 items-center justify-center md:hidden"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Hesaplayıcılar" className="flex flex-col border-t border-border px-4 py-2 md:hidden">
          {TOOLS.map((tool) => (
            <Link
              key={tool.to}
              to={tool.to}
              onClick={() => setOpen(false)}
              className="py-3 text-base font-medium"
              activeProps={{ className: "underline decoration-primary decoration-2 underline-offset-4", "aria-current": "page" }}
            >
              {tool.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
