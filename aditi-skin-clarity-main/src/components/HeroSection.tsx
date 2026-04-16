import heroImage from "@/assets/hero-bg.jpg";

const HeroSection = () => (
  <section className="container py-20 md:py-28">
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h1 className="text-4xl md:text-5xl font-heading font-600 tracking-tight text-foreground leading-tight">
          Dr. Aditi's<br />
          <span className="text-primary">Skin & Hair Clinic</span>
        </h1>
        <p className="mt-4 text-lg font-medium text-muted-foreground">
          MD Skin & Hair Specialist · Acne, Pigmentation & Hair Treatments
        </p>
        <p className="mt-6 text-muted-foreground leading-relaxed max-w-lg">
          Trusted dermatology clinic in Ludhiana focused on evidence-based skin and hair care.
        </p>
        <div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
          <span className="inline-block w-8 h-px bg-primary" />
          Ludhiana, Punjab
        </div>
      </div>
      <div className="hidden md:block">
        <img
          src={heroImage}
          alt="Botanical illustration representing clinical skincare"
          width={800}
          height={960}
          className="rounded-lg w-full max-w-md ml-auto object-cover"
        />
      </div>
    </div>
  </section>
);

export default HeroSection;
