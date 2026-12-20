import { ArticleDisclosure } from "@/components/ArticleDisclosure";
import { SourceCitations } from "@/components/SourceCitations";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { Calendar, Clock, ArrowRight, Award, Info, Lightbulb, AlertTriangle } from "lucide-react";
import { indexableBlogArticles, getBlogArticleBySlug, type ContentBlock } from "@/lib/data/blog";
import { domaines } from "@/lib/data/domaines";
import { organismes } from "@/lib/data/organismes";
import { generateFAQSchema, generateBreadcrumbSchema, generateArticleSchema } from "@/lib/structured-data";
import { seoConfig } from "@/lib/seo-config";
import { fitSeoDescription, fitSeoTitle } from "@/lib/metadata";
import { ComparisonCta } from "@/components/ComparisonCta";

interface PageProps {
    params: Promise<{ slug: string }>;
}

export const revalidate = false;
export async function generateStaticParams() {
    return indexableBlogArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const article = getBlogArticleBySlug(slug);
    if (!article) return {};

    const seoTitle = fitSeoTitle(article.metaTitle);
    const seoDescription = fitSeoDescription(article.metaDescription);

    return {
        title: { absolute: seoTitle },
        description: seoDescription,
        alternates: { canonical: `${seoConfig.siteUrl}/blog/${slug}` },
        openGraph: {
            title: seoTitle,
            description: seoDescription,
            images: [seoConfig.ogImage],
            url: `${seoConfig.siteUrl}/blog/${slug}`,
            type: "article",
            locale: "fr_FR",
            publishedTime: article.publishedAt,
            modifiedTime: article.updatedAt,
        },
    };
}

function ContentRenderer({ block }: { block: ContentBlock }) {
    switch (block.type) {
        case "paragraph":
            return <p className="text-muted-foreground leading-relaxed mb-4">{block.text}</p>;
        case "heading":
            if (block.level === 2) {
                return (
                    <h2 className="text-xl md:text-2xl font-bold text-foreground mt-8 mb-4">
                        {block.text}
                    </h2>
                );
            }
            return (
                <h3 className="text-lg font-bold text-foreground mt-6 mb-3">
                    {block.text}
                </h3>
            );
        case "list":
            return (
                <ul className="space-y-2 mb-4 ml-1">
                    {block.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            );
        case "callout": {
            const variants = {
                info: { bg: "bg-blue-50 border-blue-200", icon: Info, color: "text-blue-600" },
                tip: { bg: "bg-accent/5 border-accent/20", icon: Lightbulb, color: "text-accent" },
                warning: { bg: "bg-amber-50 border-amber-200", icon: AlertTriangle, color: "text-amber-600" },
            };
            const v = variants[block.variant];
            return (
                <div className={`${v.bg} border rounded p-4 mb-4 flex items-start gap-3`}>
                    <v.icon className={`w-5 h-5 ${v.color} shrink-0 mt-0.5`} />
                    <p className="text-sm text-foreground">{block.text}</p>
                </div>
            );
        }
        case "cta":
            return (
                <div className="glass-card p-6 text-center mb-4">
                    <p className="text-foreground mb-3">{block.text}</p>
                    <Link href={block.href} className="btn-primary text-sm inline-flex">
                        {block.label}
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            );
    }
}

export default async function BlogArticlePage({ params }: PageProps) {
    const { slug } = await params;
    const article = getBlogArticleBySlug(slug);
    if (!article) notFound();

    const relatedDomaineData = domaines.filter((d) =>
        article.relatedDomaines.includes(d.slug)
    );
    const relatedOrganismeData = organismes.filter((o) =>
        article.relatedOrganismes.includes(o.slug)
    );

    return (
        <>
            {/* JSON-LD */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(generateFAQSchema(article.faq)),
                }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(
                        generateBreadcrumbSchema([
                            { name: "Accueil", url: seoConfig.siteUrl },
                            { name: "Blog", url: `${seoConfig.siteUrl}/blog` },
                            { name: article.title, url: `${seoConfig.siteUrl}/blog/${slug}` },
                        ])
                    ),
                }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(
                        generateArticleSchema({
                            title: article.title,
                            description: article.excerpt,
                            url: `${seoConfig.siteUrl}/blog/${slug}`,
                            publishedAt: article.publishedAt,
                            updatedAt: article.updatedAt,
                            author: article.author,
                        })
                    ),
                }}
            />

            {/* Hero */}
            <section className="hero-gradient">
                <div className="container-narrow mx-auto px-4 py-14 md:py-18 relative z-10">
                    <div className="max-w-3xl">
                        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                            <Link href="/" className="hover:text-foreground">Accueil</Link>
                            <span>/</span>
                            <Link href="/blog" className="hover:text-foreground">Blog</Link>
                            <span>/</span>
                            <span className="text-foreground truncate">{article.title}</span>
                        </nav>

                        <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold leading-tight mb-4 text-foreground">
                            {article.title}
                        </h1>
                        <p className="text-lg text-muted-foreground mb-6">{article.excerpt}</p>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1.5">
                                <Calendar className="w-4 h-4" />
                                {new Date(article.updatedAt).toLocaleDateString("fr-FR", {
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric",
                                })}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Clock className="w-4 h-4" />
                                {article.readingTime} de lecture
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="section-padding">
                <div className="container-narrow mx-auto px-4">
                    <div className="max-w-3xl">
                        {article.content.map((block, i) => (
                            <ContentRenderer key={i} block={block} />
                        ))}
                        {article.sources && <SourceCitations sources={article.sources} />}
                        <ArticleDisclosure />
                    </div>
                </div>
            </section>

            {/* FAQ */}
            {article.faq.length > 0 && (
                <section className="section-padding bg-surface">
                    <div className="container-narrow mx-auto px-4">
                        <h2 className="text-2xl font-extrabold text-foreground mb-6">
                            Questions fréquentes
                        </h2>
                        <div className="max-w-3xl space-y-3">
                            {article.faq.map((faq) => (
                                <details key={faq.question} className="glass-card p-4 group">
                                    <summary className="cursor-pointer list-none flex items-center justify-between font-semibold text-sm text-foreground">
                                        {faq.question}
                                        <Award className="w-4 h-4 text-muted-foreground group-open:rotate-180 transition-transform" />
                                    </summary>
                                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Related content */}
            <section className="section-padding">
                <div className="container-narrow mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Related formations */}
                        {relatedDomaineData.length > 0 && (
                            <div>
                                <h3 className="font-bold text-foreground mb-4">
                                    Formations associées
                                </h3>
                                <div className="space-y-2">
                                    {relatedDomaineData.map((d) => (
                                        <Link
                                            key={d.slug}
                                            href={`/formation/${d.slug}`}
                                            className="glass-card p-3 flex items-center justify-between group"
                                        >
                                            <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                                                Formation {d.name}
                                            </span>
                                            <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-accent" />
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Related organismes */}
                        {relatedOrganismeData.length > 0 && (
                            <div>
                                <h3 className="font-bold text-foreground mb-4">
                                    Organismes mentionnés
                                </h3>
                                <div className="space-y-2">
                                    {relatedOrganismeData.map((o) => (
                                        <Link
                                            key={o.slug}
                                            href={`/organisme/${o.slug}`}
                                            className="glass-card p-3 flex items-center justify-between group"
                                        >
                                            <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                                                Avis {o.name}
                                            </span>
                                            <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-accent" />
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Aide à la comparaison */}
            <section className="section-padding bg-accent" id="comparer">
                <div className="container-narrow mx-auto px-4">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl md:text-3xl font-extrabold text-accent-foreground mb-3">
                            Besoin d&apos;aide pour choisir votre formation ?
                        </h2>
                        <p className="text-accent-foreground/90 max-w-2xl mx-auto">
                            Comparez les organismes, leurs prix et leurs formats sans
                            transmettre vos coordonnées.
                        </p>
                    </div>
                    <ComparisonCta />
                </div>
            </section>
        </>
    );
}
