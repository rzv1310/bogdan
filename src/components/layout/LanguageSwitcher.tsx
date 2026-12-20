import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Lang = "ro" | "en";

/** Accessible names start with the visible text (RO / EN), in the page's language. */
const LABELS: Record<Lang, Record<Lang, string>> = {
  ro: { ro: "RO - Limba română", en: "EN - Limba engleză" },
  en: { ro: "RO - Romanian", en: "EN - English" },
};

const ACTIVE = "bg-[#F5E6D3] text-[#3D2B1F] font-semibold hover:bg-[#EEDCC4] hover:text-[#3D2B1F]";
const INACTIVE = "font-normal text-foreground hover:bg-muted hover:text-foreground";

export default function LanguageSwitcher({
  lang,
  onSwitch,
  className,
}: {
  lang: Lang;
  onSwitch: (target: Lang) => void;
  className?: string;
}) {
  return (
    <div className={className}>
      {(["ro", "en"] as const).map((target) => (
        <Button
          key={target}
          size="sm"
          variant="ghost"
          className={cn("transition-colors duration-150", lang === target ? ACTIVE : INACTIVE)}
          aria-label={LABELS[lang][target]}
          aria-pressed={lang === target}
          onClick={() => onSwitch(target)}
        >
          {target.toUpperCase()}
        </Button>
      ))}
    </div>
  );
}
