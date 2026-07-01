## Amaç

Yüklediğiniz `electric-vehicle-calculator` Next.js projesini bu Lovable (TanStack Start + Tailwind v4) projesine T\u00fcrk\u00e7e i\u00e7erik, g\u00f6rseller ve tasar\u0131m tokenlar\u0131 dahil birebir ta\u015f\u0131yaca\u011f\u0131m.

## Neler ta\u015f\u0131nacak

- **Bile\u015fenler**: `SiteHeader`, `Hero`, `Features`, `CostCalculator` (elektrik maliyet hesaplay\u0131c\u0131), `RangeChargeCalculator` (menzil & \u015farj), `Blog`, `SiteFooter`
- **Veri**: `lib/ev-data.ts` (ara\u00e7 listesi + tarifeler)
- **G\u00f6rseller**: `ev-hero.png`, `blog-battery.png`, `blog-charging.png`, `blog-incentive.png`, `blog-winter.png` \u2192 boyutlar\u0131 b\u00fcy\u00fck oldu\u011fu i\u00e7in Lovable Assets CDN\u2019ine y\u00fckleyip `.asset.json` pointer olarak import edilecek
- **Favicon/ikonlar**: `public/` alt\u0131na kopyalanacak
- **Tasar\u0131m tokenlar\u0131**: Orijinal mavi/ye\u015fil oklch paleti (`--primary: oklch(0.58 0.21 256)`, `--accent: oklch(0.7 0.17 162)`, radius 0.75rem) `src/styles.css` i\u00e7ine i\u015flenecek. Geist Sans/Mono `@fontsource-variable` ile kurulacak.

## Rota mimarisi

Orijinal Next.js projesinde her \u015fey tek sayfada hash anchor ile \u00e7al\u0131\u015f\u0131yor. TanStack Start\u2019ta SEO ve payla\u015f\u0131labilirlik i\u00e7in ana b\u00f6l\u00fcmleri ayr\u0131 route yap\u0131yorum, ana sayfa yine \u00f6zet + CTA olarak kal\u0131yor:

```
src/routes/
  __root.tsx           (Header + Footer shell, meta g\u00fcncellemesi)
  index.tsx            Hero + Features + k\u0131sa CTA'lar (ana sayfa)
  hesaplayici.tsx      CostCalculator sayfas\u0131 (/hesaplayici)
  menzil-sarj.tsx      RangeChargeCalculator sayfas\u0131 (/menzil-sarj)
  blog.tsx             Blog sayfas\u0131 (/blog)
```

Her rota i\u00e7in T\u00fcrk\u00e7e `head()` meta (title, description, og:title, og:description) tan\u0131mlanacak; blog ve hero rotalar\u0131 uygun `og:image` alacak.

## Teknik notlar

- Next.js\u2019e \u00f6zg\u00fc \u015feyler ç\u0131kar\u0131lacak: `"use client"` direktifleri, `next/font`, `next/image`, `@vercel/analytics`. G\u00f6rseller `<img src={asset.url}>` olarak, fontlar `@fontsource-variable/geist` + `@fontsource-variable/geist-mono` \u00fczerinden gelecek.
- `<a href="#...">` navigasyon linkleri TanStack `<Link to="/hesaplayici">` vb. ile de\u011fi\u015ftirilecek.
- `components/ui/button.tsx` zaten projede mevcut \u2014 tekrar eklenmeyecek.
- Kod, `src/components/ev/` alt\u0131nda toplanacak; veri `src/lib/ev-data.ts`.
- Placeholder `index.tsx` i\u00e7eri\u011fi kald\u0131r\u0131lacak.

## Do\u011frulama

Build ç\u0131kt\u0131s\u0131 ye\u015fil olduktan sonra Playwright ile ana sayfa + `/hesaplayici` + `/menzil-sarj` a\u00e7\u0131l\u0131p ekran g\u00f6r\u00fcnt\u00fcs\u00fc al\u0131narak d\u00fczen do\u011fruland\u0131kten sonra teslim edece\u011fim.
