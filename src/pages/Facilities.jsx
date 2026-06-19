import { SectionLabel } from "../components/ui";
import {
  DropletIcon,
  FlameIcon,
  WifiIcon,
  SparkleIcon,
  PlugIcon,
  CameraIcon,
  PersonIcon,
  CalendarIcon,
  BookIcon,
} from "../components/Icons";

const facilities = [
  { icon: DropletIcon, title: "24/7 RO Drinking Water", body: "Always fresh, always available." },
  { icon: FlameIcon, title: "Hot Water Facility", body: "Hot showers for early mornings and late nights." },
  { icon: WifiIcon, title: "High-Speed Wi-Fi", body: "Reliable internet for work and study." },
  { icon: SparkleIcon, title: "Housekeeping", body: "Common areas cleaned regularly." },
  { icon: PlugIcon, title: "Backup Power Supply", body: "3-phase EB with backup so life doesn't pause." },
  { icon: CameraIcon, title: "CCTV Surveillance", body: "Round-the-clock monitoring across the premises." },
  { icon: PersonIcon, title: "Visitor Policy", body: "Visitors welcomed with prior permission only." },
  { icon: CalendarIcon, title: "Flexible Stays", body: "Short and long-term stays are equally welcome." },
  { icon: BookIcon, title: "Peaceful Study Environment", body: "Quiet hours and a calm atmosphere to focus." },
];

export default function Facilities() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 py-12 sm:py-16 md:py-24 text-center">
      <SectionLabel>Facilities</SectionLabel>
      <h1 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-ink mt-4 max-w-xl mx-auto leading-tight">
        Everything you need, taken care of.
      </h1>
      <p className="text-muted mt-4 max-w-xl mx-auto">
        Daily comforts and quiet safeguards — so you can focus on your work, your studies, or just
        resting.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 sm:gap-x-10 gap-y-10 sm:gap-y-12 mt-12 sm:mt-16">
        {facilities.map(({ icon: Icon, title, body }) => (
          <div key={title} className="flex flex-col items-center">
            <Icon className="text-terracotta" />
            <h3 className="font-serif text-lg text-ink mt-4">{title}</h3>
            <p className="text-sm text-muted mt-2 leading-relaxed max-w-xs">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
