import { useEffect, useState, useSyncExternalStore } from "react";
import { Download, Phone } from "lucide-react";
import { useCookieConsent } from "@/context/cookie-consent";
import { getUi, subscribeUi } from "@/lib/plangeri/ui";

/**
 * Mobile bar of the two complaint articles: call + jump to the model. Shown
 * after the hero leaves the screen; hidden while the cookie dialog is open,
 * while the reader is typing and when the closing call to action is on screen.
 */
export default function PlangeriMobileBar() {
  const { hasConsented } = useCookieConsent();
  const { formActive } = useSyncExternalStore(subscribeUi, getUi, getUi);
  const [pastHero, setPastHero] = useState(false);
  const [atFinalCta, setAtFinalCta] = useState(false);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("plangeri-hero");
    const finalCta = document.querySelector('[data-plangeri-section="ajutor"]');
    if (!hero || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) setPastHero(!entry.isIntersecting && entry.boundingClientRect.bottom < 0);
        else setAtFinalCta(entry.isIntersecting);
      }
    });
    observer.observe(hero);
    if (finalCta) observer.observe(finalCta);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const isField = (target: EventTarget | null) => target instanceof HTMLElement && target.matches("input, textarea, select");
    const onIn = (event: FocusEvent) => isField(event.target) && setTyping(true);
    const onOut = () => setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  if (!hasConsented || !pastHero || atFinalCta || formActive || typing) return null;

  return (
    <nav aria-label="Acțiuni rapide" className="fixed inset-x-0 bottom-0 z-[60] flex border-t border-border bg-background pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_10px_rgba(0,0,0,0.15)] md:hidden">
      <a href="tel:+40745506443" className="flex min-h-14 basis-1/2 items-center justify-center gap-2 bg-accent px-3 text-sm font-semibold text-accent-foreground">
        <Phone className="h-5 w-5" aria-hidden="true" />
        Sună avocatul
      </a>
      <a href="#model" className="flex min-h-14 basis-1/2 items-center justify-center gap-2 bg-[#faf0e6] px-3 text-sm font-semibold text-foreground transition-colors hover:bg-[#f3e4d0]">
        <Download className="h-5 w-5" aria-hidden="true" />
        Descarcă model
      </a>
    </nav>
  );
}
