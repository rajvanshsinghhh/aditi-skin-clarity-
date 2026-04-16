const concerns = [
  "Receding hairline",
  "Widening partition",
  "Patchy thinning",
  "Sudden or excessive hair fall",
];

const benefits = [
  "Stimulates weakened or dormant hair follicles",
  "Improves scalp circulation and nutrient delivery",
  "Helps reduce active hair fall over multiple sessions",
  "May improve hair thickness and density, particularly in early stages",
];

const MesotherapySection = () => (
  <section id="mesotherapy" className="bg-card py-20">
    <div className="container max-w-3xl">
      <h2 className="text-3xl font-heading font-semibold text-foreground">Hair Mesotherapy</h2>
      <div className="mt-2 w-12 h-0.5 bg-accent" />
      <p className="mt-8 text-muted-foreground leading-relaxed">
        Hair mesotherapy involves microinjections of vitamins, minerals, and amino acids 
        directly into the scalp. It is used as a supportive treatment alongside medical 
        therapy for hair loss — not a standalone cure.
      </p>

      <div className="mt-10 grid sm:grid-cols-2 gap-10">
        <div>
          <h3 className="font-heading text-lg font-semibold text-foreground">How it helps</h3>
          <ul className="mt-4 space-y-3">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                {b}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-heading text-lg font-semibold text-foreground">Common concerns addressed</h3>
          <ul className="mt-4 space-y-3">
            {concerns.map((c) => (
              <li key={c} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default MesotherapySection;
