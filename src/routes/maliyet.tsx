import { createFileRoute } from "@tanstack/react-router";
import { CostCalculator } from "@/components/ev/cost-calculator";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/maliyet")({
  head: () =>
    pageHead({
      path: "/maliyet",
      title: "Elektrikli Araç Maliyet Hesaplama: Elektrik mi Benzin mi? — EV Hesapla",
      description:
        "Yıllık kilometreni, elektrik ve benzin fiyatını gir; elektrikli ve benzinli aracın yıllık enerji giderini karşılaştır.",
    }),
  component: CostCalculator,
});
