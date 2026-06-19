import { SectionLabel, Card } from "../components/ui";
import { CheckIcon, PhoneIcon } from "../components/Icons";

const features = [
  "Furnished room",
  "Three home-cooked meals daily",
  "RO drinking water 24/7",
  "Hot water facility",
  "Wi-Fi & housekeeping",
  "Power backup",
];

function RoomCard({ title, description, price }) {
  return (
    <Card className="p-6 sm:p-8 flex flex-col">
      <h3 className="font-serif text-2xl text-ink">{title}</h3>
      <p className="text-sm text-muted mt-2 leading-relaxed">{description}</p>

      <div className="mt-6">
        <span className="font-serif font-bold text-terracotta text-5xl">{price}</span>
        <span className="text-sm text-muted ml-2">/ month onwards</span>
      </div>

      <ul className="mt-7 space-y-3 flex-1">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-3 text-sm text-ink/80">
            <CheckIcon className="text-terracotta shrink-0" />
            {f}
          </li>
        ))}
      </ul>

      <a
        href="tel:+919994251021"
        className="mt-8 w-full inline-flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-dark active:bg-terracotta-dark text-white text-sm font-semibold px-6 py-3.5 min-h-[48px] rounded-full transition-colors touch-manipulation"
      >
        <PhoneIcon /> Call to Book
      </a>
    </Card>
  );
}

export default function Rooms() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 py-12 sm:py-16 md:py-24">
      <SectionLabel>Rooms & Pricing</SectionLabel>
      <h1 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-ink mt-4">
        Simple, fair pricing.
      </h1>
      <p className="text-muted mt-4 max-w-xl">
        All rooms come furnished. Pricing includes meals and basic amenities — no hidden fees.
      </p>

      <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mt-10 sm:mt-14">
        <RoomCard
          title="Shared Room"
          description="A comfortable shared space with fellow residents — ideal for students and short stays."
          price="₹5,500"
        />
        <RoomCard
          title="Private Room"
          description="Your own private room with all the same care, food and facilities — quiet and personal."
          price="₹6,500"
        />
      </div>

      <p className="text-sm text-muted text-center mt-12">
        Short-term and long-term stays welcome. Visit us or call to discuss your needs.
      </p>
    </section>
  );
}
