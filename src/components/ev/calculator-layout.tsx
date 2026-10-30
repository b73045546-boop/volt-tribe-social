import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Info, RotateCcw } from "lucide-react";
import { TOOLS } from "@/lib/tools";

export type Faq = { q: string; a: string };

type Props = {
  current: (typeof TOOLS)[number]["to"];
  eyebrow: string;
  title: string;
  intro: string;
  onReset: () => void;
  inputs: ReactNode;
  results: ReactNode;
  /** Mobilde girişlerin altında yapışkan duran kısa sonuç */
  summary: ReactNode;
  assumption: ReactNode;
  faqs: Faq[];
};

export function CalculatorLayout({
  current,
  eyebrow,
  title,
  intro,
  onReset,
  inputs,
  results,
  summary,
  assumption,
  faqs,
}: Props) {
  const others = TOOLS.filter((t) => t.to !== current);

  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{eyebrow}</p>
          <h1 className="mt-3 max-w-2xl text-3xl font-bold leading-tight sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>

          <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-12 lg:items-start">
            <form
              onSubmit={(e) => e.preventDefault()}
              noValidate
              className="rounded-md border border-border bg-card p-5 sm:p-7 lg:col-span-5"
              aria-labelledby="inputs-title"
            >
              <div className="flex items-center justify-between gap-4">
                <h2 id="inputs-title" className="text-lg font-semibold">
                  Değerler
                </h2>
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  Örnek değerlere dön
                </button>
              </div>
              <p className="mt-3 flex gap-2 rounded-md bg-secondary p-3 text-sm leading-relaxed text-secondary-foreground">
                <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>
                  Hazır gelen fiyat ve tüketim değerleri <strong>örnek varsayımdır</strong>, güncel
                  piyasa verisi değildir. Kendi rakamlarınla değiştir; sonuç anında güncellenir.
                </span>
              </p>
              <div className="mt-6 space-y-6">{inputs}</div>
            </form>

            <div className="sticky bottom-0 z-10 -mx-4 border-t border-border bg-ink px-4 py-3 text-ink-foreground sm:-mx-6 sm:px-6 lg:hidden">
              {summary}
            </div>

            <div className="space-y-4 lg:sticky lg:top-24 lg:col-span-7">
              <div aria-live="polite">{results}</div>
              <div className="rounded-md border border-border bg-card p-5">
                <h2 className="text-sm font-semibold">Bu sonuç neye dayanıyor?</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{assumption}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold sm:text-3xl">Sık sorulan sorular</h2>
            <div className="mt-6 divide-y divide-border border-y border-border">
              {faqs.map((f) => (
                <details key={f.q} className="group py-1">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-mono text-lg text-muted-foreground transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-4 leading-relaxed text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <h2 className="text-lg font-semibold">Diğer hesaplayıcılar</h2>
            <ul className="mt-4 space-y-3">
              {others.map((t) => (
                <li key={t.to}>
                  <Link
                    to={t.to}
                    className="group flex items-center justify-between gap-4 rounded-md border border-border bg-card p-4 transition-colors hover:border-foreground"
                  >
                    <span className="min-w-0">
                      <span className="block font-semibold">{t.title}</span>
                      <span className="block text-sm text-muted-foreground">{t.description}</span>
                    </span>
                    <ArrowRight
                      className="size-5 shrink-0 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}

export function InvalidNotice() {
  return (
    <div className="rounded-md border border-destructive bg-card p-6">
      <p className="font-semibold">Sonucu göstermek için değerleri kontrol et.</p>
      <p className="mt-1 text-sm text-muted-foreground">Kırmızı işaretli alanlara geçerli bir sayı gir.</p>
    </div>
  );
}
