import { Link } from "react-router-dom";

/** Headshots alternate page by page. */
const HEADSHOTS = [
  "/lovable-uploads/avocat_bogdan_lamatic_headshot.webp",
  "/lovable-uploads/avocat_bogdan_lamatic_headshot_2.webp",
];

function pickHeadshot(path: string) {
  const slug = path.replace(/\/+$/, "").split("/").pop() ?? "";
  let sum = 0;
  for (const char of slug) sum += char.charCodeAt(0);
  return HEADSHOTS[sum % HEADSHOTS.length];
}

/** Replaces the text after the name and the second line. */
export interface LawyerBioText {
  suffix: string;
  line: string;
}

export default function LawyerBioBlock({
  path,
  lang,
  className = "mt-6",
  externalRel = "noopener",
  headingTag = "h2",
  profileTo,
  text,
}: {
  path: string;
  lang: "ro" | "en";
  className?: string;
  externalRel?: string;
  headingTag?: "h2" | "h3" | "h4";
  /** When set, the lawyer's name links to this internal profile page instead of the map. */
  profileTo?: string;
  text?: LawyerBioText;
}) {
  const isEn = lang === "en";
  const Heading = headingTag;
  const headshotSrc = pickHeadshot(path);

  return (
    <div className={`${className} flex items-center gap-4`}>
      <img
        src={headshotSrc}
        alt={isEn ? "Bogdan Lamatic, criminal defence lawyer in Bucharest" : "Avocat Bogdan Lamatic, drept penal București"}
        width={72}
        height={72}
        loading="lazy"
        decoding="async"
        className="h-[72px] w-[72px] rounded-full object-cover border border-accent"
      />
      <div className="text-sm leading-relaxed">
        <Heading className="block text-base font-semibold text-foreground m-0">
          {profileTo ? (
            <>
              <Link to={profileTo} className="hover:underline">
                {isEn ? "Lawyer Bogdan Lamatic" : "Avocat Bogdan Lamatic"}
              </Link>
              {text ? text.suffix : !isEn && " - Drept Penal Bucuresti"}
            </>
          ) : (
            <a href="https://maps.app.goo.gl/AgVtSv4ev4ms3zvs5" target="_blank" rel={externalRel} className="hover:underline">
              {isEn ? "Lawyer Bogdan Lamatic" : "Avocat Bogdan Lamatic - Drept Penal Bucuresti"}
            </a>
          )}
        </Heading>
        <span className="block text-foreground">
          {text?.line ?? (isEn ? "Bucharest Bar · 19+ years of experience" : "Baroul București · 19+ ani experiență")}
        </span>
        <span className="block text-foreground">Legal 500 · White-Collar Crime</span>
      </div>
    </div>
  );
}
