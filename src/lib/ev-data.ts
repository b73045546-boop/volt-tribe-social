// Türkiye pazarında yaygın elektrikli araç modelleri.
// Değerler üreticilerin açıkladığı WLTP / teknik veri ortalamalarına dayanır.

export type EvModel = {
  id: string;
  brand: string;
  name: string;
  battery: number;
  consumption: number;
  acPower: number;
  dcPeak: number;
  wltpRange: number;
};

export const EV_MODELS: EvModel[] = [
  { id: "custom", brand: "", name: "Özel / Manuel giriş", battery: 60, consumption: 17, acPower: 11, dcPeak: 150, wltpRange: 353 },
  { id: "togg-t10x-std", brand: "Togg", name: "T10X Standart Menzil", battery: 52.4, consumption: 16.5, acPower: 11, dcPeak: 130, wltpRange: 314 },
  { id: "togg-t10x-long", brand: "Togg", name: "T10X Uzun Menzil", battery: 88.5, consumption: 17.2, acPower: 11, dcPeak: 180, wltpRange: 523 },
  { id: "togg-t10f", brand: "Togg", name: "T10F Uzun Menzil", battery: 88.5, consumption: 15.6, acPower: 11, dcPeak: 180, wltpRange: 600 },
  { id: "tesla-m3-rwd", brand: "Tesla", name: "Model 3 RWD", battery: 57.5, consumption: 13.2, acPower: 11, dcPeak: 170, wltpRange: 513 },
  { id: "tesla-m3-lr", brand: "Tesla", name: "Model 3 Long Range", battery: 75, consumption: 14.0, acPower: 11, dcPeak: 250, wltpRange: 629 },
  { id: "tesla-my-rwd", brand: "Tesla", name: "Model Y RWD", battery: 60, consumption: 15.0, acPower: 11, dcPeak: 170, wltpRange: 455 },
  { id: "tesla-my-lr", brand: "Tesla", name: "Model Y Long Range", battery: 75, consumption: 15.7, acPower: 11, dcPeak: 250, wltpRange: 600 },
  { id: "byd-atto3", brand: "BYD", name: "Atto 3", battery: 60.5, consumption: 16.0, acPower: 11, dcPeak: 88, wltpRange: 420 },
  { id: "byd-seal", brand: "BYD", name: "Seal Design", battery: 82.5, consumption: 16.6, acPower: 11, dcPeak: 150, wltpRange: 570 },
  { id: "byd-dolphin", brand: "BYD", name: "Dolphin", battery: 60.4, consumption: 15.9, acPower: 11, dcPeak: 88, wltpRange: 427 },
  { id: "hyundai-ioniq5", brand: "Hyundai", name: "Ioniq 5 (77 kWh)", battery: 77.4, consumption: 16.7, acPower: 11, dcPeak: 233, wltpRange: 507 },
  { id: "hyundai-kona", brand: "Hyundai", name: "Kona Electric (65 kWh)", battery: 65.4, consumption: 14.8, acPower: 11, dcPeak: 102, wltpRange: 514 },
  { id: "kia-ev6", brand: "Kia", name: "EV6 (77 kWh)", battery: 77.4, consumption: 16.5, acPower: 11, dcPeak: 233, wltpRange: 528 },
  { id: "vw-id4", brand: "Volkswagen", name: "ID.4 Pro", battery: 77, consumption: 16.3, acPower: 11, dcPeak: 135, wltpRange: 550 },
  { id: "vw-id3", brand: "Volkswagen", name: "ID.3 Pro", battery: 58, consumption: 15.0, acPower: 11, dcPeak: 120, wltpRange: 426 },
  { id: "renault-megane", brand: "Renault", name: "Megane E-Tech (60 kWh)", battery: 60, consumption: 16.1, acPower: 22, dcPeak: 130, wltpRange: 450 },
  { id: "mercedes-eqa", brand: "Mercedes", name: "EQA 250", battery: 66.5, consumption: 17.4, acPower: 11, dcPeak: 100, wltpRange: 426 },
  { id: "bmw-i4", brand: "BMW", name: "i4 eDrive40", battery: 80.7, consumption: 16.1, acPower: 11, dcPeak: 205, wltpRange: 590 },
  { id: "mg-mg4", brand: "MG", name: "MG4 Luxury (64 kWh)", battery: 61.7, consumption: 16.6, acPower: 11, dcPeak: 135, wltpRange: 435 },
  { id: "fiat-500e", brand: "Fiat", name: "500e (42 kWh)", battery: 37.3, consumption: 14.4, acPower: 11, dcPeak: 85, wltpRange: 320 },
];

export function getModel(id: string): EvModel {
  return EV_MODELS.find((m) => m.id === id) ?? EV_MODELS[0];
}

export function modelLabel(m: EvModel): string {
  return m.brand ? `${m.brand} ${m.name}` : m.name;
}
