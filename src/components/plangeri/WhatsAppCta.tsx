import { WHATSAPP_CTA } from "@/lib/plangeri/ui";

/**
 * Contact block at the end of the online filing section of /blog/plangere-penala.
 * The owner chose rel="noopener noreferrer" here, without the nofollow the other external links carry.
 * #128C4A fails AA with white text (4.31:1); #11854A is the closest green that passes (4.69:1).
 */
export default function WhatsAppCta() {
  return (
    <div
      data-plangeri-whatsapp
      className="!mt-8 !-mb-4 flex flex-col items-center gap-4 rounded-lg border border-[#e8d9c5] bg-[#faf0e6] p-5 text-center md:flex-row md:items-center md:gap-6 md:p-7 md:text-left"
    >
      <img
        src="/lovable-uploads/avocat_bogdan_lamatic_headshot.webp"
        alt="Avocat Bogdan Lamatic"
        width={80}
        height={80}
        loading="lazy"
        decoding="async"
        className="h-16 w-16 shrink-0 rounded-full object-cover md:h-20 md:w-20"
      />
      <div className="w-full min-w-0 space-y-3">
        <p className="font-semibold leading-snug text-foreground">{WHATSAPP_CTA.title}</p>
        <a
          href={WHATSAPP_CTA.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-[#11854A] px-5 py-2 font-semibold text-white transition-colors hover:bg-[#0F7A42] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:inline-flex md:w-auto"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0" aria-hidden="true">
            <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.433 5.168L2 22l4.962-1.394A9.953 9.953 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a7.947 7.947 0 01-4.065-1.117l-.292-.174-2.946.829.79-2.848-.187-.302A7.948 7.948 0 014 12a8 8 0 1116 0 8 8 0 01-8 8zm4.106-5.99c-.223-.111-1.32-.65-1.524-.725-.204-.075-.353-.111-.502.112-.148.223-.575.725-.705.873-.13.149-.26.167-.483.056-.223-.112-.941-.348-1.792-1.107-.663-.591-1.11-1.32-1.24-1.543-.13-.223-.014-.344.098-.455.1-.1.223-.26.335-.39.112-.13.149-.223.223-.372.075-.149.038-.279-.018-.39-.056-.112-.502-1.21-.688-1.353-.181-.14-.38-.152-.502-.156-.13 0-.279.019-.427.019-.149 0-.39.055-.594.278-.204.223-.78.762-.78 1.858 0 1.097.799 2.157.91 2.306.112.148 1.57 2.4 3.803 3.28 1.86.734 2.238.588 2.641.55.404-.036 1.302-.53 1.487-1.042.186-.512.186-.95.13-1.042-.055-.093-.204-.148-.427-.26z" />
          </svg>
          {WHATSAPP_CTA.label}
        </a>
        <p className="text-sm leading-relaxed text-foreground/80">{WHATSAPP_CTA.note}</p>
      </div>
    </div>
  );
}
