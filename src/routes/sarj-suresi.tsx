import { createFileRoute } from "@tanstack/react-router";
import { ChargeCalculator } from "@/components/ev/charge-calculator";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/sarj-suresi")({
  head: () =>
    pageHead({
      path: "/sarj-suresi",
      title: "Elektrikli Araç Şarj Süresi Hesaplama — EV Hesapla",
      description:
        "Ev prizi, AC duvar ünitesi veya DC hızlı şarjda elektrikli aracının ne kadar sürede şarj olacağını hesapla.",
    }),
  component: ChargeCalculator,
});
