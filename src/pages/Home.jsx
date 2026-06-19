import { Link } from "react-router-dom";
import { SectionLabel, PrimaryButton, GhostButton, CallButton } from "../components/ui";
import { ShieldIcon, CutleryIcon, LocationIcon, PeopleIcon, PhoneIcon } from "../components/Icons";

const whyUs = [
  {
    icon: ShieldIcon,
    title: "Safety First",
    body: "24/7 CCTV surveillance, female security guard, strict entry protocols and access control.",
  },
  {
    icon: CutleryIcon,
    title: "Home-Cooked Meals",
    body: "Healthy, hygienic South Indian food served fresh every day.",
  },
  {
    icon: LocationIcon,
    title: "Well-Connected",
    body: "Just 1.44 km from Madurai Junction Railway Station; close to major bus stands.",
  },
  {
    icon: PeopleIcon,
    title: "Women Only",
    body: "Exclusively for ladies — students, working professionals and long-term residents.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #A0522D 0, #A0522D 1px, transparent 1px, transparent 28px)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 md:px-10 py-14 sm:py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <SectionLabel>KK Nagar, Madurai</SectionLabel>
            <h1 className="font-serif font-bold text-3xl sm:text-4xl md:text-6xl text-ink mt-4 leading-[1.08]">
              Safe. Comfortable. <span className="text-terracotta">Yours.</span>
            </h1>
            <p className="text-ink/75 mt-5 sm:mt-6 text-base sm:text-lg max-w-md leading-relaxed">
              A secure haven for working women and students in the heart of Madurai — where good
              food, clean rooms, and genuine care come together.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-7 sm:mt-8">
              <PrimaryButton to="/rooms">View Rooms</PrimaryButton>
              <GhostButton href="tel:+919994251021">
                <PhoneIcon /> Call Us Now
              </GhostButton>
            </div>
          </div>
          <div aria-hidden="true" />
        </div>
      </section>

      {/* Why AG Hostel */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 py-12 sm:py-16 md:py-24">
        <h2 className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl text-ink text-center">
          Why AG Hostel
        </h2>
        <p className="text-muted text-center mt-3">
          The small things that make a hostel feel like home.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 mt-10 sm:mt-14">
          {whyUs.map(({ icon: Icon, title, body }) => (
            <div key={title} className="text-center md:text-left">
              <Icon className="text-terracotta mx-auto md:mx-0" />
              <h3 className="font-serif text-lg text-ink mt-4">{title}</h3>
              <p className="text-sm text-muted mt-2 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trusted home */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 py-12 sm:py-16 md:py-24 grid md:grid-cols-2 gap-10 sm:gap-12 items-center">
        <div>
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-ink leading-tight">
            A trusted home in Madurai
          </h2>
          <p className="text-ink/75 mt-5 leading-relaxed">
            AG Ladies Hostel has been a trusted home for working women and students in Madurai for
            years. Whether you're new to the city for a job or pursuing your studies, you'll find
            community and comfort here.
          </p>
          <Link to="/about" className="inline-block text-terracotta font-semibold mt-5">
            Read more about us →
          </Link>
        </div>
        <div className="bg-cream-dark rounded-2xl border border-ink/10 p-8 sm:p-10 text-center">
          <p className="font-serif font-bold text-terracotta text-6xl sm:text-7xl">
            4.4<span className="text-3xl text-terracotta/70">/5</span>
          </p>
          <p className="text-sm text-muted mt-3">across 100+ resident reviews</p>
        </div>
      </section>

      {/* CTA banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 pb-14 sm:pb-20 md:pb-28">
        <div className="bg-cream-dark border border-ink/10 rounded-3xl px-5 sm:px-8 py-10 sm:py-14 text-center">
          <h2 className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl text-ink">
            Looking for a room this month?
          </h2>
          <p className="text-muted mt-3">Call us to check availability and arrange a visit.</p>
          <CallButton className="mt-7" />
        </div>
      </section>
    </>
  );
}
