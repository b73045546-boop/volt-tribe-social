import { useState } from "react";
import { EV_MODELS, getModel, modelLabel } from "@/lib/ev-data";
import {
  CHARGERS,
  DC_CURVE_FACTOR,
  DC_TAPER_SLOWDOWN,
  calcCharge,
  formatDuration,
  formatNumber,
  getCharger,
  readField,
  toInput,
  type ChargerId,
} from "@/lib/ev-calc";
import { CalculatorLayout, InvalidNotice, type Faq } from "./calculator-layout";
import { NumberField, SelectField, type FieldSpec } from "./fields";

const DEFAULTS = {
  modelId: "custom",
  battery: "60",
  consumption: "17",
  acLimit: "11",
  dcPeak: "150",
  chargerId: "ac11" as ChargerId,
  fromSoc: "20",
  toSoc: "80",
};

const SPEC = {
  battery: { min: 10, max: 150, step: 1 },
  consumption: { min: 8, max: 40, step: 0.5 },
  acLimit: { min: 1, max: 22, step: 0.1 },
  dcPeak: { min: 20, max: 400, step: 1 },
  soc: { min: 0, max: 100, step: 5 },
} satisfies Record<string, FieldSpec>;

const FAQS: Faq[] = [
  {
    q: "Neden genelde %80'e kadar şarj ediliyor?",
    a: "DC hızlı şarjda %80'den sonra batarya korunması için hız belirgin düşer. Yolculukta %10–80 arası şarj etmek genellikle en kısa toplam süreyi verir.",
  },
  {
    q: "İstasyon 150 kW ama araç daha yavaş şarj oluyor, neden?",
    a: "Şarj hızını istasyonun ve aracın kabul edebildiği gücün düşük olanı belirler. Batarya sıcaklığı ve doluluk oranı da hızı etkiler; araçlar tepe gücü sadece kısa süre tutar.",
  },
  {
    q: "AC şarj limiti nedir?",
    a: "Aracın içindeki şarj cihazının alabildiği en yüksek AC güçtür; çoğu araçta 11 kW'tır. 22 kW istasyona bağlansan da böyle bir araç 11 kW ile şarj olur.",
  },
  {
    q: "Evde normal prizden şarj etmek uygun mu?",
    a: "Ara sıra kullanılabilir ama çok yavaştır. Düzenli ev şarjı için yetkili bir elektrikçinin kurduğu duvar tipi şarj ünitesi daha hızlı ve güvenlidir.",
  },
];

export function ChargeCalculator() {
  const [v, setV] = useState(DEFAULTS);
  const set = (key: keyof typeof DEFAULTS, manual = false) => (value: string) =>
    setV((s) => ({ ...s, [key]: value, ...(manual ? { modelId: "custom" } : {}) }));

  function selectModel(id: string) {
    setV((s) => {
      if (id === "custom") return { ...s, modelId: id };
      const m = getModel(id);
      return {
        ...s,
        modelId: id,
        battery: toInput(m.battery),
        consumption: toInput(m.consumption),
        acLimit: toInput(m.acPower),
        dcPeak: toInput(m.dcPeak),
      };
    });
  }

  const charger = getCharger(v.chargerId);
  const battery = readField(v.battery, SPEC.battery.min, SPEC.battery.max);
  const consumption = readField(v.consumption, SPEC.consumption.min, SPEC.consumption.max);
  const acLimit = readField(v.acLimit, SPEC.acLimit.min, SPEC.acLimit.max);
  const dcPeak = readField(v.dcPeak, SPEC.dcPeak.min, SPEC.dcPeak.max);
  const fromSoc = readField(v.fromSoc, SPEC.soc.min, SPEC.soc.max);
  const toSoc = readField(v.toSoc, SPEC.soc.min, SPEC.soc.max);

  const allValid = [battery, consumption, acLimit, dcPeak, fromSoc, toSoc].every((n) => n !== null);
  const orderOk = allValid && toSoc! > fromSoc!;
  const r = orderOk
    ? calcCharge({
        battery: battery!,
        consumption: consumption!,
        fromSoc: fromSoc!,
        toSoc: toSoc!,
        chargerPower: charger.power,
        chargerType: charger.type,
        efficiency: charger.efficiency,
        vehicleAcLimit: acLimit!,
        vehicleDcPeak: dcPeak!,
      })
    : null;

  const results = r ? (
    <div className="space-y-4">
      <div className="rounded-md bg-ink p-6 text-ink-foreground sm:p-8">
        <p className="text-sm font-medium text-ink-foreground/80">
          %{toInput(fromSoc!)} → %{toInput(toSoc!)} şarj süresi · {charger.label} ({toInput(charger.power)} kW)
        </p>
        <p className="mt-2 font-display text-5xl font-bold text-primary sm:text-6xl">{formatDuration(r.hours)}</p>
        <p className="mt-2 text-sm text-ink-foreground/80">
          Ortalama yaklaşık {formatNumber(r.averagePower, 1)} kW ile bataryaya enerji aktarılır.
        </p>
        <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-ink-foreground/15" aria-hidden="true">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ marginLeft: `${fromSoc}%`, width: `${toSoc! - fromSoc!}%` }}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-md border border-border bg-card p-5">
          <p className="text-sm font-medium text-muted-foreground">Bataryaya eklenen enerji</p>
          <p className="mt-2 text-2xl font-bold sm:text-3xl">{formatNumber(r.energyAdded, 1)} kWh</p>
        </div>
        <div className="rounded-md border border-border bg-card p-5">
          <p className="text-sm font-medium text-muted-foreground">Eklenen menzil (ılık hava)</p>
          <p className="mt-2 text-2xl font-bold sm:text-3xl">+{formatNumber(r.addedRange)} km</p>
        </div>
      </div>

      {r.limitedByVehicle && (
        <p className="rounded-md bg-secondary p-4 text-sm leading-relaxed text-secondary-foreground">
          Bu araç {charger.type} şarjda en fazla {toInput(r.peakPower)} kW kabul ettiği için istasyonun{" "}
          {toInput(charger.power)} kW gücünün tamamı kullanılamaz.
        </p>
      )}
    </div>
  ) : allValid ? (
    <div className="rounded-md border border-destructive bg-card p-6">
      <p className="font-semibold">Hedef doluluk, başlangıçtan yüksek olmalı.</p>
      <p className="mt-1 text-sm text-muted-foreground">Örneğin %20'den %80'e.</p>
    </div>
  ) : (
    <InvalidNotice />
  );

  const lossPct = Math.round((1 - charger.efficiency) * 100);
  const assumption = !r
    ? "Tüm alanlara geçerli bir değer girdiğinde hesaplama burada açıklanır."
    : charger.type === "AC"
      ? `${formatNumber(r.energyAdded, 1)} kWh enerji, istasyon ile aracın AC limitinden düşük olanla (${toInput(r.peakPower)} kW) aktarılır; yaklaşık %${lossPct} şarj kaybı eklendi. Pratikte süre birkaç dakika farklı olabilir.`
      : `${formatNumber(r.energyAdded, 1)} kWh enerji DC ile aktarılır. Ortalama güç, istasyon gücünden (%${lossPct} kayıpla) ya da aracın tepe gücünün yaklaşık %${Math.round(DC_CURVE_FACTOR * 100)}'inden düşük olana göre alındı; çünkü araçlar tepe gücü kısa süre tutar${
          r.tapered ? `. %80'den sonra hızın yaklaşık ${DC_TAPER_SLOWDOWN} kat düştüğü varsayıldı` : ""
        }. Batarya sıcaklığı ve istasyon yoğunluğu süreyi değiştirebilir.`;

  return (
    <CalculatorLayout
      current="/sarj-suresi"
      eyebrow="Şarj süresi hesaplayıcı"
      title="Elektrikli aracın ne kadar sürede şarj olur?"
      intro="Aracını ve şarj yöntemini seç, başlangıç ve hedef doluluğu gir; tahmini şarj süresini anında gör."
      onReset={() => setV(DEFAULTS)}
      inputs={
        <>
          <SelectField
            label="Araç modeli"
            value={v.modelId}
            onChange={selectModel}
            options={EV_MODELS.map((m) => ({ value: m.id, label: modelLabel(m) }))}
            hint="Model seçince batarya, tüketim ve şarj limitleri otomatik dolar. Değerler yaklaşıktır."
          />
          <SelectField
            label="Şarj yöntemi"
            value={v.chargerId}
            onChange={(id) => setV((s) => ({ ...s, chargerId: id }))}
            options={CHARGERS.map((c) => ({
              value: c.id,
              label: `${c.label} · ${toInput(c.power)} kW ${c.type}`,
            }))}
          />
          <div className="grid grid-cols-2 gap-4">
            <NumberField label="Başlangıç" unit="%" value={v.fromSoc} onChange={set("fromSoc")} spec={SPEC.soc} slider />
            <NumberField label="Hedef" unit="%" value={v.toSoc} onChange={set("toSoc")} spec={SPEC.soc} slider />
          </div>
          <NumberField
            label="Kullanılabilir batarya"
            unit="kWh"
            value={v.battery}
            onChange={set("battery", true)}
            spec={SPEC.battery}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField
              label="Aracın AC limiti"
              unit="kW"
              value={v.acLimit}
              onChange={set("acLimit", true)}
              spec={SPEC.acLimit}
            />
            <NumberField
              label="Aracın DC tepe gücü"
              unit="kW"
              value={v.dcPeak}
              onChange={set("dcPeak", true)}
              spec={SPEC.dcPeak}
            />
          </div>
          <NumberField
            label="Ortalama tüketim"
            unit="kWh/100 km"
            value={v.consumption}
            onChange={set("consumption", true)}
            spec={SPEC.consumption}
            hint="Sadece eklenen menzili hesaplamak için kullanılır."
          />
        </>
      }
      results={results}
      summary={
        <p className="flex items-baseline justify-between gap-3 text-sm">
          <span className="text-ink-foreground/80">Şarj süresi</span>
          <span className="font-display text-xl font-bold">{r ? formatDuration(r.hours) : "—"}</span>
        </p>
      }
      assumption={assumption}
      faqs={FAQS}
    />
  );
}
