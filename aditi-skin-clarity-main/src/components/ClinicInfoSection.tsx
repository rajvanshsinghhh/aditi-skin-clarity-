const ClinicInfoSection = () => (
  <section id="info" className="container py-20">
    <h2 className="text-3xl font-heading font-semibold text-foreground">Clinic Information</h2>
    <div className="mt-2 w-12 h-0.5 bg-accent" />

    <div className="mt-10 grid md:grid-cols-2 gap-10">
      <div className="space-y-6">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">Address</h3>
          <p className="mt-2 text-muted-foreground leading-relaxed">
            533, near Bus Stand, Sita Nagar,<br />
            Ludhiana, Punjab 141001
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">Phone</h3>
          <a href="tel:07009629885" className="mt-2 block text-muted-foreground hover:text-foreground transition-colors">
            070096 29885
          </a>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">Timings</h3>
          <div className="mt-2 text-muted-foreground space-y-1">
            <p>Morning session — until 2:00 PM</p>
            <p>Evening session — reopens at 4:00 PM</p>
          </div>
        </div>
      </div>

    </div>
  </section>
);

export default ClinicInfoSection;
