import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerClose,
} from "@/components/ui/drawer";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import { useLanguage } from "@/context/language";
import { translations } from "@/lib/translations";
import { useMobileScrollTop } from "@/hooks/useMobileScrollTop";

import { services, servicesEn } from "@/lib/services";
import { mapPathToLang } from "@/lib/routeMap";

export default function Header() {
  const { lang, setLang } = useLanguage();
  const t = translations[lang];
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { handleMobileNavigation } = useMobileScrollTop();
  const [scrolled, setScrolled] = useState(false);
  const isHomepage = pathname === "/" || pathname === "/en" || pathname === "/en/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const svcList = lang === "en" ? servicesEn : services;

  const labelFor = (path: string, fallback: string) => {
    const slug = path.split("/").pop() || "";
    return (t as any).navServices?.[slug] ?? fallback;
  };

  const switchLang = (target: "ro" | "en") => {
    if (target === lang) return;
    setLang(target);
    const to = mapPathToLang(pathname, target);
    navigate(to);
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-20 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b transition-transform duration-300 ${isHomepage ? (scrolled ? "translate-y-0" : "-translate-y-full") : "translate-y-0"}`}>
      <nav className="relative mx-auto max-w-6xl px-4 md:px-6 h-16 flex items-center justify-between">
        <Link to={mapPathToLang("/", lang)} className="flex flex-col items-center leading-none text-center select-none">
          <span className="block ml-1 font-inter font-light text-[10px] md:text-xs uppercase tracking-wide text-muted-foreground">
            {lang === "ro" ? "CABINET AVOCAT" : "LAW OFFICE"}
          </span>
          <span className="block mt-1 md:mt-0 font-signature italic text-base md:text-xl leading-none">Bogdan Lamatic</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-2">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="px-3 py-2 text-base">{t.nav.services}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid gap-1 p-3 w-[480px] sm:w-[560px] bg-popover text-popover-foreground shadow-md rounded-md relative z-50">
                    <li>
                      <NavigationMenuLink asChild>
                        <Link to={lang === "en" ? "/en/services" : "/servicii"} className="block rounded-md px-3 py-2 hover:bg-muted text-sm font-semibold leading-snug">
                          {lang === "en" ? "All services" : "Toate serviciile"}
                        </Link>
                      </NavigationMenuLink>
                    </li>
                    <li aria-hidden="true" className="border-t border-border my-1" />
                    {svcList.map((s) => (
                      <li key={s.to}>
                        <NavigationMenuLink asChild>
                          <Link to={s.to} className="block rounded-md px-3 py-2 hover:bg-muted text-sm leading-snug whitespace-normal break-words">
                            {labelFor(s.to, s.label)}
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          <NavLink to={mapPathToLang("/despre-mine", lang)} className={({ isActive }) => `px-3 py-2 rounded-md transition-colors ${isActive ? 'bg-primary/10 text-primary' : 'hover:bg-muted'}`}>{t.nav.about}</NavLink>
          {lang !== "en" && (
            <NavLink to="/cazuri-reprezentative" className={({ isActive }) => `px-3 py-2 rounded-md transition-colors ${isActive ? 'bg-primary/10 text-primary' : 'hover:bg-muted'}`}>Cazuri reprezentative</NavLink>
          )}
          <NavLink to={mapPathToLang("/contact", lang)} className={({ isActive }) => `px-3 py-2 rounded-md transition-colors ${isActive ? 'bg-primary/10 text-primary' : 'hover:bg-muted'}`}>{t.nav.contact}</NavLink>

          {/* Language selector (desktop) */}
          <div className="ml-3 pl-3 border-l flex items-center gap-1">
            <Button
              size="sm"
              variant="ghost"
              className={lang === "ro" ? "bg-muted text-muted-foreground hover:bg-muted/80" : undefined}
              aria-label="Schimbă limba în română"
              aria-pressed={lang === "ro"}
              onClick={() => switchLang("ro")}
            >
              RO
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className={lang === "en" ? "bg-muted text-muted-foreground hover:bg-muted/80" : undefined}
              aria-label="Schimbă limba în engleză"
              aria-pressed={lang === "en"}
              onClick={() => switchLang("en")}
            >
              EN
            </Button>
          </div>
        </div>

        {/* Mobile language buttons on the right + hamburger centered */}
        <div className="md:hidden absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1">
          <Button
            size="sm"
            variant="ghost"
            className={lang === "ro" ? "bg-muted text-muted-foreground hover:bg-muted/80" : undefined}
            aria-label="Schimbă limba în română"
            aria-pressed={lang === "ro"}
            onClick={() => switchLang("ro")}
          >
            RO
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className={lang === "en" ? "bg-muted text-muted-foreground hover:bg-muted/80" : undefined}
            aria-label="Schimbă limba în engleză"
            aria-pressed={lang === "en"}
            onClick={() => switchLang("en")}
          >
            EN
          </Button>
        </div>
        <Drawer>
          <DrawerTrigger asChild>
            <button
              className="md:hidden p-2 rounded-sm text-foreground absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              aria-label="Meniu"
              type="button"
            >
              <Menu size={22} strokeWidth={2} />
            </button>
          </DrawerTrigger>
          <DrawerContent className="h-[50vh] max-h-[50vh] flex flex-col">
            <DrawerHeader className="pb-2 shrink-0">
              <DrawerTitle className="text-base uppercase tracking-wide text-muted-foreground font-inter font-light">
                {t.nav.menu}
              </DrawerTitle>
            </DrawerHeader>
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 pb-8 [scrollbar-width:thin] [scrollbar-color:hsl(var(--primary))_transparent] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-primary">
              <ul className="divide-y divide-border/60">
                <li>
                  <DrawerClose asChild>
                    <Button
                      asChild
                      variant="ghost"
                      className="w-full justify-start text-base h-12 px-2"
                      onClick={() => handleMobileNavigation(() => navigate(mapPathToLang("/despre-mine", lang)))}
                    >
                      <span>{t.nav.about}</span>
                    </Button>
                  </DrawerClose>
                </li>
                {lang !== "en" && (
                  <li>
                    <DrawerClose asChild>
                      <Button
                        asChild
                        variant="ghost"
                        className="w-full justify-start text-base h-12 px-2"
                        onClick={() => handleMobileNavigation(() => navigate("/cazuri-reprezentative"))}
                      >
                        <span>Cazuri reprezentative</span>
                      </Button>
                    </DrawerClose>
                  </li>
                )}
                <li>
                  <Collapsible>
                    <CollapsibleTrigger asChild>
                      <Button variant="ghost" className="w-full justify-between text-base h-12 px-2 [&[data-state=open]>svg]:rotate-90">
                        <span>{t.nav.services}</span>
                        <ChevronRight className="h-4 w-4 shrink-0 transition-transform duration-200" />
                      </Button>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <ul className="mb-2 mt-1 space-y-1 pl-3 border-l border-border">
                        <li>
                          <DrawerClose asChild>
                            <Button
                              asChild
                              variant="ghost"
                              className="w-full justify-start text-[15px] font-semibold h-11 px-2"
                              onClick={() => handleMobileNavigation(() => navigate(lang === "en" ? "/en/services" : "/servicii"))}
                            >
                              <span>{lang === "en" ? "All services" : "Toate serviciile"}</span>
                            </Button>
                          </DrawerClose>
                        </li>
                        {svcList.map((s) => (
                          <li key={s.to}>
                            <DrawerClose asChild>
                              <Button
                                asChild
                                variant="ghost"
                                className="w-full justify-start text-[15px] h-auto min-h-11 py-2 px-2 text-left whitespace-normal break-words leading-snug"
                                onClick={() => handleMobileNavigation(() => navigate(s.to))}
                              >
                                <span>{labelFor(s.to, s.label)}</span>
                              </Button>
                            </DrawerClose>
                          </li>
                        ))}
                      </ul>
                    </CollapsibleContent>
                  </Collapsible>
                </li>
                <li>
                  <DrawerClose asChild>
                    <Button
                      asChild
                      variant="ghost"
                      className="w-full justify-start text-base h-12 px-2"
                      onClick={() => handleMobileNavigation(() => navigate(mapPathToLang("/blog", lang)))}
                    >
                      <span>{t.nav.blog}</span>
                    </Button>
                  </DrawerClose>
                </li>
                <li>
                  <DrawerClose asChild>
                    <Button
                      asChild
                      variant="ghost"
                      className="w-full justify-start text-base h-12 px-2"
                      onClick={() => handleMobileNavigation(() => navigate(mapPathToLang("/contact", lang)))}
                    >
                      <span>{t.nav.contact}</span>
                    </Button>
                  </DrawerClose>
                </li>
              </ul>
            </div>
          </DrawerContent>
        </Drawer>
      </nav>
    </header>
  );
}
