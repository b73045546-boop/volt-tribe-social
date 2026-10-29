// Sitedeki üç hesaplayıcı. Menü, ana sayfa ve alt bilgi bu listeyi kullanır.
export const TOOLS = [
  {
    to: "/maliyet",
    label: "Maliyet",
    title: "Elektrik mi, benzin mi?",
    description: "Yıllık yakıt giderini benzinli bir araçla karşılaştır.",
  },
  {
    to: "/menzil",
    label: "Menzil",
    title: "Tek şarjla kaç km?",
    description: "Batarya ve tüketime göre tahmini menzili gör.",
  },
  {
    to: "/sarj-suresi",
    label: "Şarj süresi",
    title: "Ne kadar sürede dolar?",
    description: "Evde ya da istasyonda şarj süresini hesapla.",
  },
] as const;

export const SITE_URL = "https://volt-tribe-social.lovable.app";
