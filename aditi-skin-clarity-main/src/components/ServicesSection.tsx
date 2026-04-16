const services = [
  {
    name: "Acne Treatment",
    description: "Medical management of active acne and prevention of scarring through topical and oral therapies.",
  },
  {
    name: "Pigmentation Treatment",
    description: "Targeted treatment for melasma, post-inflammatory hyperpigmentation, and uneven skin tone.",
  },
  {
    name: "Laser Hair Reduction",
    description: "Long-term hair reduction using medical-grade laser systems suited to Indian skin types.",
  },
  {
    name: "Hair Fall Treatment",
    description: "Diagnosis and management of hair loss including androgenetic alopecia and telogen effluvium.",
  },
  {
    name: "Hair Mesotherapy",
    description: "Microinjection therapy to nourish the scalp and stimulate weakened hair follicles.",
  },
  {
    name: "Skin Rejuvenation / Medi Facials",
    description: "Clinical-grade facials designed to improve skin texture, hydration, and mild signs of ageing.",
  },
];

const ServicesSection = () => (
  <section id="services" className="container py-20">
    <h2 className="text-3xl font-heading font-semibold text-foreground">Services</h2>
    <div className="mt-2 w-12 h-0.5 bg-accent" />
    <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((s) => (
        <div
          key={s.name}
          className="p-6 bg-card rounded-lg border border-border hover:border-primary/30 transition-colors"
        >
          <h3 className="font-heading text-lg font-semibold text-foreground">{s.name}</h3>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default ServicesSection;
