export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-cream-dark/60 pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 py-10 sm:py-12 grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
        <div>
          <p className="font-serif font-bold text-lg text-ink">AG Ladies & Working Women's Hostel</p>
          <p className="text-sm text-muted mt-1">A Home Away From Home</p>
        </div>

        <div className="text-sm text-ink/80 leading-relaxed">
          <p>Plot No. 653, KK Nagar, W Main Road, Madurai, Tamil Nadu 625020</p>
          <p className="text-muted mt-1">(Opposite E3 Police Station)</p>
        </div>

        <div className="text-sm">
          <a
            href="tel:+919994251021"
            className="text-terracotta font-semibold text-base touch-manipulation inline-block min-h-[44px] leading-[44px]"
          >
            +91 99942 51021
          </a>
          <p className="text-muted mt-2">© 2026 AG Ladies Hostel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
