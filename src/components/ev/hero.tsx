import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/ev/ev-hero.webp";
import { TOOLS } from "@/lib/tools";

export function Hero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 sm:py-14 md:grid-cols-12 md:py-20">
        <div className="md:col-span-7">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Benzin mi, elektrik mi?
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.05] sm:text-6xl">
            Elektrikli araç sana ucuza gelir mi?{" "}
            <span className="bg-primary px-1">Kendi rakamlarınla</span> hesapla.
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Üç basit hesaplayıcı. Kayıt gerekmez; değerleri değiştir, sonuç anında güncellenir.
          </p>

          <ul className="mt-8 divide-y divide-border border-y border-border">
            {TOOLS.map((tool, i) => (
              <li key={tool.to}>
                <Link
                  to={tool.to}
                  className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-4 transition-colors hover:bg-secondary sm:px-2"
                >
                  <span className="font-mono text-sm text-muted-foreground">0{i + 1}</span>
                  <span className="min-w-0">
                    <span className="block text-lg font-semibold">{tool.title}</span>
                    <span className="block text-sm text-muted-foreground">{tool.description}</span>
                  </span>
                  <ArrowRight
                    className="size-5 shrink-0 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden md:col-span-5 md:block">
          <img
            src={heroImage}
            alt="Gece şarj edilen elektrikli bir SUV"
            width={640}
            height={800}
            decoding="async"
            className="aspect-[4/5] w-full rounded-md object-cover"
          />
        </div>
      </div>
    </section>
  );
}
