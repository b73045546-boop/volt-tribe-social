// client component

import { useState, useMemo } from "react"
import { Gauge, BatteryCharging, Thermometer, Zap, Clock, Route, Plug, Car } from "lucide-react"
import { EV_MODELS, getModel, modelLabel } from "@/lib/ev-data"

// Sürüş koşuluna göre menzil verim çarpanı (gerçek dünya etkisi)
const CONDITIONS = [
  { id: "ideal", label: "İdeal (20°C, şehir içi)", factor: 1.0 },
  { id: "mixed", label: "Karışık (otoyol + şehir)", factor: 0.88 },
  { id: "highway", label: "Otoyol (120 km/s)", factor: 0.78 },
  { id: "cold", label: "Soğuk hava (-5°C)", factor: 0.68 },
] as const

// Şarj seçenekleri: güç (kW) ve verim
const CHARGERS = [
  { id: "home", label: "Ev prizi", power: 2.3, eff: 0.85, type: "AC" },
  { id: "ac11", label: "AC duvar ünitesi", power: 11, eff: 0.9, type: "AC" },
  { id: "ac22", label: "AC hızlı (22 kW)", power: 22, eff: 0.9, type: "AC" },
  { id: "dc50", label: "DC hızlı (50 kW)", power: 50, eff: 0.92, type: "DC" },
  { id: "dc150", label: "DC ultra (150 kW)", power: 150, eff: 0.92, type: "DC" },
] as const

function formatDuration(hours: number) {
  if (!isFinite(hours) || hours <= 0) return "—"
  const totalMinutes = Math.round(hours * 60)
  const h = Math.floor(totalMinutes / 60)
  const m = totalMinutes % 60
  if (h === 0) return `${m} dk`
  if (m === 0) return `${h} sa`
  return `${h} sa ${m} dk`
}

export function RangeChargeCalculator() {
  const [modelId, setModelId] = useState<string>("custom")
  const [battery, setBattery] = useState(60) // kWh
  const [consumption, setConsumption] = useState(17) // kWh / 100km
  const [acLimit, setAcLimit] = useState(11) // aracın AC limiti (kW)
  const [dcPeak, setDcPeak] = useState(150) // aracın DC tepe gücü (kW)
  const [conditionId, setConditionId] = useState<(typeof CONDITIONS)[number]["id"]>("mixed")
  const [chargerId, setChargerId] = useState<(typeof CHARGERS)[number]["id"]>("ac11")
  const [fromSoc, setFromSoc] = useState(20) // %
  const [toSoc, setToSoc] = useState(80) // %

  function selectModel(id: string) {
    setModelId(id)
    if (id === "custom") return
    const m = getModel(id)
    setBattery(m.battery)
    setConsumption(m.consumption)
    setAcLimit(m.acPower)
    setDcPeak(m.dcPeak)
  }

  // Kullanıcı manuel değer değiştirdiğinde model seçimini "özel"e çevir
  function setBatteryManual(v: number) {
    setBattery(v)
    setModelId("custom")
  }
  function setConsumptionManual(v: number) {
    setConsumption(v)
    setModelId("custom")
  }

  const condition = CONDITIONS.find((c) => c.id === conditionId)!
  const charger = CHARGERS.find((c) => c.id === chargerId)!

  const { fullRange, realRange, chargeHours, energyAdded, addedRange, deliveredPower, limited } =
    useMemo(() => {
      // Menzil: WLTP benzeri tam menzil ve koşula göre gerçek menzil
      const fullRange = consumption > 0 ? (battery / consumption) * 100 : 0
      const realRange = fullRange * condition.factor

      // Şarj: hedef ve mevcut yüzde farkı kadar enerji
      const socDelta = Math.max(0, toSoc - fromSoc) / 100
      const energyAdded = battery * socDelta // kWh, bataryaya giren enerji

      // Aracın kabul edebileceği maksimum güç ile istasyon gücünün küçüğü esastır.
      const vehicleLimit = charger.type === "DC" ? dcPeak : acLimit
      const deliveredPower = Math.min(charger.power, vehicleLimit)
      const limited = vehicleLimit < charger.power
      // Şebekeden çekilen güç verim ile düşer -> bataryaya net giren güç = güç * verim
      const effectivePower = deliveredPower * charger.eff
      let chargeHours = effectivePower > 0 ? energyAdded / effectivePower : 0

      // DC hızlı şarjda %80 üzeri belirgin yavaşlar (taper) -> 80 üstü için ek süre
      if (charger.type === "DC" && toSoc > 80) {
        const aboveDelta = (toSoc - Math.max(fromSoc, 80)) / 100
        const aboveEnergy = battery * aboveDelta
        const taperExtra = (aboveEnergy / effectivePower) * 1.2 // ek süre
        chargeHours += taperExtra
      }

      // Eklenen menzil
      const addedRange = consumption > 0 ? (energyAdded / consumption) * 100 * condition.factor : 0

      return { fullRange, realRange, chargeHours, energyAdded, addedRange, deliveredPower, limited }
    }, [battery, consumption, condition, charger, fromSoc, toSoc, acLimit, dcPeak])

  return (
    <section id="menzil-sarj" className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary">
            <Gauge className="size-4" />
            Menzil & Şarj Hesaplayıcı
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Ne kadar gidersin, ne kadar sürede dolar?
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Batarya ve tüketim değerlerini gir; gerçek menzili ve şarj süresini anında gör.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-5">
          {/* Girişler */}
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-2">
            <h3 className="text-lg font-semibold text-card-foreground">Araç & şarj bilgileri</h3>

            <div className="mt-6 space-y-7">
              <div>
                <label htmlFor="model" className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Car className="size-4 text-muted-foreground" />
                  Araç modeli
                </label>
                <select
                  id="model"
                  value={modelId}
                  onChange={(e) => selectModel(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-ring/30"
                >
                  {EV_MODELS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {modelLabel(m)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-baseline justify-between">
                  <label htmlFor="battery" className="text-sm font-medium text-foreground">
                    Batarya kapasitesi
                  </label>
                  <span className="text-sm font-semibold text-primary">{battery} kWh</span>
                </div>
                <input
                  id="battery"
                  type="range"
                  min={20}
                  max={120}
                  step={1}
                  value={battery}
                  onChange={(e) => setBatteryManual(Number(e.target.value))}
                  className="mt-3 w-full accent-[oklch(0.58_0.21_256)]"
                />
                <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                  <span>20 kWh</span>
                  <span>120 kWh</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between">
                  <label htmlFor="consumption" className="text-sm font-medium text-foreground">
                    Ortalama tüketim
                  </label>
                  <span className="text-sm font-semibold text-primary">
                    {consumption} kWh/100km
                  </span>
                </div>
                <input
                  id="consumption"
                  type="range"
                  min={12}
                  max={28}
                  step={0.5}
                  value={consumption}
                  onChange={(e) => setConsumptionManual(Number(e.target.value))}
                  className="mt-3 w-full accent-[oklch(0.58_0.21_256)]"
                />
                <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                  <span>12</span>
                  <span>28</span>
                </div>
              </div>

              <div>
                <label htmlFor="condition" className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Thermometer className="size-4 text-muted-foreground" />
                  Sürüş koşulu
                </label>
                <select
                  id="condition"
                  value={conditionId}
                  onChange={(e) => setConditionId(e.target.value as typeof conditionId)}
                  className="mt-2 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-ring/30"
                >
                  {CONDITIONS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="charger" className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Plug className="size-4 text-muted-foreground" />
                  Şarj cihazı
                </label>
                <select
                  id="charger"
                  value={chargerId}
                  onChange={(e) => setChargerId(e.target.value as typeof chargerId)}
                  className="mt-2 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-ring/30"
                >
                  {CHARGERS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label} — {c.power} kW
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-baseline justify-between">
                  <label className="text-sm font-medium text-foreground">Şarj aralığı</label>
                  <span className="text-sm font-semibold text-primary">
                    %{fromSoc} → %{toSoc}
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="fromSoc" className="text-xs text-muted-foreground">
                      Başlangıç (%)
                    </label>
                    <input
                      id="fromSoc"
                      type="range"
                      min={0}
                      max={95}
                      step={5}
                      value={fromSoc}
                      onChange={(e) => setFromSoc(Math.min(Number(e.target.value), toSoc - 5))}
                      className="mt-1 w-full accent-[oklch(0.58_0.21_256)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="toSoc" className="text-xs text-muted-foreground">
                      Hedef (%)
                    </label>
                    <input
                      id="toSoc"
                      type="range"
                      min={5}
                      max={100}
                      step={5}
                      value={toSoc}
                      onChange={(e) => setToSoc(Math.max(Number(e.target.value), fromSoc + 5))}
                      className="mt-1 w-full accent-[oklch(0.58_0.21_256)]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sonuçlar */}
          <div className="grid gap-4 lg:col-span-3">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Route className="size-5" />
                  <span className="text-sm font-medium">Tam menzil (ideal)</span>
                </div>
                <p className="mt-3 text-3xl font-bold text-foreground">
                  {Math.round(fullRange)} <span className="text-lg font-semibold">km</span>
                </p>
              </div>
              <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6">
                <div className="flex items-center gap-2 text-primary">
                  <Gauge className="size-5" />
                  <span className="text-sm font-medium">Gerçek menzil</span>
                </div>
                <p className="mt-3 text-3xl font-bold text-primary">
                  {Math.round(realRange)} <span className="text-lg font-semibold">km</span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{condition.label}</p>
              </div>
            </div>

            <div className="rounded-2xl bg-[oklch(0.21_0.05_257)] p-6 text-white sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[oklch(0.78_0.17_162)]">
                    <Clock className="size-5" />
                    <span className="text-sm font-medium">
                      %{fromSoc} → %{toSoc} şarj süresi
                    </span>
                  </div>
                  <p className="mt-2 text-4xl font-bold sm:text-5xl">{formatDuration(chargeHours)}</p>
                  <p className="mt-1 text-sm text-white/60">
                    {charger.label} ({charger.power} kW) ile · gerçek güç ~{Math.round(deliveredPower)} kW
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-center">
                    <BatteryCharging className="mx-auto size-6 text-[oklch(0.78_0.17_162)]" />
                    <p className="mt-2 text-xl font-bold">{energyAdded.toFixed(1)} kWh</p>
                    <p className="text-xs text-white/60">eklenen enerji</p>
                  </div>
                  <div className="rounded-xl border border-[oklch(0.7_0.17_162)]/30 bg-[oklch(0.7_0.17_162)]/10 p-4 text-center">
                    <Zap className="mx-auto size-6 text-[oklch(0.78_0.17_162)]" fill="currentColor" />
                    <p className="mt-2 text-xl font-bold text-[oklch(0.78_0.17_162)]">
                      +{Math.round(addedRange)} km
                    </p>
                    <p className="text-xs text-white/60">eklenen menzil</p>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <div className="flex justify-between text-xs text-white/50">
                  <span>%{fromSoc}</span>
                  <span>%{toSoc}</span>
                </div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[oklch(0.7_0.17_162)] transition-all duration-500"
                    style={{
                      marginLeft: `${fromSoc}%`,
                      width: `${Math.max(0, toSoc - fromSoc)}%`,
                    }}
                  />
                </div>
                {limited && (
                  <p className="mt-3 text-xs text-white/50">
                    Not: Bu araç {charger.type} şarjda en fazla {Math.round(deliveredPower)} kW
                    kabul ettiği için istasyonun {charger.power} kW gücü tam kullanılamaz.
                  </p>
                )}
                {charger.type === "DC" && toSoc > 80 && (
                  <p className="mt-3 text-xs text-white/50">
                    Not: DC hızlı şarjda %80 sonrası batarya korunması için şarj hızı düşer; süre buna göre hesaplanmıştır.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
