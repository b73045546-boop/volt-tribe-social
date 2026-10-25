import { ArrowDown } from "lucide-react";
import heroAsset from "@/assets/ev/ev-hero.png.asset.json";

export function Hero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 md:py-20">
        <div className="md:col-span-7">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Benzin mi, elektrik mi?
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-[1.05] sm:text-6xl">
            Elektrikli araç gerçekten ucuza mı gelir?{" "}
            <span className="bg-primary px-1">Kendi rakamlarınla</span> hesapla.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Yılda kaç kilometre yaptığını ve aklındaki aracı seç. Benzinli bir araca göre
            yakıt farkını, evde ya da istasyonda şarj süresini birlikte görelim.
          </p>
          <a
            href="#hesaplayici"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-semibold text-ink-foreground transition-opacity hover:opacity-90"
          >
            Hesaplamaya başla
            <ArrowDown className="size-4" />
          </a>
        </div>
        <div className="md:col-span-5">
          <img
            src={heroAsset.url}
            alt="Gece şarj edilen elektrikli bir SUV"
            className="aspect-[4/5] w-full rounded-md object-cover"
          />
          <p className="mt-2 font-mono text-xs text-muted-foreground">
            Hesaplamalar güncel konut elektrik tarifesine göre yapılır.
          </p>
        </div>
      </div>
    </section>
  );
}
