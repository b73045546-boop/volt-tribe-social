import { ArrowUpRight, Clock, BookOpen } from "lucide-react";
import chargingAsset from "@/assets/ev/blog-charging.png.asset.json";
import batteryAsset from "@/assets/ev/blog-battery.png.asset.json";
import winterAsset from "@/assets/ev/blog-winter.png.asset.json";
import incentiveAsset from "@/assets/ev/blog-incentive.png.asset.json";

type Post = {
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  image: string;
  featured?: boolean;
};

const posts: Post[] = [
  {
    title: "Elektrikli Araç Şarjı: AC mi DC mi? Tam Rehber",
    excerpt:
      "Evde AC şarj ile yol üstü DC hızlı şarj arasındaki farkları, maliyetleri ve batarya sağlığına etkisini detaylıca açıklıyoruz. Hangi durumda hangisini tercih etmelisiniz?",
    category: "Şarj",
    readTime: "8 dk",
    image: chargingAsset.url,
    featured: true,
  },
  {
    title: "Batarya Ömrü Nasıl Uzatılır? 7 Pratik İpucu",
    excerpt:
      "Şarj alışkanlıklarından park koşullarına kadar bataryanızı yıllarca sağlıklı tutmanın yolları.",
    category: "Batarya",
    readTime: "6 dk",
    image: batteryAsset.url,
  },
  {
    title: "Kışın Elektrikli Araç Menzili Neden Düşer?",
    excerpt:
      "Soğuk havanın menzile etkisi ve kış aylarında verimi artırmanın bilimsel yöntemleri.",
    category: "Menzil",
    readTime: "5 dk",
    image: winterAsset.url,
  },
  {
    title: "2026 Türkiye Elektrikli Araç Teşvikleri",
    excerpt:
      "ÖTV avantajları, vergi muafiyetleri ve elektrikli araç sahiplerine sağlanan güncel destekler.",
    category: "Teşvikler",
    readTime: "7 dk",
    image: incentiveAsset.url,
  },
];

const categories = ["Tümü", "Şarj", "Batarya", "Menzil", "Teşvikler"];

const facts = [
  { stat: "%60", label: "EV'ler benzinli araçlara göre ortalama yakıt maliyeti tasarrufu sağlar." },
  { stat: "8 yıl", label: "Çoğu üreticinin batarya garantisi en az 8 yıl / 160.000 km'dir." },
  { stat: "~30 dk", label: "DC hızlı şarj ile %20'den %80'e ortalama şarj süresi." },
  { stat: "2.3 kg", label: "Yakılan her litre benzin atmosfere yaklaşık 2,3 kg CO₂ salar." },
];

export function Blog() {
  const featured = posts.find((p) => p.featured)!;
  const rest = posts.filter((p) => !p.featured);

  return (
    <section id="blog" className="bg-secondary/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <BookOpen className="size-4" />
            EV Blog
          </span>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Elektrikli araç dünyasında bilmen gereken her şey
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            Şarjdan batarya bakımına, menzilden teşviklere; uzman rehberler ve güncel bilgilerle
            elektrikliye geçişini kolaylaştırıyoruz.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat, i) => (
            <button
              key={cat}
              type="button"
              className={
                i === 0
                  ? "rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                  : "rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              }
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg">
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={featured.image}
                alt={featured.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-[oklch(0.7_0.17_162)] px-3 py-1 text-xs font-semibold text-[oklch(0.21_0.05_257)]">
                Öne Çıkan
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-3 text-xs font-medium text-muted-foreground">
                <span className="rounded-full bg-secondary px-2.5 py-1 text-foreground">{featured.category}</span>
                <span className="flex items-center gap-1">
                  <Clock className="size-3.5" />
                  {featured.readTime}
                </span>
              </div>
              <h3 className="mt-4 text-balance text-2xl font-bold leading-snug text-card-foreground">
                {featured.title}
              </h3>
              <p className="mt-3 flex-1 text-pretty leading-relaxed text-muted-foreground">{featured.excerpt}</p>
              <a
                href="#blog"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
              >
                Yazıyı oku
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </article>

          <div className="flex flex-col gap-6">
            {rest.map((post) => (
              <article
                key={post.title}
                className="group flex gap-4 overflow-hidden rounded-2xl border border-border bg-card p-3 shadow-sm transition-shadow hover:shadow-lg sm:gap-5"
              >
                <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-xl sm:w-36">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col py-1 pr-2">
                  <div className="flex items-center gap-3 text-xs font-medium text-muted-foreground">
                    <span className="rounded-full bg-secondary px-2.5 py-1 text-foreground">{post.category}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="size-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="mt-2 text-balance font-semibold leading-snug text-card-foreground sm:text-lg">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {post.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-2xl border border-border bg-card p-6 sm:p-10">
          <h3 className="text-center text-lg font-semibold text-card-foreground">
            Rakamlarla elektrikli araçlar
          </h3>
          <dl className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.stat} className="text-center">
                <dt className="text-4xl font-bold text-primary">{f.stat}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
