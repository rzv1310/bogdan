import PlangeriArticle from "@/components/plangeri/PlangeriArticle";
import GeneratorFrame from "@/components/plangeri/GeneratorFrame";
import { useResourceSEO } from "@/hooks/useResourceSEO";
import { PLANGERI_PUBLISHED_ISO, articles } from "@/lib/plangeri/articles";

const PATH = "/blog/plangere-penala";
const article = articles[PATH];
const slots = { generator: <GeneratorFrame /> };

export default function PlangerePenala() {
  useResourceSEO({
    title: article.title,
    description: article.description,
    keywords: "plangere penala, model plangere penala, plangere penala online",
    canonical: PATH,
    locale: "ro_RO",
    ogType: "article",
    ogImageAlt: "Avocat Bogdan Lamatic, drept penal București",
    publishedTime: PLANGERI_PUBLISHED_ISO,
    modifiedTime: PLANGERI_PUBLISHED_ISO,
  });

  return <PlangeriArticle article={article} slots={slots} />;
}
