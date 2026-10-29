const steps = [
  {
    title: "Aracını seç",
    description: "Listeden bir model seç ya da kendi aracının batarya ve tüketim değerlerini yaz.",
  },
  {
    title: "Kendi rakamlarını gir",
    description: "Yıllık kilometreni, elektrik tarifeni ve pompa fiyatını yaz. Hazır değerler sadece örnektir.",
  },
  {
    title: "Sonucu ve nedenini gör",
    description: "Her sonucun altında hesabın hangi varsayımlara dayandığı tek cümleyle yazar.",
  },
];

export function Features() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="max-w-md text-2xl font-bold sm:text-3xl">Nasıl çalışıyor?</h2>
        <ol className="mt-8 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="bg-background p-6 sm:p-8">
              <span className="font-mono text-sm text-muted-foreground">0{i + 1}</span>
              <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Rakamlar hakkında:</strong> EV Hesapla canlı fiyat
          verisi çekmez. Sonuçlar girdiğin değerlere dayalı tahminlerdir; gerçek tüketim araca, hava
          durumuna ve sürüş tarzına göre değişir.
        </p>
      </div>
    </section>
  );
}
