import { Calculator, GitCompareArrows, MapPin, ArrowUpRight } from "lucide-react";

const features = [
  {
    icon: Calculator,
    title: "Gerçek Zamanlı Maliyet Hesaplayıcı",
    description:
      "Güncel benzin ve elektrik fiyatlarıyla yıllık yakıt giderini anında hesapla. Tasarrufunu net rakamlarla gör.",
  },
  {
    icon: GitCompareArrows,
    title: "Araç Karşılaştırma",
    description:
      "Menzil, şarj süresi, fiyat ve toplam sahip olma maliyeti açısından elektrikli modelleri yan yana karşılaştır.",
  },
  {
    icon: MapPin,
    title: "Türkiye Şarj Haritası",
    description:
      "81 ilde 12.400'den fazla şarj noktasını keşfet. AC/DC tipi, güç ve müsaitlik bilgisine tek dokunuşla ulaş.",
  },
];

export function Features() {
  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Neler sunuyoruz
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Elektrikliye geçişin tüm araçları tek yerde
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Doğru kararı vermen için ihtiyacın olan her şey: hesaplama, karşılaştırma ve şarj altyapısı.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative rounded-2xl border border-border bg-card p-8 transition-shadow hover:shadow-lg"
            >
              <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <feature.icon className="size-6" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-card-foreground">
                {feature.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
              <a
                href="#"
                className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary"
              >
                Daha fazla
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
