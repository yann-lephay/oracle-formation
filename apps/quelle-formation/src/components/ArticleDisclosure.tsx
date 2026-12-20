import Link from "next/link";

export function ArticleDisclosure() {
  return (
    <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
      Ce site est financé en partie par des partenariats commerciaux avec certains organismes. Nos analyses et recommandations restent sous notre responsabilité éditoriale.{" "}
      <Link href="/methodologie" className="underline">En savoir plus</Link>
    </p>
  );
}
