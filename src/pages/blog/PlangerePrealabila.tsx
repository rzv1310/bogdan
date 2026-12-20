import PlangeriArticle from "@/components/plangeri/PlangeriArticle";
import TermenCalculator from "@/components/plangeri/TermenCalculator";
import { useResourceSEO } from "@/hooks/useResourceSEO";
import { PLANGERI_PUBLISHED_ISO, articles } from "@/lib/plangeri/articles";

const PATH = "/blog/plangere-prealabila";
const article = articles[PATH];
const slots = { calculator: <TermenCalculator /> };

export default function PlangerePrealabila() {
  useResourceSEO({
    title: article.title,
    description: article.description,
    canonical: PATH,
    locale: "ro_RO",
    ogType: "article",
    ogImageAlt: "Avocat Bogdan Lamatic, drept penal București",
    publishedTime: PLANGERI_PUBLISHED_ISO,
    modifiedTime: PLANGERI_PUBLISHED_ISO,
  });

  return <PlangeriArticle article={article} slots={slots} />;
}
