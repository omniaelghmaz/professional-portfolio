import { cn } from "@/lib/utils";

interface BlurredClinicalImageProps {
  className?: string;
  overlayText: string;
  variant?: "hero" | "banner";
}

export function BlurredClinicalImage({
  className,
  overlayText,
  variant = "banner",
}: BlurredClinicalImageProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-charcoal/5 shadow-card",
        className
      )}
      role="img"
      aria-label={`Placeholder clinical image. ${overlayText}`}
    >
      {/* Abstract dermatology-inspired gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-nude via-ivory-warm to-rose-gold/20" />

      {/* Soft organic shapes suggesting skin texture — intentionally abstract */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 30% 40%, rgba(196, 164, 132, 0.35) 0%, transparent 60%),
            radial-gradient(ellipse 70% 50% at 70% 60%, rgba(138, 154, 130, 0.2) 0%, transparent 55%),
            radial-gradient(ellipse 50% 40% at 50% 30%, rgba(232, 223, 211, 0.8) 0%, transparent 50%)
          `,
        }}
        aria-hidden="true"
      />

      {/* Blurred content layer — elegant intentional blur */}
      <div
        className="absolute inset-0 backdrop-blur-[2px]"
        style={{
          backgroundImage: `
            linear-gradient(135deg, rgba(250, 248, 245, 0.1) 0%, transparent 50%),
            repeating-linear-gradient(
              45deg,
              transparent,
              transparent 40px,
              rgba(196, 164, 132, 0.03) 40px,
              rgba(196, 164, 132, 0.03) 41px
            )
          `,
        }}
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-charcoal/10 to-transparent"
        aria-hidden="true"
      />

      {/* Frosted glass overlay */}
      <div className="absolute inset-0 flex items-end justify-center p-6 sm:p-8">
        <div
          className={cn(
            "w-full rounded-2xl border border-white/20 bg-white/15 px-5 py-4 text-center backdrop-blur-md",
            variant === "hero" && "sm:px-8 sm:py-5"
          )}
        >
          <p
            className={cn(
              "font-display text-sm font-medium leading-snug text-white sm:text-base",
              variant === "hero" && "sm:text-lg"
            )}
          >
            {overlayText}
          </p>
          <p className="mt-2 text-xs text-white/70 sm:text-sm">
            Privacy-conscious professional sharing
          </p>
        </div>
      </div>

      {/* Decorative corner accent */}
      <div
        className="absolute right-4 top-4 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[10px] uppercase tracking-widest text-white/80 backdrop-blur-sm"
        aria-hidden="true"
      >
        Confidential
      </div>
    </div>
  );
}
