import { SectionLabel, CallButton } from "../components/ui";
import { AddressIcon, LandmarkIcon, WalkIcon, PhoneIcon } from "../components/Icons";

const details = [
  {
    icon: AddressIcon,
    label: "Address",
    value: "Plot No. 653, KK Nagar, W Main Road, Madurai, Tamil Nadu 625020",
  },
  {
    icon: LandmarkIcon,
    label: "Landmark",
    value: "Opposite E3 Police Station",
  },
  {
    icon: WalkIcon,
    label: "Getting here",
    value: "1.44 km from Madurai Junction Railway Station",
  },
];

export default function Contact() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 py-12 sm:py-16 md:py-24">
      <SectionLabel>Contact & Location</SectionLabel>
      <h1 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-ink mt-4">
        Come visit, or give us a call.
      </h1>
      <p className="text-muted mt-4 max-w-xl text-base sm:text-[inherit]">
        We'd love to show you around. Walk-ins welcome during the day.
      </p>

      <div className="grid md:grid-cols-2 gap-8 sm:gap-14 mt-10 sm:mt-14 items-start">
        <div className="rounded-2xl overflow-hidden border border-ink/10 w-full md:order-2">
          <iframe
            title="AG Ladies and Working Women's Hostel location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.9957389579104!2d78.14447129999999!3d9.9343118!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c58c54947c2d%3A0x711bf41ba2cc5b88!2sAG%20Ladies%20and%20Working%20Women%27s%20Hostel!5e0!3m2!1sen!2sin!4v1740000000000!5m2!1sen!2sin"
            width="100%"
            height="280"
            className="min-h-[280px] sm:min-h-[360px] md:min-h-[400px] md:h-[400px]"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="space-y-6 sm:space-y-7 md:order-1">
          {details.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex gap-4">
              <Icon className="text-terracotta shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-wide uppercase text-muted">
                  {label}
                </p>
                <p className="text-ink/85 mt-1 leading-relaxed text-[15px] sm:text-base">{value}</p>
              </div>
            </div>
          ))}

          <div className="flex gap-4">
            <PhoneIcon className="text-terracotta shrink-0 mt-1" />
            <div>
              <p className="text-xs font-semibold tracking-wide uppercase text-muted">Phone</p>
              <a
                href="tel:+919994251021"
                className="text-terracotta font-semibold mt-1 block text-lg touch-manipulation"
              >
                +91 99942 51021
              </a>
            </div>
          </div>

          <CallButton className="hidden sm:inline-flex" />
        </div>
      </div>
    </section>
  );
}
