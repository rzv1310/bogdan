import { useLanguage } from "@/context/language";
import { translations } from "@/lib/translations";
import { Button } from "@/components/ui/button";
import { Phone, CheckCircle, Star, ArrowRight } from "lucide-react";
import { GlowCard } from "@/components/ui/spotlight-card";
import GeminiButtonEffect from "@/components/ui/gemini-button-effect";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { ReviewsCarousel3D, type Review as Reviews3DItem } from "@/components/ui/reviews-carousel-3d";
import { Link } from "react-router-dom";
import { useEnglishSEO } from "@/hooks/useEnglishSEO";
const legal500Badges = [
  { src: "/lovable-uploads/EMEA_LEGAL_500_rising_star_2020_avocat_bogdan_lamatic.png", webp: "/lovable-uploads/EMEA_LEGAL_500_rising_star_2020_avocat_bogdan_lamatic.webp", alt: "Legal 500 EMEA Rising Star 2020 - attorney Bogdan Lamatic" },
  { src: "/lovable-uploads/EMEA_LEGAL_500_Next_Generation_Partner_2021_avocat_bogdan_lamatic.png", webp: "/lovable-uploads/EMEA_LEGAL_500_Next_Generation_Partner_2021_avocat_bogdan_lamatic.webp", alt: "Legal 500 EMEA Next Generation Partner 2021 - attorney Bogdan Lamatic" },
  { src: "/lovable-uploads/EMEA_LEGAL_500_Next_Generation_Partner_2022_avocat_bogdan_lamatic.png", webp: "/lovable-uploads/EMEA_LEGAL_500_Next_Generation_Partner_2022_avocat_bogdan_lamatic.webp", alt: "Legal 500 EMEA Next Generation Partner 2022 - attorney Bogdan Lamatic" },
  { src: "/lovable-uploads/EMEA_LEGAL_500_Next_Generation_Partner_2023_avocat_bogdan_lamatic.png", webp: "/lovable-uploads/EMEA_LEGAL_500_Next_Generation_Partner_2023_avocat_bogdan_lamatic.webp", alt: "Legal 500 EMEA Next Generation Partner 2023 - attorney Bogdan Lamatic" },
  { src: "/lovable-uploads/EMEA_LEGAL_500_Next_Generation_Partner_2024_avocat_bogdan_lamatic.png", webp: "/lovable-uploads/EMEA_LEGAL_500_Next_Generation_Partner_2024_avocat_bogdan_lamatic.webp", alt: "Legal 500 EMEA Next Generation Partner 2024 - attorney Bogdan Lamatic" },
];

const Legal500BadgeStrip = () => (
  <div className="absolute -left-11 md:-left-[68px] top-1/2 -translate-y-1/2 flex flex-col gap-1.5 md:gap-2 z-10">
    {legal500Badges.map((b, i) => (
      <picture key={i}>
        <source srcSet={b.webp} type="image/webp" />
        <img src={b.src} alt={b.alt} width="56" height="56" decoding="async" className="w-10 h-10 md:w-14 md:h-14 rounded-md shadow-md ring-1 ring-hero-foreground/80 object-contain" />
      </picture>
    ))}
  </div>
);

// PulseBeams animation config (extracted from demo)
const beams: any[] = [
  {
    path: "M269 220.5H16.5C10.9772 220.5 6.5 224.977 6.5 230.5V398.5",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["0%", "0%", "200%"],
        x2: ["0%", "0%", "180%"],
        y1: ["80%", "0%", "0%"],
        y2: ["100%", "20%", "20%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop",
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
    connectionPoints: [
      { cx: 6.5, cy: 398.5, r: 6 },
      { cx: 269, cy: 220.5, r: 6 },
    ],
  },
  {
    path: "M568 200H841C846.523 200 851 195.523 851 190V40",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["20%", "100%", "100%"],
        x2: ["0%", "90%", "90%"],
        y1: ["80%", "80%", "-20%"],
        y2: ["100%", "100%", "0%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop",
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
    connectionPoints: [
      { cx: 851, cy: 34, r: 6.5 },
      { cx: 568, cy: 200, r: 6 },
    ],
  },
  {
    path: "M425.5 274V333C425.5 338.523 421.023 343 415.5 343H152C146.477 343 142 347.477 142 353V426.5",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["20%", "100%", "100%"],
        x2: ["0%", "90%", "90%"],
        y1: ["80%", "80%", "-20%"],
        y2: ["100%", "100%", "0%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop",
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
    connectionPoints: [
      { cx: 142, cy: 427, r: 6.5 },
      { cx: 425.5, cy: 274, r: 6 },
    ],
  },
  {
    path: "M493 274V333.226C493 338.749 497.477 343.226 503 343.226H760C765.523 343.226 770 347.703 770 353.226V427",
    gradientConfig: {
      initial: { x1: "40%", x2: "50%", y1: "160%", y2: "180%" },
      animate: { x1: "0%", x2: "10%", y1: "-40%", y2: "-20%" },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop",
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
    connectionPoints: [
      { cx: 770, cy: 427, r: 6.5 },
      { cx: 493, cy: 274, r: 6 },
    ],
  },
  {
    path: "M380 168V17C380 11.4772 384.477 7 390 7H414",
    gradientConfig: {
      initial: { x1: "-40%", x2: "-10%", y1: "0%", y2: "20%" },
      animate: {
        x1: ["40%", "0%", "0%"],
        x2: ["10%", "0%", "0%"],
        y1: ["0%", "0%", "180%"],
        y2: ["20%", "20%", "200%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop",
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
    connectionPoints: [
      { cx: 420.5, cy: 6.5, r: 6 },
      { cx: 380, cy: 168, r: 6 },
    ],
  },
];

const gradientStops = ["#FFFFFF", "#FFFF00", "#FFA500", "#FFD700"];

const reviewsEN: Reviews3DItem[] = [
  { name: "Stefan G.", text: "I had a car accident and didn't know what to do. Mr. Lamatic guided me step by step, and the result was beyond expectations. Thank you!", stars: 5 },
  { name: "Costică C.", text: "Mr. Lawyer Bogdan Lamatic not only knows the law, but also explains it in a way anyone can understand. He gives you confidence throughout the whole trial. Highly recommended!", stars: 5 },
  { name: "Mihai C.", text: "As a fellow lawyer, I can say that Bogdan is truly generous with his time and knowledge, always willing to help.", stars: 5 },
  { name: "Crina A.", text: "I turned to Lawyer Lamatic for a foreclosure situation. The solution he proposed worked perfectly.", stars: 5 },
  { name: "Matei R.", text: "In a very difficult criminal case, Bogdan managed to obtain a result I thought was impossible. 100% recommended!", stars: 5 },
  { name: "Ștefan A.", text: "I am a lawyer in Cluj and I collaborated with Bogdan on a medical malpractice case. His legal preparation is impeccable.", stars: 5 },
  { name: "Nicoleta L.", text: "I was looking for a good lawyer in Bucharest and found Mr. Bogdan Lamatic. I recommend him to everyone who needs a trustworthy lawyer and, above all, a good human being.", stars: 5 },
  { name: "Gigi T.", text: "Bogdan is very well-prepared in criminal law. He defended me in a case with serious accusations and the result was exceptional.", stars: 5 },
  { name: "Elena C.", text: "The best criminal lawyer in Bucharest!", stars: 5 },
  { name: "Ana-Maria A.", text: "I had Bogdan Lamatic as my lawyer. He defended me in a criminal law case in Bucharest and I was acquitted!", stars: 5 },
];


const HomepageEN = () => {
  const { lang } = useLanguage();
  const t = translations[lang];
  
  const currentReviews = reviewsEN;
  
  useEnglishSEO("/en", {
    keywords: "criminal lawyer bucharest, criminal defense attorney romania, white collar crime lawyer",
    title: "Criminal Defense Lawyer in Bucharest, Romania | Bogdan Lamatic",
    description: "Criminal defense lawyer in Bucharest, Romania. Strategic defense in white-collar crime, corruption, road traffic, crypto and malpractice cases.",
    canonical: "/en",
    alternates: { en: "/en", ro: "/", xDefault: "/" },
    locale: "en_US",
    robotsDirectives: "index, follow, noarchive",
  });
  
  return <div className="min-h-screen bg-background text-foreground">
      <div>
        {/* Hero Section */}
        <section id="hero" className="bg-hero text-hero-foreground">
          <div className="mx-auto max-w-6xl px-4 md:px-6 pt-[30px] pb-16 md:pt-12 md:pb-[66px] grid md:grid-cols-2 gap-10 md:gap-12 items-center">
            <div className="md:order-1">
              <h1 className="text-[26px] md:text-4xl font-semibold leading-tight tracking-tight mb-6 py-0">
                Criminal Defense Lawyer in Bucharest, Romania
              </h1>
              <div className="flex justify-start -mt-3 mb-2 md:mb-6">
                <div className="flex items-center gap-1.5 text-sm text-hero-foreground/90">
                  <span className="font-semibold">{t.googleRating}</span>
                  <span className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </span>
                  <span>{t.googleReviews}</span>
                </div>
              </div>
              {/* Mobile-only image right after H1 */}
              <div className="mt-4 block md:hidden relative max-w-[68%] mx-auto">
                <Legal500BadgeStrip />
                <img src="/lovable-uploads/avocat_drept_penal_Bucuresti_Bogdan_Lamatic.webp" alt="Criminal defense attorney in suit, studio portrait" title="Criminal defense attorney Bucharest Bogdan Lamatic" fetchPriority="high" className="w-[90%] h-auto rounded-lg shadow-md mx-auto" />
              </div>
              <div className="h-[25px] md:hidden" aria-hidden="true"></div>
              <blockquote className="border-l-4 border-accent pl-4 md:pl-6 italic text-[17px] md:text-xl text-hero-foreground/90">
                {t.heroQuote.split("\n").map((line, i) => (
                  <p key={i} className="mb-2 last:mb-0">{line}</p>
                ))}
              </blockquote>
               {/* Mobile: author and years on the same row */}
               <p className="md:hidden mt-2 text-[18px] italic font-light font-signature text-right whitespace-nowrap py-[11px] px-[22px]">
                 {t.heroAuthor}
               </p>
               {/* Tablet/Desktop: keep original two-row layout */}
               <div className="hidden md:block">
                 <p className="mt-2 text-[22px] md:text-2xl italic font-light font-signature text-right py-[11px] px-[22px]">{t.heroAuthor}</p>
               </div>
              <p className="mt-[19px] -mb-[10px] text-center md:text-left md:mx-[24px] font-semibold text-hero-foreground">Questioned, investigated or detained?</p>
              <div className="mt-0 flex md:justify-start justify-center mx-[24px] px-0 py-[11px]">
                <a href="tel:+40745506443" aria-label={lang === "ro" ? "Sună-mă acum" : "Call me now"}>
                  <Button variant="static" size="lg" className="border border-hero-foreground w-[240px] h-[44px]">
                    <Phone /> {t.callNow}
                  </Button>
                </a>
              </div>
              <p className="-mt-2 mb-2 text-center md:text-left md:mx-[24px] text-sm text-hero-foreground/90">100% free and confidential</p>
            </div>
            <div className="hidden md:block relative md:max-w-[76.5%] md:ml-auto">
              <Legal500BadgeStrip />
              <img src="/lovable-uploads/avocat_drept_penal_Bucuresti_Bogdan_Lamatic.webp" alt="Criminal defense attorney in suit, studio portrait" title="Criminal defense attorney Bucharest Bogdan Lamatic" fetchPriority="high" className="w-full h-auto rounded-lg shadow-md" />
            </div>
          </div>
        </section>

        {/* Values and Reasons */}
        <section className="mx-auto max-w-6xl px-4 md:px-6 py-12 md:py-16">
          <GlowCard customSize borderPx={1} borderRunner noShadow className="w-full p-0">
            <div className="absolute inset-[var(--border-size)] rounded-xl bg-background" aria-hidden="true"></div>
            <div className="relative z-10 p-6 md:p-8">
              <div className="grid md:grid-cols-2 gap-6 md:gap-12">
                <div>
                  <h2 className="text-2xl font-semibold mb-3">{t.valuesTitle}</h2>
                  <ul className="space-y-2">
                    {t.values.map((v, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-foreground animate-in fade-in-50 zoom-in-50 duration-500"
                        style={{ animationDelay: `${i * 120}ms` }}
                      >
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                        <span>{v}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="text-2xl font-semibold mb-3">{t.reasonsTitle}</h2>
                  <ul className="space-y-2">
                    {t.reasons.map((r, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-foreground animate-in fade-in-50 zoom-in-50 duration-500"
                        style={{ animationDelay: `${i * 120}ms` }}
                      >
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </GlowCard>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-4 md:px-6 pb-4 md:pb-8">
          <div className="rounded-xl border p-6 md:p-8 bg-accent/10 overflow-hidden">
            <h2 className="text-2xl font-semibold mb-2">{t.ctaTitle}</h2>
<h3 className="text-xl font-semibold mb-2">{t.ctaSubtitle}</h3>
<p className="text-foreground mb-2 max-w-3xl">{t.ctaText}</p>
            <p className="text-foreground mb-6 max-w-3xl">{t.ctaText2}</p>
            <div className="flex justify-center">
              <GeminiButtonEffect>
                <a href="tel:+40745506443" aria-label={t.ctaLawyerButton}>
                  <Button variant="premium" size="lg" className="relative overflow-hidden border border-hero-foreground after:content-[''] after:absolute after:inset-[2px] after:rounded-md after:border after:border-hero-foreground after:pointer-events-none">
                    <Phone /> {t.ctaLawyerButton}
                  </Button>
                </a>
              </GeminiButtonEffect>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="w-full bg-hero text-hero-foreground">
          <div className="mx-auto max-w-6xl px-4 md:px-6 py-12 md:py-16">
            <h2 className="text-3xl font-semibold mb-8">{t.servicesTitle}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {t.services.map((s) => (
                <GlowCard key={s.to} to={s.to} customSize borderPx={1} blackBg borderRunner noShadow className="relative w-full hover:border-accent transition-colors">
                  <article className="text-hero-foreground flex flex-col h-full">
                    <h3 className="text-base md:text-lg font-semibold mb-2 leading-snug">
                      {s.title}
                    </h3>
                    <p className="text-sm text-hero-foreground/80 leading-relaxed">{s.body}</p>
                    <div className="mt-auto pt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">
                      {lang === "ro" ? "Detalii" : "Details"} <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  </article>
                </GlowCard>
              ))}
            </div>
            <div className="mt-8 flex justify-center">
              <Link
                to="/en/services"
                className="inline-flex items-center gap-2 text-base md:text-lg font-medium text-accent hover:underline underline-offset-2"
              >
                {lang === "ro" ? "Vezi toate serviciile" : "See all services"} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div data-testid="home-presentation" className="mt-8 grid grid-cols-1 items-start gap-6 lg:mt-20 lg:grid-cols-2 lg:gap-10">
              <div data-testid="home-presentation-bio" className="min-w-0">
            <div className="flex justify-center lg:justify-start">
              <img
                src="/lovable-uploads/e6b30f85-12f8-4f74-b39f-a1f4eda76d6a.webp"
                alt={lang === "ro" ? "Portret avocat drept penal București, fundal alb" : "Criminal defense attorney portrait, white background"}
                title="Criminal defense lawyer Bucharest Bogdan Lamatic"
                loading="lazy"
                className="w-full h-auto max-w-[240px] lg:max-w-[280px] rounded-lg shadow-md"
              />
            </div>
            <div className="mt-4 text-left text-hero-foreground lg:mt-5">
              <h2 className="text-lg font-semibold">{t.homeBio.name}</h2>
              <p className="text-sm text-hero-foreground/80">{t.homeBio.line1}</p>
              <p className="text-sm text-hero-foreground/80">{t.homeBio.line2}</p>
            </div>
              </div>
              <div data-testid="home-presentation-map-quote" className="min-w-0">
                <div className="overflow-hidden rounded-lg border border-hero-foreground/20 lg:h-[calc(280px*2000/1414)]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d165411.15042508047!2d26.063571!3d44.457266!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b201c1d1905a29%3A0xf7485a56b50cded7!2sAvocat%20Bogdan%20Lamatic!5e1!3m2!1sro!2sro!4v1797909188215!5m2!1sro!2sro"
                    title={lang === "ro" ? "Localizarea cabinetului Avocat Bogdan Lamatic" : "Avocat Bogdan Lamatic office location"}
                    width="600"
                    height="450"
                    className="block h-[250px] w-full border-0 lg:h-full"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
              <div className="mt-5 lg:mt-6">
                <blockquote className="border-l-4 border-accent pl-4 md:pl-6 text-left italic text-[17px] md:text-xl text-hero-foreground/90">
                  {t.heroQuote}
                </blockquote>
                <p className="mt-2 text-[18px] md:text-2xl italic font-light font-signature text-right py-[11px] px-[22px]">{t.heroAuthor}</p>
              </div>
            </div>
            </div>
            <div data-testid="home-presentation-phone" className="mt-4 lg:mt-8">
              <PulseBeams
                beams={beams}
                gradientStops={gradientStops}
                width={858}
                height={434}
                className="relative w-full h-[130px] lg:h-[220px]"
              >
                <div className="flex justify-center">
                  <a href="tel:+40745506443" aria-label={lang === "ro" ? "Apelează +40 745 506 443" : "Call +40 745 506 443"}>
                    <Button variant="premium" size="lg" className="border border-hero-foreground">
                      <Phone /> +40 745 506 443
                    </Button>
                  </a>
                </div>
              </PulseBeams>
            </div>
          </div>
        </section>
        {/* Reviews */}
        <section className="mx-auto max-w-6xl px-4 md:px-6 py-12 md:py-16">
          <h2 className="text-[22px] md:text-[24px] font-semibold mb-6 italic">
            {lang === "ro" ? (
              <>
                &bdquo;Cuvintele de mulțumire ale celor pe care i-am reprezentat<br />
                sunt cea mai mare satisfacție profesională pe care o pot primi!&rdquo;
              </>
            ) : (
              <>
                &ldquo;The words of gratitude from those I have represented<br />
                are the greatest professional satisfaction I can receive!&rdquo;
              </>
            )}
          </h2>
          <ReviewsCarousel3D reviews={reviewsEN} />
        </section>
      </div>
    </div>
};

export default HomepageEN;
