const steps = [
  {
    title: "Aracını seç",
    description: "Listeden düşündüğün elektrikli modeli seç; batarya ve tüketim değerleri otomatik gelir.",
  },
  {
    title: "Kendi kullanımını gir",
    description: "Yıllık kilometreni ve şu an ödediğin benzin fiyatını yaz. Ortalama değil, senin rakamın.",
  },
  {
    title: "Farkı gör",
    description: "Yıllık yakıt farkını, ne kadar menzil alacağını ve şarjın ne kadar süreceğini tek bakışta gör.",
  },
];

export function Features() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="max-w-md text-2xl font-bold sm:text-3xl">Nasıl çalışıyor?</h2>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="bg-background p-6 sm:p-8">
              <span className="font-mono text-sm text-muted-foreground">0{i + 1}</span>
              <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
