import { Button } from "@/components/ui/button";
import { HERO_CTA_CLASS } from "@/lib/cta";
import GoogleReviewStars from "./GoogleReviewStars";

interface ServiceHeroCtaProps {
  lang: "ro" | "en";
  /** @deprecated kept for backward compatibility; visible label now includes the phone number */
  ariaLabel?: string;
  /** Replaces the line under the button. */
  note?: string;
  /** When false, hides the Google reviews line. Defaults to true. */
  reviews?: boolean;
}

export function ServiceHeroCta({ lang, ariaLabel: _ariaLabel, note, reviews = true }: ServiceHeroCtaProps) {
  const label =
    lang === "en"
      ? "☎ Call now - +40 745 506 443"
      : "☎ Sună-mă acum - +40 745 506 443";
  return (
    <>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button
          asChild
          variant="premium"
          size="lg"
          className={HERO_CTA_CLASS}
          aria-label={label}
        >
          <a href="tel:+40745506443">{label}</a>
        </Button>
      </div>

      <p className="mt-3 text-base font-semibold text-foreground">
        {note ?? (lang === "en" ? "I personally handle your case" : "Mă ocup personal de dosar")}
      </p>

      {reviews && <GoogleReviewStars lang={lang} className="mt-2" />}
    </>
  );
}
