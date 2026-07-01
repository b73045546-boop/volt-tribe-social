import { ArrowRight, TrendingUp } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import heroAsset from "@/assets/ev/ev-hero.png.asset.json";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[oklch(0.21_0.05_257)] text-white">
      <img
        src={heroAsset.url}
        alt="Gece vakti mavi neon ışıklarla aydınlanan modern bir elektrikli SUV"
        className="absolute inset-0 h-full w-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.21_0.05_257)] via-[oklch(0.21_0.05_257)]/85 to-[oklch(0.21_0.05_257)]/30" />

      <div className="relative mx-auto flex min-h-[640px] max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[oklch(0.7_0.17_162)]/40 bg-[oklch(0.7_0.17_162)]/10 px-4 py-1.5 text-sm font-medium text-[oklch(0.78_0.17_162)]">
            <TrendingUp className="size-4" />
            Türkiye'nin elektrikli araç maliyet rehberi
          </span>

          <h1 className="mt-6 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Elektrikliye Geç, <span className="text-[oklch(0.7_0.17_162)]">Tasarruf Et</span>
          </h1>

          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-white/70">
            Yıllık kaç TL tasarruf edeceğini hemen öğren. Aracını seç, kilometreni gir,
            benzin ve elektrik maliyetlerini saniyeler içinde karşılaştır.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#hesaplayici"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 px-6 text-base bg-[oklch(0.7_0.17_162)] text-[oklch(0.21_0.05_257)] hover:bg-[oklch(0.66_0.17_162)]"
              )}
            >
              Yıllık Tasarrufunu Öğren
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#karsilastir"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "h-12 px-6 text-base border-white/30 bg-white/5 text-white hover:bg-white/10 hover:text-white"
              )}
            >
              Araçları Karşılaştır
            </a>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
            {[
              { value: "₺38.500", label: "Ortalama yıllık tasarruf" },
              { value: "12.400+", label: "Şarj noktası" },
              { value: "85+", label: "Karşılaştırılan model" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="text-2xl font-bold text-white">{stat.value}</dt>
                <dd className="mt-1 text-sm text-white/60">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
