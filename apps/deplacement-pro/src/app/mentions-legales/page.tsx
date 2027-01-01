import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Identité de l’éditeur, hébergement, propriété intellectuelle, données personnelles et conditions d’utilisation de DeplacementPro.fr.",
  alternates: { canonical: "https://deplacement-pro.fr/mentions-legales" },
};

export default function MentionsLegalesPage() {
  return (
    <section className="section-padding">
      <div className="max-w-6xl mx-auto px-4">
        <div className="max-w-3xl mx-auto space-y-8">
          <h1 className="text-3xl font-extrabold font-heading text-foreground">
            Mentions légales
          </h1>

          <div>
            <h2 className="text-xl font-bold font-heading text-foreground mb-3">Éditeur du site</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              DeplacementPro.fr est édité par Yann LEPHAY, entrepreneur individuel.<br />
              SIRET : 899 650 204 00022<br />
              TVA intracommunautaire : FR23899650204<br />
              Adresse : 53 Avenue Charles de Gaulle, 57530 Courcelles-Chaussy, France<br />
              Directeur de la publication : Yann LEPHAY<br />
              Contact : info@yann-lephay.com
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold font-heading text-foreground mb-3">Hébergement</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Ce site est hébergé en Allemagne par netcup GmbH, Emmy-Noether-Straße 10,
              D-76131 Karlsruhe, Allemagne. Téléphone : +49 721 7540755-0.<br />
              Site web : https://www.netcup.com
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mt-2">
              Cloudflare agit comme réseau de diffusion de contenu (CDN) et service de
              protection du trafic ; il n&apos;est pas l&apos;hébergeur d&apos;origine.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold font-heading text-foreground mb-3">Propriété intellectuelle</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              L&apos;ensemble des contenus (textes, images, graphismes, logo, icônes) présents
              sur DeplacementPro.fr est protégé par le droit d&apos;auteur. Toute reproduction,
              représentation ou diffusion, en tout ou partie, sans autorisation préalable
              écrite est interdite.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold font-heading text-foreground mb-3">Liens d&apos;affiliation</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Des partenariats rémunérés financent certaines fiches et peuvent garantir
              une présence dans le comparatif, y compris dans la sélection principale et
              le Top 5. DeplacementPro.fr contient également des liens d&apos;affiliation
              susceptibles de générer une commission, sans surcoût pour l&apos;utilisateur.
              Nous gardons la responsabilité des évaluations, des verdicts et des limites
              signalées.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold font-heading text-foreground mb-3">Limitation de responsabilité</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Les informations publiées sur DeplacementPro.fr sont fournies à titre
              indicatif. Malgré tout le soin apporté à leur rédaction, nous ne pouvons
              garantir leur exactitude, exhaustivité ou actualité. DeplacementPro.fr
              ne saurait être tenu responsable des décisions prises sur la base de ces
              informations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
