import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import { useLanguage } from "@/context/language";

export default function EnIndex() {
  const { setLang } = useLanguage();
  useEffect(() => { setLang("en"); }, [setLang]);

  // The head (title, canonical, hreflang, JSON-LD) is set once, by the homepage itself.
  return <Outlet />;
}
