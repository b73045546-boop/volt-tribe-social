import { createFileRoute } from "@tanstack/react-router";
import { RangeCalculator } from "@/components/ev/range-calculator";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/menzil")({
  head: () =>
    pageHead({
      path: "/menzil",
      title: "Elektrikli Araç Menzil Hesaplama — EV Hesapla",
      description:
        "Batarya kapasitesi, tüketim ve sürüş koşuluna göre elektrikli aracının tek şarjla tahmini menzilini hesapla.",
    }),
  component: RangeCalculator,
});
