import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-charcoal/5 bg-charcoal text-ivory/80">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 text-center sm:gap-6">
          <div>
            <p className="font-display text-lg font-semibold text-ivory">
              {profile.name}
            </p>
            <p className="mt-1 text-sm text-ivory/60">
              Dermatology & Venereology
            </p>
          </div>

          <p className="text-sm text-ivory/50">{profile.contact.location}</p>

          <p className="max-w-md text-xs leading-relaxed text-ivory/40">
            {profile.footer.tagline}. Clinical images are shared only upon
            professional request and in accordance with medical ethics and
            patient confidentiality.
          </p>

          <div
            className="h-px w-16 bg-gradient-to-r from-transparent via-rose-gold/40 to-transparent"
            aria-hidden="true"
          />

          <p className="text-xs text-ivory/35">
            &copy; {year} {profile.shortName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
