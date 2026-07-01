// client component

import { useState, useMemo } from "react"
import { Calculator, Fuel, Zap, PiggyBank, Leaf, Car } from "lucide-react"
import { EV_MODELS, getModel, modelLabel } from "@/lib/ev-data"

const ELECTRIC_PRICE = 6.5 // ₺/kWh
const PETROL_PRICE = 43 // ₺/L
const PETROL_CONSUMPTION = 7.5 // L / 100km

function formatTL(value: number) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(value)
}

export function CostCalculator() {
  const [yearlyKm, setYearlyKm] = useState(20000)
  const [petrolPrice, setPetrolPrice] = useState(PETROL_PRICE)
  const [modelId, setModelId] = useState<string>("custom")
  const [evConsumption, setEvConsumption] = useState(18) // kWh / 100km

  function selectModel(id: string) {
    setModelId(id)
    if (id !== "custom") setEvConsumption(getModel(id).consumption)
  }

  const { evCost, petrolCost, savings, savingsPct, co2Saved } = useMemo(() => {
    const evCost = (yearlyKm / 100) * evConsumption * ELECTRIC_PRICE
    const petrolCost = (yearlyKm / 100) * PETROL_CONSUMPTION * petrolPrice
    const savings = petrolCost - evCost
    const savingsPct = petrolCost > 0 ? (savings / petrolCost) * 100 : 0
    const co2Saved = (yearlyKm / 100) * PETROL_CONSUMPTION * 2.31 // kg CO2
    return { evCost, petrolCost, savings, savingsPct, co2Saved }
  }, [yearlyKm, petrolPrice, evConsumption])

  return (
    <section id="hesaplayici" className="bg-secondary py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary">
            <Calculator className="size-4" />
            Maliyet Hesaplayıcı
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Yıllık ne kadar tasarruf edersin?
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Değerleri ayarla, elektrikli ve benzinli araç maliyetini anında karşılaştır.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-5">
          {/* Inputs */}
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-2">
            <h3 className="text-lg font-semibold text-card-foreground">Bilgilerini gir</h3>

            <div className="mt-6 space-y-7">
              <div>
                <label htmlFor="cost-model" className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Car className="size-4 text-muted-foreground" />
                  Araç modeli
                </label>
                <select
                  id="cost-model"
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
                  <label htmlFor="km" className="text-sm font-medium text-foreground">
                    Yıllık kilometre
                  </label>
                  <span className="text-sm font-semibold text-primary">
                    {yearlyKm.toLocaleString("tr-TR")} km
                  </span>
                </div>
                <input
                  id="km"
                  type="range"
                  min={5000}
                  max={60000}
                  step={1000}
                  value={yearlyKm}
                  onChange={(e) => setYearlyKm(Number(e.target.value))}
                  className="mt-3 w-full accent-[oklch(0.58_0.21_256)]"
                />
                <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                  <span>5.000</span>
                  <span>60.000</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between">
                  <label htmlFor="petrol" className="text-sm font-medium text-foreground">
                    Benzin fiyatı (₺/L)
                  </label>
                  <span className="text-sm font-semibold text-primary">
                    {petrolPrice.toFixed(2)} ₺
                  </span>
                </div>
                <input
                  id="petrol"
                  type="range"
                  min={30}
                  max={60}
                  step={0.5}
                  value={petrolPrice}
                  onChange={(e) => setPetrolPrice(Number(e.target.value))}
                  className="mt-3 w-full accent-[oklch(0.58_0.21_256)]"
                />
                <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                  <span>30 ₺</span>
                  <span>60 ₺</span>
                </div>
              </div>

              <div className="rounded-xl bg-secondary p-4 text-xs leading-relaxed text-muted-foreground">
                Hesaplamada elektrik 6,50 ₺/kWh, EV tüketimi {evConsumption.toLocaleString("tr-TR")} kWh/100km
                {modelId !== "custom" ? " (seçili model)" : ""} ve benzinli 7,5 L/100km kabul edilmiştir.
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="grid gap-4 lg:col-span-3">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Fuel className="size-5" />
                  <span className="text-sm font-medium">Benzinli yıllık maliyet</span>
                </div>
                <p className="mt-3 text-3xl font-bold text-foreground">
                  {formatTL(petrolCost)}
                </p>
              </div>
              <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6">
                <div className="flex items-center gap-2 text-primary">
                  <Zap className="size-5" fill="currentColor" />
                  <span className="text-sm font-medium">Elektrikli yıllık maliyet</span>
                </div>
                <p className="mt-3 text-3xl font-bold text-primary">{formatTL(evCost)}</p>
              </div>
            </div>

            <div className="rounded-2xl bg-[oklch(0.21_0.05_257)] p-6 text-white sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[oklch(0.78_0.17_162)]">
                    <PiggyBank className="size-5" />
                    <span className="text-sm font-medium">Yıllık toplam tasarrufun</span>
                  </div>
                  <p className="mt-2 text-4xl font-bold sm:text-5xl">{formatTL(savings)}</p>
                  <p className="mt-1 text-sm text-white/60">
                    Benzinliye göre %{savingsPct.toFixed(0)} daha düşük yakıt gideri
                  </p>
                </div>
                <div className="rounded-xl border border-[oklch(0.7_0.17_162)]/30 bg-[oklch(0.7_0.17_162)]/10 p-4 text-center">
                  <Leaf className="mx-auto size-6 text-[oklch(0.78_0.17_162)]" />
                  <p className="mt-2 text-2xl font-bold text-[oklch(0.78_0.17_162)]">
                    {(co2Saved / 1000).toFixed(1)} ton
                  </p>
                  <p className="text-xs text-white/60">yıllık CO₂ tasarrufu</p>
                </div>
              </div>

              <div className="mt-6 h-2.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[oklch(0.7_0.17_162)] transition-all duration-500"
                  style={{ width: `${Math.min(savingsPct, 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
