import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/ev/hero";
import { Features } from "@/components/ev/features";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      path: "/",
      title: "EV Hesapla — Elektrikli Araç Maliyet, Menzil ve Şarj Süresi Hesaplayıcı",
      description:
        "Elektrikli araç sana ucuza gelir mi? Yakıt maliyetini, tahmini menzili ve şarj süresini kendi rakamlarınla hesapla.",
    }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Features />
    </>
  );
}
