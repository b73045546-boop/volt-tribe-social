import { useState } from "react";
import { EV_MODELS, getModel, modelLabel } from "@/lib/ev-data";
import {
  CONDITIONS,
  calcRange,
  formatNumber,
  getCondition,
  readField,
  toInput,
  type ConditionId,
} from "@/lib/ev-calc";
import { CalculatorLayout, type Faq } from "./calculator-layout";
import { InvalidNotice } from "./cost-calculator";
import { NumberField, SelectField, type FieldSpec } from "./fields";

const DEFAULTS = {
  modelId: "custom",
  battery: "60",
  consumption: "17",
  conditionId: "mixed" as ConditionId,
};

const SPEC = {
  battery: { min: 10, max: 150, step: 1 },
  consumption: { min: 8, max: 40, step: 0.5 },
} satisfies Record<string, FieldSpec>;

const FAQS: Faq[] = [
  {
    q: "Neden üreticinin açıkladığı (WLTP) menzile ulaşamıyorum?",
    a: "WLTP, ılımlı koşullarda yapılan standart bir testtir. Otoyol hızı, soğuk hava, klima ve ısıtma, yük ve lastik basıncı tüketimi artırır, menzili düşürür.",
  },
  {
    q: "Kışın menzil ne kadar düşer?",
    a: "Soğukta batarya verimi düşer ve kabin ısıtması enerji harcar. Hesaplayıcı −5°C için yaklaşık %32 düşüş varsayar; ısı pompalı araçlarda kayıp daha az olabilir.",
  },
  {
    q: "Batarya kapasitesi olarak hangi değeri girmeliyim?",
    a: "Mümkünse kullanılabilir (net) kapasiteyi gir. Brüt kapasite birkaç kWh daha yüksektir ve menzili olduğundan fazla gösterir. Listedeki model değerleri yaklaşıktır.",
  },
  {
    q: "Hesaplanan menzil bataryanın tamamını mı kullanıyor?",
    a: "Evet, %100'den %0'a kadar. Günlük kullanımda %10–20 pay bırakmak iyi bir alışkanlıktır; bu durumda gerçekte kullanacağın menzil biraz daha kısadır.",
  },
];

export function RangeCalculator() {
  const [v, setV] = useState(DEFAULTS);
  const setManual = (key: "battery" | "consumption") => (value: string) =>
    setV((s) => ({ ...s, [key]: value, modelId: "custom" }));

  function selectModel(id: string) {
    setV((s) => {
      if (id === "custom") return { ...s, modelId: id };
      const m = getModel(id);
      return { ...s, modelId: id, battery: toInput(m.battery), consumption: toInput(m.consumption) };
    });
  }

  const battery = readField(v.battery, SPEC.battery.min, SPEC.battery.max);
  const consumption = readField(v.consumption, SPEC.consumption.min, SPEC.consumption.max);
  const condition = getCondition(v.conditionId);
  const ready = battery !== null && consumption !== null;
  const r = ready ? calcRange(battery, consumption, condition.factor) : null;
  const lossPct = Math.round((1 - condition.factor) * 100);

  const results = r ? (
    <div className="space-y-4">
      <div className="rounded-md bg-ink p-6 text-ink-foreground sm:p-8">
        <p className="text-sm font-medium text-ink-foreground/80">Tahmini menzil · {condition.label}</p>
        <p className="mt-2 font-display text-5xl font-bold text-primary sm:text-6xl">
          {formatNumber(r.adjustedRange)}
          <span className="ml-2 text-lg font-semibold text-ink-foreground/80">km</span>
        </p>
        <p className="mt-2 text-sm text-ink-foreground/80">
          Tam dolu bataryadan boşalana kadar. İdeal koşulda {formatNumber(r.baseRange)} km.
        </p>
      </div>

      <div className="rounded-md border border-border bg-card p-5">
        <h3 className="text-sm font-semibold">Koşullara göre menzil</h3>
        <ul className="mt-3 divide-y divide-border">
          {CONDITIONS.map((c) => {
            const km = r.baseRange * c.factor;
            const selected = c.id === condition.id;
            return (
              <li key={c.id} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                <span className={selected ? "font-semibold" : "text-muted-foreground"}>
                  {c.label}
                  {selected && <span className="sr-only"> (seçili)</span>}
                </span>
                <span className={`shrink-0 tabular-nums ${selected ? "font-bold" : ""}`}>
                  {formatNumber(km)} km
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  ) : (
    <InvalidNotice />
  );

  return (
    <CalculatorLayout
      current="/menzil"
      eyebrow="Menzil hesaplayıcı"
      title="Tek şarjla gerçekte kaç kilometre gidersin?"
      intro="Batarya kapasitesini ve ortalama tüketimi gir, sürüş koşulunu seç; tahmini menzili anında gör."
      onReset={() => setV(DEFAULTS)}
      inputs={
        <>
          <SelectField
            label="Araç modeli"
            value={v.modelId}
            onChange={selectModel}
            options={EV_MODELS.map((m) => ({ value: m.id, label: modelLabel(m) }))}
            hint="Model seçince batarya ve tüketim otomatik dolar. Değerler yaklaşıktır."
          />
          <NumberField
            label="Kullanılabilir batarya"
            unit="kWh"
            value={v.battery}
            onChange={setManual("battery")}
            spec={SPEC.battery}
            slider
          />
          <NumberField
            label="Ortalama tüketim (ılık hava)"
            unit="kWh/100 km"
            value={v.consumption}
            onChange={setManual("consumption")}
            spec={SPEC.consumption}
            slider
            hint="Ilık havada, karışık olmayan sakin sürüşteki tüketim. Koşul etkisi aşağıda ayrıca eklenir."
          />
          <SelectField
            label="Sürüş koşulu"
            value={v.conditionId}
            onChange={(id) => setV((s) => ({ ...s, conditionId: id }))}
            options={CONDITIONS.map((c) => ({
              value: c.id,
              label: c.factor === 1 ? c.label : `${c.label} · −%${Math.round((1 - c.factor) * 100)}`,
            }))}
          />
        </>
      }
      results={results}
      summary={
        <p className="flex items-baseline justify-between gap-3 text-sm">
          <span className="text-ink-foreground/80">Tahmini menzil</span>
          <span className="font-display text-xl font-bold">{r ? `${formatNumber(r.adjustedRange)} km` : "—"}</span>
        </p>
      }
      assumption={
        ready
          ? `Menzil = ${toInput(battery)} kWh ÷ ${toInput(consumption)} kWh/100 km = ${formatNumber(r!.baseRange)} km.${
              lossPct > 0 ? ` "${condition.label}" için bu değer yaklaşık %${lossPct} azaltıldı.` : ""
            } Koşul etkileri ortalama tahminlerdir; araç, lastik ve sürüş tarzına göre değişir.`
          : "Tüm alanlara geçerli bir değer girdiğinde hesaplama burada açıklanır."
      }
      faqs={FAQS}
    />
  );
}
