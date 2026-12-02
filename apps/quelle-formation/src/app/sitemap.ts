import type { MetadataRoute } from "next";
import { domaines } from "@/lib/data/domaines";
import { topVilles } from "@/lib/data/villes";
import { organismes } from "@/lib/data/organismes";
import { comparisons } from "@/lib/data/comparisons";
import { indexableBlogArticles } from "@/lib/data/blog";
import { guides } from "@/lib/data/guides";
import { personas } from "@/lib/data/personas";
import { metiers } from "@/lib/data/metiers";
import { glossaryTerms } from "@/lib/data/glossaire";
import { isNoindexFormationVille } from "@/lib/formation-ville-index-policy";

const BASE_URL = "https://quelleformationpro.fr";

export const dynamic = "force-static";

export const revalidate = false;

export default function sitemap(): MetadataRoute.Sitemap {
    const staticPages: MetadataRoute.Sitemap = [
        { url: BASE_URL, changeFrequency: "weekly", priority: 1 },
        { url: `${BASE_URL}/formations`, changeFrequency: "weekly", priority: 0.9 },
        { url: `${BASE_URL}/organismes`, changeFrequency: "weekly", priority: 0.8 },
        { url: `${BASE_URL}/comparer`, changeFrequency: "weekly", priority: 0.8 },
        { url: `${BASE_URL}/guide`, changeFrequency: "monthly", priority: 0.7 },
        { url: `${BASE_URL}/pour`, changeFrequency: "monthly", priority: 0.7 },
        { url: `${BASE_URL}/metier`, changeFrequency: "monthly", priority: 0.7 },
        { url: `${BASE_URL}/glossaire`, changeFrequency: "monthly", priority: 0.7 },
        { url: `${BASE_URL}/methodologie`, changeFrequency: "monthly", priority: 0.5 },
        { url: `${BASE_URL}/mentions-legales`, changeFrequency: "yearly", priority: 0.2 },
        { url: `${BASE_URL}/confidentialite`, changeFrequency: "yearly", priority: 0.2 },
    ];

    // formation/[domaine]
    const domainePages: MetadataRoute.Sitemap = domaines.map((d) => ({
        url: `${BASE_URL}/formation/${d.slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.9,
    }));

    // formation/[domaine]/[ville]
    const villePages: MetadataRoute.Sitemap = domaines.flatMap((d) =>
        topVilles.filter((v) => !isNoindexFormationVille(d.slug, v.slug)).map((v) => ({
            url: `${BASE_URL}/formation/${d.slug}/${v.slug}`,
            changeFrequency: "weekly" as const,
            priority: 0.7,
        }))
    );

    // organisme/[slug]
    const organismePages: MetadataRoute.Sitemap = organismes.map((o) => ({
        url: `${BASE_URL}/organisme/${o.slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.8,
    }));

    // comparer/[slug]
    const comparisonPages: MetadataRoute.Sitemap = comparisons.map((c) => ({
        url: `${BASE_URL}/comparer/${c.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.8,
    }));

    // blog + blog/[slug]
    const blogPages: MetadataRoute.Sitemap = [
        { url: `${BASE_URL}/blog`, changeFrequency: "weekly" as const, priority: 0.7 },
        ...indexableBlogArticles.map((a) => ({
            url: `${BASE_URL}/blog/${a.slug}`,
            lastModified: a.updatedAt,
            changeFrequency: "monthly" as const,
            priority: 0.6,
        })),
    ];

    // guide/[slug]
    const guidePages: MetadataRoute.Sitemap = guides.map((g) => ({
        url: `${BASE_URL}/guide/${g.slug}`,
        lastModified: g.updatedAt,
        changeFrequency: "monthly" as const,
        priority: 0.7,
    }));

    // pour/[segment]
    const personaPages: MetadataRoute.Sitemap = personas.map((p) => ({
        url: `${BASE_URL}/pour/${p.slug}`,
        ...(p.updatedAt && { lastModified: p.updatedAt }),
        changeFrequency: "monthly" as const,
        priority: 0.7,
    }));

    // metier/[slug]
    const metierPages: MetadataRoute.Sitemap = metiers.map((m) => ({
        url: `${BASE_URL}/metier/${m.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.7,
    }));

    // glossaire/[slug]
    const glossairePages: MetadataRoute.Sitemap = glossaryTerms.map((t) => ({
        url: `${BASE_URL}/glossaire/${t.slug}`,
        ...(t.updatedAt && { lastModified: t.updatedAt }),
        changeFrequency: "monthly" as const,
        priority: 0.6,
    }));

    return [
        ...staticPages,
        ...domainePages,
        ...villePages,
        ...organismePages,
        ...comparisonPages,
        ...blogPages,
        ...guidePages,
        ...personaPages,
        ...metierPages,
        ...glossairePages,
    ];
}
