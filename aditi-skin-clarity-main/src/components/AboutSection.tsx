const AboutSection = () => (
  <section id="about" className="bg-card py-20">
    <div className="container max-w-3xl">
      <h2 className="text-3xl font-heading font-semibold text-foreground">About the Clinic</h2>
      <div className="mt-2 w-12 h-0.5 bg-accent" />
      <div className="mt-8 space-y-4 text-muted-foreground leading-relaxed">
        <p>
          Dr. Aditi's Skin & Hair Clinic is a women-owned dermatology practice in Ludhiana, 
          offering medically guided treatments for a range of skin and hair concerns. 
          The clinic focuses on clinical dermatology rather than cosmetic trends — 
          every treatment plan is grounded in evidence and tailored to the individual.
        </p>
        <p>
          The clinic maintains an inclusive, LGBTQ+-friendly environment where every 
          patient is treated with respect and confidentiality.
        </p>
      </div>
    </div>
  </section>
);

export default AboutSection;
