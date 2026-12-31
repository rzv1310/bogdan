import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface ServicesQuickLinksProps {
  lang?: "ro" | "en";
  className?: string;
  exclude?: string[];
  replace?: Record<string, { to: string; label: string }>;
  /** A last list item with its own wording, used only by the page that passes it. */
  extra?: ReactNode;
}


const linksRo = [
  { to: "/servicii/urmarire-penala", label: "Avocat urmărire penală" },
  { to: "/servicii/masuri-preventive", label: "Avocat măsuri preventive (reținere, arest)" },
  { to: "/servicii/criminalitate-economica", label: "Avocat infracțiuni economice" },
  { to: "/servicii/infractiuni-contra-persoanei", label: "Avocat infracțiuni contra persoanei" },
  { to: "/servicii/reprezentarea-victimelor-in-procese-penale", label: "Reprezentarea victimelor în procese penale" },
  { to: "/calculator-despagubiri", label: "Calculator despăgubiri" },
  { to: "/despre-mine", label: "Despre mine - av. Bogdan Lamatic" },
  { to: "/blog", label: "Resurse - articole de drept penal" },
  { to: "/contact", label: "Contact - programează o evaluare" },
];

const linksEn = [
  { to: "/en/services/criminal-investigation", label: "Criminal investigation lawyer" },
  { to: "/en/services/preventive-measures", label: "Preventive measures lawyer (detention, arrest)" },
  { to: "/en/services/financial-crime", label: "Economic crime defense" },
  { to: "/en/services/offenses-against-persons", label: "Violent Crime Defense Lawyer" },
  { to: "/en/services/victim-representation-in-criminal-cases", label: "Representation of victims in criminal proceedings" },
  { to: "/en/compensation-calculator", label: "Compensation calculator" },
  { to: "/en/about", label: "About attorney Bogdan Lamatic" },
  { to: "/en/blog", label: "Resources - criminal law articles" },
  { to: "/en/contact", label: "Contact - book an assessment" },
];

const ServicesQuickLinks = ({ lang = "ro", className = "", exclude = [], replace = {}, extra }: ServicesQuickLinksProps) => {
  const { pathname } = useLocation();
  const currentPath = pathname.replace(/\/$/, "") || "/";
  const links = (lang === "en" ? linksEn : linksRo).map((l) => replace[l.to] ?? l).filter(
    (link) => link.to !== currentPath && !exclude.includes(link.to)
  );

  return (

    <nav
      aria-label={lang === "en" ? "Useful pages" : "Pagini utile"}
      className={`mt-10 rounded-lg border border-border bg-muted/30 p-6 ${className}`}
    >
      <h2 className="text-xl font-medium">
        {lang === "en" ? "Useful pages" : "Pagini utile"}
      </h2>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="group inline-flex items-start gap-2 text-base text-primary underline underline-offset-2"
            >
              <span>{link.label}</span>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
        {extra && <li className="text-base">{extra}</li>}
      </ul>
    </nav>
  );
};

export default ServicesQuickLinks;
