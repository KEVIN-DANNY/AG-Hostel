import { SectionLabel } from "../components/ui";
import { QuoteIcon } from "../components/Icons";

const stats = [
  { value: "4.4/5", label: "Average rating" },
  { value: "100+", label: "Resident reviews" },
];

const testimonials = [
  {
    quote:
      "Best hostel in KK Nagar. Hygienic food, any-time water supply, always the best.",
    name: "Ammu",
  },
  {
    quote:
      "Safety is the first priority here. Highly secured with 24/7 CCTV and a pleasant atmosphere.",
    name: "Karthik",
  },
  {
    quote:
      "I'd definitely recommend AG Hostel for anyone wanting a balanced mix of comfort and security in Madurai.",
    name: "via Wanderlog",
  },
];

export default function About() {
  return (
    <>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 py-12 sm:py-16 md:py-24 grid md:grid-cols-2 gap-10 sm:gap-14 items-start">
        <div>
          <SectionLabel>About Us</SectionLabel>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-ink mt-4 leading-tight">
            A trusted home for women in Madurai.
          </h1>
          <p className="text-ink/75 mt-6 leading-relaxed">
            AG Ladies Hostel has been a trusted home for working women and students in Madurai for
            years. We're rated 4.4/5 across 100+ reviews — built on our commitment to safety,
            cleanliness, and genuine warmth.
          </p>
          <p className="text-ink/75 mt-5 leading-relaxed">
            Whether you're new to Madurai for a job or pursuing your studies, you'll find
            community and comfort here. We keep things simple: a clean room, good food, a safe
            door at night, and people who actually care how your day went.
          </p>
        </div>

        <div className="bg-cream-dark border border-ink/10 rounded-2xl p-7 sm:p-10 flex flex-col gap-7 sm:gap-8">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-serif font-bold text-terracotta text-5xl">{s.value}</p>
              <p className="text-sm text-muted mt-1">{s.label}</p>
            </div>
          ))}
          <div>
            <p className="font-serif font-bold italic text-terracotta text-4xl">Women only</p>
            <p className="text-sm text-muted mt-1">
              Students, professionals & long-term residents
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 pb-14 sm:pb-20 md:pb-28">
        <h2 className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl text-ink">What residents say</h2>

        <div className="grid md:grid-cols-3 gap-5 sm:gap-7 mt-8 sm:mt-12">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white border border-ink/10 rounded-2xl p-6 sm:p-8">
              <QuoteIcon className="text-terracotta" />
              <p className="text-ink/85 mt-4 leading-relaxed">{t.quote}</p>
              <p className="text-sm text-muted mt-5">— {t.name}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
