import { useState } from "react";
import { EV_MODELS, getModel, modelLabel } from "@/lib/ev-data";
import { calcCost, formatNumber, formatTL, PETROL_CO2_KG_PER_L, readField, toInput } from "@/lib/ev-calc";
import { CalculatorLayout, InvalidNotice, type Faq } from "./calculator-layout";
import { NumberField, SelectField, type FieldSpec } from "./fields";

// Örnek varsayımlar — canlı fiyat değildir.
const DEFAULTS = {
  modelId: "custom",
  yearlyKm: "20000",
  evConsumption: "18",
  electricityPrice: "6,5",
  petrolConsumption: "7,5",
  petrolPrice: "43",
};

const SPEC = {
  yearlyKm: { min: 1000, max: 100000, step: 1000 },
  evConsumption: { min: 8, max: 40, step: 0.5 },
  electricityPrice: { min: 0, max: 50, step: 0.1 },
  petrolConsumption: { min: 2, max: 30, step: 0.1 },
  petrolPrice: { min: 1, max: 200, step: 0.5 },
} satisfies Record<string, FieldSpec>;

const FAQS: Faq[] = [
  {
    q: "Hesaplamadaki fiyatlar güncel mi?",
    a: "Hayır. Hazır gelen elektrik ve benzin fiyatları yalnızca örnektir; site canlı fiyat çekmez. Doğru sonuç için kendi elektrik tarifeni (ya da kullandığın şarj istasyonunun fiyatını) ve pompa fiyatını yaz.",
  },
  {
    q: "Evde ve istasyonda şarj etmek aynı fiyata mı gelir?",
    a: "Genellikle hayır. Ev tarifesi çoğu zaman istasyon fiyatından düşüktür, DC hızlı şarj ise en pahalısıdır. Karışık şarj ediyorsan iki fiyatın kabaca ortalamasını girebilirsin.",
  },
  {
    q: "Bakım, vergi ve sigorta hesaba katılıyor mu?",
    a: "Hayır. Bu hesaplayıcı sadece enerji giderini (elektrik ve benzin) karşılaştırır. Araç fiyatı, MTV, sigorta, bakım ve değer kaybı dahil değildir.",
  },
  {
    q: "Tüketim değerlerimi nereden bulurum?",
    a: "En iyi kaynak aracının yol bilgisayarındaki ortalama tüketimdir. Listedeki model değerleri üretici verilerine dayalı yaklaşık rakamlardır; günlük kullanımda genellikle biraz daha yüksek çıkar.",
  },
];

export function CostCalculator() {
  const [v, setV] = useState(DEFAULTS);
  const set = (key: keyof typeof DEFAULTS) => (value: string) =>
    setV((s) => ({ ...s, [key]: value, ...(key === "evConsumption" ? { modelId: "custom" } : {}) }));

  function selectModel(id: string) {
    setV((s) =>
      id === "custom"
        ? { ...s, modelId: id }
        : { ...s, modelId: id, evConsumption: toInput(getModel(id).consumption) },
    );
  }

  const input = {
    yearlyKm: readField(v.yearlyKm, SPEC.yearlyKm.min, SPEC.yearlyKm.max),
    evConsumption: readField(v.evConsumption, SPEC.evConsumption.min, SPEC.evConsumption.max),
    electricityPrice: readField(v.electricityPrice, SPEC.electricityPrice.min, SPEC.electricityPrice.max),
    petrolConsumption: readField(v.petrolConsumption, SPEC.petrolConsumption.min, SPEC.petrolConsumption.max),
    petrolPrice: readField(v.petrolPrice, SPEC.petrolPrice.min, SPEC.petrolPrice.max),
  };
  const ready = Object.values(input).every((n) => n !== null);
  const r = ready ? calcCost(input as Record<keyof typeof input, number>) : null;
  const cheaper = r ? r.savings >= 0 : true;
  const maxCost = r ? Math.max(r.evCost, r.petrolCost, 1) : 1;

  const results = r ? (
    <div className="space-y-4">
      <div className="rounded-md bg-ink p-6 text-ink-foreground sm:p-8">
        <p className="text-sm font-medium text-ink-foreground/80">
          {cheaper ? "Elektrikliyle yıllık tahmini tasarruf" : "Bu değerlerle elektrikli daha pahalı"}
        </p>
        <p className="mt-2 font-display text-4xl font-bold sm:text-6xl">
          <span className={cheaper ? "text-primary" : ""}>{formatTL(Math.abs(r.savings))}</span>
          <span className="ml-2 text-lg font-semibold text-ink-foreground/80">/ yıl</span>
        </p>
        <p className="mt-2 text-sm text-ink-foreground/80">
          {cheaper
            ? `Ayda yaklaşık ${formatTL(r.monthlySavings)} · benzinliye göre %${formatNumber(r.savingsPct)} daha az enerji gideri`
            : `Ayda yaklaşık ${formatTL(Math.abs(r.monthlySavings))} daha fazla. Elektrik fiyatını ya da tüketimi kontrol et.`}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {[
          { label: "Benzinli", total: r.petrolCost, per100: r.petrolPer100, bar: "bg-muted-foreground" },
          { label: "Elektrikli", total: r.evCost, per100: r.evPer100, bar: "bg-primary" },
        ].map((c) => (
          <div key={c.label} className="rounded-md border border-border bg-card p-5">
            <p className="text-sm font-medium text-muted-foreground">{c.label} · yıllık enerji gideri</p>
            <p className="mt-2 text-2xl font-bold sm:text-3xl">{formatTL(c.total)}</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-secondary" aria-hidden="true">
              <div
                className={`h-full rounded-full transition-[width] duration-300 ${c.bar}`}
                style={{ width: `${(c.total / maxCost) * 100}%` }}
              />
            </div>
            <p className="mt-2 text-sm text-muted-foreground">100 km başına {formatTL(c.per100)}</p>
          </div>
        ))}
      </div>

      <div className="rounded-md border border-border bg-card p-5">
        <p className="text-sm font-medium text-muted-foreground">Egzoz CO₂ farkı · yıllık</p>
        <p className="mt-2 text-2xl font-bold sm:text-3xl">
          {formatNumber(r.tailpipeCo2Kg / 1000, 1)} ton
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Yalnızca egzoz emisyonu farkıdır: benzinli aracın yılda yakacağı yaklaşık{" "}
          {formatNumber(r.petrolLitres)} L benzinden çıkan CO₂ (litre başına {toInput(PETROL_CO2_KG_PER_L)} kg).
          Elektriğin üretilmesinden kaynaklanan emisyonlar dahil değildir, bu yüzden gerçek toplam fark daha düşüktür.
        </p>
      </div>
    </div>
  ) : (
    <InvalidNotice />
  );

  return (
    <CalculatorLayout
      current="/maliyet"
      eyebrow="Maliyet hesaplayıcı"
      title="Elektrikli araç yakıt masrafını ne kadar düşürür?"
      intro="Yıllık kilometreni, elektrik ve benzin fiyatını gir; iki aracın yıllık enerji giderini yan yana gör."
      onReset={() => setV(DEFAULTS)}
      inputs={
        <>
          <SelectField
            label="Elektrikli araç modeli"
            value={v.modelId}
            onChange={selectModel}
            options={EV_MODELS.map((m) => ({ value: m.id, label: modelLabel(m) }))}
            hint="Model seçince tüketim otomatik dolar. Değerler yaklaşıktır."
          />
          <NumberField
            label="Yıllık kilometre"
            unit="km"
            value={v.yearlyKm}
            onChange={set("yearlyKm")}
            spec={SPEC.yearlyKm}
            slider
          />
          <NumberField
            label="Elektrikli araç tüketimi"
            unit="kWh/100 km"
            value={v.evConsumption}
            onChange={set("evConsumption")}
            spec={SPEC.evConsumption}
          />
          <NumberField
            label="Elektrik fiyatı"
            unit="₺/kWh"
            value={v.electricityPrice}
            onChange={set("electricityPrice")}
            spec={SPEC.electricityPrice}
            hint="Örnek değer. Evde şarj ediyorsan faturandaki birim fiyatı, istasyonda şarj ediyorsan istasyon fiyatını yaz."
          />
          <NumberField
            label="Benzinli araç tüketimi"
            unit="L/100 km"
            value={v.petrolConsumption}
            onChange={set("petrolConsumption")}
            spec={SPEC.petrolConsumption}
          />
          <NumberField
            label="Benzin fiyatı"
            unit="₺/L"
            value={v.petrolPrice}
            onChange={set("petrolPrice")}
            spec={SPEC.petrolPrice}
            hint="Örnek değer. Güncel pompa fiyatını yaz."
          />
        </>
      }
      results={results}
      summary={
        <p className="flex items-baseline justify-between gap-3 text-sm">
          <span className="text-ink-foreground/80">{cheaper ? "Yıllık tasarruf" : "Yıllık ek masraf"}</span>
          <span className="font-display text-xl font-bold">{r ? formatTL(Math.abs(r.savings)) : "—"}</span>
        </p>
      }
      assumption={
        ready
          ? `Yılda ${formatNumber(input.yearlyKm!)} km için elektrikli araç ${toInput(input.evConsumption!)} kWh/100 km ve ${toInput(input.electricityPrice!)} ₺/kWh, benzinli araç ${toInput(input.petrolConsumption!)} L/100 km ve ${toInput(input.petrolPrice!)} ₺/L ile hesaplandı. Yalnızca enerji gideri karşılaştırılır; bakım, vergi ve sigorta dahil değildir.`
          : "Tüm alanlara geçerli bir değer girdiğinde hesaplama burada açıklanır."
      }
      faqs={FAQS}
    />
  );
}
