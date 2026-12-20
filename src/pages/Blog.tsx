import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { useResourceSEO } from "@/hooks/useResourceSEO";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

import ServicesQuickLinks from "@/components/ServicesQuickLinks";
export default function Blog() {
  useResourceSEO({
    keywords: "blog drept penal, articole juridice penale, noutati drept penal",
    canonical: "/blog",
    alternates: { ro: "/blog", en: "/en/blog", xDefault: "/blog" },
    locale: "ro_RO",
    title: "Resurse | Avocat Bogdan Lamatic",
    description: "Articole și noutăți juridice publicate de avocat Bogdan Lamatic.",
  });

  return (
    <section className="mx-auto max-w-6xl px-4 md:px-6 py-8">
      <div className="flex flex-col">
      <Breadcrumb className="order-last mt-5 md:order-first md:mt-0 md:mb-4">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Acasă</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Resurse</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="text-2xl font-semibold mb-2">Resurse</h1>

      <div className="mt-6 grid grid-cols-1 auto-rows-fr sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <article className="h-full">
          <Card className="h-full flex flex-col transition-all hover:shadow-lg border border-[#e8d9c5] bg-[#faf0e6] text-foreground hover-scale">
            <CardHeader>
              <CardTitle as="h2">Calculator despăgubiri</CardTitle>
              <CardDescription className="text-muted-foreground">Instrument rapid pentru estimarea despăgubirilor.</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
              <Link to="/calculator-despagubiri" aria-label="Deschide calculatorul de despăgubiri">
                <Button variant="outline" size="sm">Deschide</Button>
              </Link>
            </CardContent>
          </Card>
        </article>
        <article className="h-full">
          <Card className="h-full flex flex-col transition-all hover:shadow-lg border border-[#e8d9c5] bg-[#faf0e6] text-foreground hover-scale">
            <CardHeader>
              <CardTitle as="h2">Te cheamă poliția prin telefon?</CardTitle>
              <CardDescription className="text-muted-foreground">Ce întrebi la telefon și ce drepturi ai la audiere.</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
              <Link to="/te-cheama-politia-prin-telefon" aria-label="Citește articolul despre citarea telefonică">
                <Button variant="outline" size="sm">Citește articolul</Button>
              </Link>
            </CardContent>
          </Card>
        </article>
        <article className="h-full">
          <Card className="h-full flex flex-col transition-all hover:shadow-lg border border-[#e8d9c5] bg-[#faf0e6] text-foreground hover-scale">
            <CardHeader>
              <CardTitle as="h2">Ceartă pentru un loc de parcare</CardTitle>
              <CardDescription className="text-muted-foreground">Când riști dosar penal pentru amenințare, lovire sau distrugere.</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
              <Link to="/cearta-loc-parcare-dosar-penal" aria-label="Citește articolul despre cearta pentru un loc de parcare">
                <Button variant="outline" size="sm">Citește articolul</Button>
              </Link>
            </CardContent>
          </Card>
        </article>
        <article className="h-full">
          <Card className="h-full flex flex-col transition-all hover:shadow-lg border border-[#e8d9c5] bg-[#faf0e6] text-foreground hover-scale">
            <CardHeader>
              <CardTitle as="h2">Protest București: amendă sau dosar penal?</CardTitle>
              <CardDescription className="text-muted-foreground">Imobilizare, amendă, reținere: ce înseamnă fiecare și cum contești sancțiunea.</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
              <Link to="/protest-bucuresti-amenda-sau-dosar-penal" aria-label="Citește articolul despre protestul din București">
                <Button variant="outline" size="sm">Citește articolul</Button>
              </Link>
            </CardContent>
          </Card>
        </article>
        <article className="h-full">
          <Card className="h-full flex flex-col transition-all hover:shadow-lg border border-[#e8d9c5] bg-[#faf0e6] text-foreground hover-scale">
            <CardHeader>
              <CardTitle as="h2">Delapidare la Universitatea din București</CardTitle>
              <CardDescription className="text-muted-foreground">De ce o acuzație de delapidare nu înseamnă automat arestare și ce presupune controlul judiciar.</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
              <Link to="/delapidare-universitatea-bucuresti-arestare" aria-label="Citește articolul despre dosarul de delapidare de la Universitatea din București">
                <Button variant="outline" size="sm">Citește articolul</Button>
              </Link>
            </CardContent>
          </Card>
        </article>
        <article className="h-full">
          <Card className="h-full flex flex-col transition-all hover:shadow-lg border border-[#e8d9c5] bg-[#faf0e6] text-foreground hover-scale">
            <CardHeader>
              <CardTitle as="h2">Plângere penală - Model Word și PDF gratuit</CardTitle>
              <CardDescription className="text-muted-foreground">Descarcă gratuit un model de plângere penală Word sau PDF ori completează-l online. Află unde îl depui, ce probe anexezi și cum verifici stadiul dosarului.</CardDescription>
              <p className="text-xs text-muted-foreground">Publicat la <time dateTime="2026-12-20">20 decembrie 2026</time></p>
            </CardHeader>
            <CardContent className="mt-auto">
              <Link to="/blog/plangere-penala" aria-label="Citește articolul despre plângerea penală">
                <Button variant="outline" size="sm">Citește articolul</Button>
              </Link>
            </CardContent>
          </Card>
        </article>
        <article className="h-full">
          <Card className="h-full flex flex-col transition-all hover:shadow-lg border border-[#e8d9c5] bg-[#faf0e6] text-foreground hover-scale">
            <CardHeader>
              <CardTitle as="h2">Plângerea prealabilă în dreptul penal - Termenul de 3 luni și condițiile de retragere</CardTitle>
              <CardDescription className="text-muted-foreground">Află când ai nevoie de plângere prealabilă, cum calculezi termenul de 3 luni și când retragerea produce efecte. Descarcă gratuit modelul Word sau PDF.</CardDescription>
              <p className="text-xs text-muted-foreground">Publicat la <time dateTime="2026-12-20">20 decembrie 2026</time></p>
            </CardHeader>
            <CardContent className="mt-auto">
              <Link to="/blog/plangere-prealabila" aria-label="Citește articolul despre plângerea prealabilă">
                <Button variant="outline" size="sm">Citește articolul</Button>
              </Link>
            </CardContent>
          </Card>
        </article>
      </div>
      </div>
          <ServicesQuickLinks />
</section>
  );
}
