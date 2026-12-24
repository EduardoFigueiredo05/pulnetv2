import type { IconName } from "@/components/atoms/Icons";
import type { HeroFloatingIcon } from "@/components/organisms/ServiceHero";

// Tipos do conteúdo das páginas de solução.
// Cada página em src/content/services/*.ts descreve suas seções com estes blocos,
// e o componente <ServicePage> desenha tudo no mesmo padrão visual do site.

export interface CardItem {
  title: string;
  desc: string;
  icon?: IconName;
  href?: string;
}

export type Section =
  | { type: "cards"; eyebrow?: string; title: string; intro?: string; items: CardItem[] }
  | {
      type: "split";
      title: string;
      paragraphs: string[];
      callout?: { title: string; text: string; icon?: IconName; href?: string; linkText?: string };
      panelTitle: string;
      panelItems: { title: string; desc: string }[];
    }
  | { type: "included"; eyebrow?: string; title?: string; intro?: string; items: string[] }
  | { type: "steps"; eyebrow?: string; title: string; intro?: string; steps: { title: string; desc: string }[] }
  | {
      type: "logos";
      eyebrow?: string;
      title: string;
      intro?: string;
      items: { name: string; logo?: string; logoText?: string; note?: string }[];
    }
  | { type: "links"; eyebrow?: string; title: string; intro?: string; items: CardItem[] }
  | {
      type: "comparison";
      eyebrow?: string;
      title: string;
      intro?: string;
      columns: { title: string; subtitle?: string; items: string[]; highlight?: boolean }[];
      note?: string;
    }
  | { type: "banner"; title: string; text: string; cta: { text: string; href: string } }
  | { type: "text"; eyebrow?: string; title: string; paragraphs: string[] }
  | { type: "faq"; intro?: string; items: { q: string; a: string }[] };

export interface ServicePageContent {
  slug: string;
  seo: { title: string; description: string };
  hero: {
    /** Título (H1). Se omitido, usa o nome oficial da solução em solutions.ts */
    title?: string;
    /** Subtítulo (H2). Se omitido, usa a frase curta da solução */
    subtitle?: string;
    /** Parágrafo. Se omitido, usa o texto curto da v5 */
    description?: string;
    ctaText?: string;
    /** Selo extra ao lado da categoria */
    highlightBadge?: string;
    /** Ícones flutuantes animados à direita do hero (telas grandes) */
    floatingIcons?: HeroFloatingIcon[];
  };
  sections: Section[];
  cta: { title: string; text: string; buttonText?: string };
}
