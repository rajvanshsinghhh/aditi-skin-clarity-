const reviews = [
  {
    name: "Priya M.",
    text: "Very hygienic clinic and professional staff. Dr. Aditi explained the treatment clearly and I felt comfortable throughout.",
    rating: 5,
  },
  {
    name: "Rahul K.",
    text: "Good experience with hair fall treatment. Seeing improvement after 3 sessions. The clinic doesn't oversell — they're honest about expectations.",
    rating: 5,
  },
  {
    name: "Simran D.",
    text: "Went for pigmentation treatment. Results are gradual but consistent. The wait time can be a bit long on some days.",
    rating: 4,
  },
  {
    name: "Anjali S.",
    text: "One of the few clinics that actually listens. Dr. Aditi is thorough and doesn't rush through consultations.",
    rating: 5,
  },
];

const Stars = ({ count }: { count: number }) => (
  <div className="flex gap-0.5 text-accent">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 ${i < count ? "fill-accent" : "fill-border"}`}
        viewBox="0 0 20 20"
      >
        <path d="M10 15.27L16.18 19l-1.64-7.03L20 7.24l-7.19-.61L10 0 7.19 6.63 0 7.24l5.46 4.73L3.82 19z" />
      </svg>
    ))}
  </div>
);

const ReviewsSection = () => (
  <section id="reviews" className="bg-card py-20">
    <div className="container">
      <div className="flex items-baseline gap-4 flex-wrap">
        <h2 className="text-3xl font-heading font-semibold text-foreground">Patient Reviews</h2>
        <span className="text-muted-foreground text-sm">
          4.8 · 742 reviews on Google
        </span>
      </div>
      <div className="mt-2 w-12 h-0.5 bg-accent" />

      <div className="mt-10 grid sm:grid-cols-2 gap-6">
        {reviews.map((r) => (
          <div key={r.name} className="p-6 rounded-lg border border-border">
            <Stars count={r.rating} />
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">"{r.text}"</p>
            <p className="mt-3 text-sm font-medium text-foreground">{r.name}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ReviewsSection;
