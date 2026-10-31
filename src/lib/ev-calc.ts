// Saf hesaplama fonksiyonları. Arayüzden bağımsızdır, testleri ev-calc.test.ts içinde.

/** Kullanıcı girişini sayıya çevirir. "6,5", "6.5", "20.000" ve "20000" kabul edilir. */
export function parseNumber(raw: string): number | null {
  let t = raw.trim().replace(/\s/g, "");
  if (t === "") return null;
  // "20.000" / "1.250.000" gibi binlik ayraçlı yazımlar
  if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");
  t = t.replace(",", ".");
  if (!/^-?\d*\.?\d+$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/** Giriş geçerliyse sayıyı, değilse null döndürür. */
export function readField(raw: string, min: number, max: number): number | null {
  const n = parseNumber(raw);
  if (n === null || n < min || n > max) return null;
  return n;
}

/** Sayıyı giriş kutusunda gösterilecek Türkçe biçime çevirir (16.5 -> "16,5"). */
export function toInput(n: number): string {
  return n.toLocaleString("tr-TR", { maximumFractionDigits: 2, useGrouping: false });
}

export function formatTL(value: number): string {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number, digits = 0): string {
  return value.toLocaleString("tr-TR", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function formatDuration(hours: number): string {
  if (!Number.isFinite(hours) || hours <= 0) return "—";
  const totalMinutes = Math.max(1, Math.round(hours * 60));
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h === 0) return `${m} dk`;
  if (m === 0) return `${h} sa`;
  return `${h} sa ${m} dk`;
}

/* ------------------------------ Maliyet ------------------------------ */

export type CostInput = {
  yearlyKm: number;
  evConsumption: number; // kWh / 100 km
  electricityPrice: number; // ₺ / kWh
  petrolConsumption: number; // L / 100 km
  petrolPrice: number; // ₺ / L
};

/** Benzinin yanmasıyla egzozdan çıkan yaklaşık CO₂ (kg / litre). */
export const PETROL_CO2_KG_PER_L = 2.31;

export function calcCost(i: CostInput) {
  const evPer100 = i.evConsumption * i.electricityPrice;
  const petrolPer100 = i.petrolConsumption * i.petrolPrice;
  const evCost = (i.yearlyKm / 100) * evPer100;
  const petrolCost = (i.yearlyKm / 100) * petrolPer100;
  const savings = petrolCost - evCost;
  const savingsPct = petrolCost > 0 ? (savings / petrolCost) * 100 : 0;
  const petrolLitres = (i.yearlyKm / 100) * i.petrolConsumption;
  // Yalnızca egzoz farkı: elektrik üretimi emisyonları dahil değildir.
  const tailpipeCo2Kg = petrolLitres * PETROL_CO2_KG_PER_L;
  return {
    evCost,
    petrolCost,
    evPer100,
    petrolPer100,
    savings,
    savingsPct,
    monthlySavings: savings / 12,
    petrolLitres,
    tailpipeCo2Kg,
  };
}

/* ------------------------------- Menzil ------------------------------ */

// Sürüş koşuluna göre menzil çarpanı (yaklaşık gerçek dünya etkisi)
export const CONDITIONS = [
  { id: "ideal", label: "Ilık hava, sakin sürüş", factor: 1.0 },
  { id: "mixed", label: "Karışık (şehir + otoyol)", factor: 0.88 },
  { id: "highway", label: "Otoyol (120 km/sa)", factor: 0.78 },
  { id: "cold", label: "Soğuk hava (−5°C)", factor: 0.68 },
] as const;

export type ConditionId = (typeof CONDITIONS)[number]["id"];

export function getCondition(id: ConditionId) {
  return CONDITIONS.find((c) => c.id === id) ?? CONDITIONS[0];
}

export function calcRange(battery: number, consumption: number, factor: number) {
  const baseRange = consumption > 0 ? (battery / consumption) * 100 : 0;
  return { baseRange, adjustedRange: baseRange * factor };
}

/* -------------------------------- Şarj ------------------------------- */

export const CHARGERS = [
  { id: "socket", label: "Ev prizi", power: 2.3, type: "AC", efficiency: 0.85 },
  { id: "ac11", label: "AC duvar ünitesi", power: 11, type: "AC", efficiency: 0.9 },
  { id: "ac22", label: "AC istasyon", power: 22, type: "AC", efficiency: 0.9 },
  { id: "dc50", label: "DC hızlı", power: 50, type: "DC", efficiency: 0.92 },
  { id: "dc150", label: "DC ultra hızlı", power: 150, type: "DC", efficiency: 0.92 },
] as const;

export type ChargerId = (typeof CHARGERS)[number]["id"];

export function getCharger(id: ChargerId) {
  return CHARGERS.find((c) => c.id === id) ?? CHARGERS[0];
}

/** DC'de araç tepe gücünü sürekli tutamaz; ortalama güç tepe gücün bu oranıyla sınırlanır. */
export const DC_CURVE_FACTOR = 0.65;
/** DC'de %80'den sonra şarj hızı bu kat yavaşlar. */
export const DC_TAPER_SLOWDOWN = 3;
export const DC_TAPER_START = 80;

export type ChargeInput = {
  battery: number; // kWh
  consumption: number; // kWh / 100 km
  fromSoc: number; // %
  toSoc: number; // %
  chargerPower: number; // kW
  chargerType: "AC" | "DC";
  efficiency: number; // 0–1
  vehicleAcLimit: number; // kW
  vehicleDcPeak: number; // kW
};

export function calcCharge(i: ChargeInput) {
  const from = Math.min(100, Math.max(0, i.fromSoc));
  const to = Math.min(100, Math.max(0, i.toSoc));
  const energyAdded = (i.battery * Math.max(0, to - from)) / 100;

  const vehicleLimit = i.chargerType === "DC" ? i.vehicleDcPeak : i.vehicleAcLimit;
  const peakPower = Math.min(i.chargerPower, vehicleLimit);
  const limitedByVehicle = vehicleLimit < i.chargerPower;

  let averagePower: number;
  let hours: number;

  if (i.chargerType === "AC") {
    averagePower = peakPower * i.efficiency;
    hours = averagePower > 0 ? energyAdded / averagePower : 0;
  } else {
    averagePower = Math.min(i.chargerPower * i.efficiency, i.vehicleDcPeak * DC_CURVE_FACTOR);
    const below = (i.battery * Math.max(0, Math.min(to, DC_TAPER_START) - from)) / 100;
    const above = (i.battery * Math.max(0, to - Math.max(from, DC_TAPER_START))) / 100;
    hours =
      averagePower > 0
        ? below / averagePower + above / (averagePower / DC_TAPER_SLOWDOWN)
        : 0;
  }

  const addedRange = i.consumption > 0 ? (energyAdded / i.consumption) * 100 : 0;
  const tapered = i.chargerType === "DC" && to > DC_TAPER_START;

  return { energyAdded, peakPower, averagePower, hours, addedRange, limitedByVehicle, tapered };
}
