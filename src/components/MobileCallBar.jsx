import { PhoneIcon, LocationIcon } from "./Icons";

const MAPS_URL =
  "https://www.google.com/maps/place/AG+Ladies+and+Working+Women%27s+Hostel/@9.9343118,78.1444713,17z";

export default function MobileCallBar() {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-cream/95 backdrop-blur border-t border-ink/10 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      aria-label="Quick actions"
    >
      <div className="flex gap-3 max-w-lg mx-auto">
        <a
          href="tel:+919994251021"
          className="flex-1 inline-flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-dark active:bg-terracotta-dark text-white text-sm font-semibold min-h-[48px] px-4 rounded-full transition-colors touch-manipulation"
        >
          <PhoneIcon className="shrink-0" />
          Call Now
        </a>
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 border border-terracotta text-terracotta active:bg-terracotta/10 text-sm font-semibold min-h-[48px] px-4 rounded-full transition-colors touch-manipulation"
        >
          <LocationIcon className="shrink-0" />
          Directions
        </a>
      </div>
    </div>
  );
}
