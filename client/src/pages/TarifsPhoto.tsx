import { SeoPageLayout, SeoSection } from "@/components/SeoPageLayout";
import { formatXof, usePiconFormats } from "@/lib/formats";
import { ArrowRight } from "lucide-react";

export default function TarifsPhoto() {
  const formats = usePiconFormats();
  return (
    <SeoPageLayout
      path="/tarifs-formats-photo"
      eyebrow="Formats, dimensions et prix · francs CFA"
      title={
        <>
          Formats et tarifs photo.
          <br />
          <em>À vous de choisir.</em>
        </>
      }
      intro="Comparez les formats et tarifs des tirages photo PICON au Togo, des petites photos à glisser dans un album aux agrandissements à encadrer. Les prix ci-dessous sont indiqués par photo, en FCFA."
      image="/media/picon-mur-cadres-maison_c0fc7c1d.webp"
      imageAlt="Composition de cadres photo de plusieurs dimensions sur un mur de salon"
      imageCaption="Un format se choisit aussi pour la place qu’il occupera."
      faqs={[
        {
          question: "Quel est le prix d’un tirage photo 10 × 15 cm ?",
          answer: `Le format 10 × 15 cm est affiché à ${formatXof(formats.find(format => format.dimensions.replace(/\s/g, "").includes("10×15"))?.priceXof ?? 300)} par tirage dans la grille PICON. La livraison et les options complémentaires ne sont pas incluses dans ce tarif ; vérifiez le récapitulatif dans l’application avant validation.`,
        },
        {
          question: "Les prix affichés correspondent-ils à une seule photo ?",
          answer:
            "Oui, chaque prix de la grille correspond à un tirage au format indiqué. Le montant de votre commande dépend des quantités choisies, des éventuelles options et des frais de livraison indiqués dans l’application.",
        },
        {
          question: "Un cadre est-il inclus dans le prix du tirage ?",
          answer:
            "Non. Les cadres sont des options distinctes selon le format et la disponibilité. Vérifiez le prix de l’option proposée dans l’application avant confirmation.",
        },
        {
          question: "Quels moyens de paiement sont proposés ?",
          answer:
            "Les moyens publiés par PICON sont Mixx by Yas/T-Money, Flooz/Moov Money et la carte bancaire. Consultez les méthodes effectivement proposées pour votre commande dans l’application.",
        },
      ]}
    >
      <SeoSection
        number="01"
        title="Les tarifs des tirages photo PICON."
        id="grille-tarifs"
      >
        <p>
          Les dimensions sont exprimées en centimètres. La grille reprend les
          formats et prix publiés par PICON ; elle se met à jour depuis le
          catalogue du laboratoire lorsque celui-ci est accessible.
        </p>
        <div className="seo-table-wrap">
          <table className="seo-price-table">
            <caption>
              Formats photo et prix unitaires en FCFA — hors livraison et
              options.
            </caption>
            <thead>
              <tr>
                <th scope="col">Format en cm</th>
                <th scope="col">Catégorie</th>
                <th scope="col">Prix / photo</th>
              </tr>
            </thead>
            <tbody>
              {formats.map(format => (
                <tr key={format.id}>
                  <th scope="row">{format.dimensions || format.title}</th>
                  <td>{format.category}</td>
                  <td>{formatXof(format.priceXof)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="seo-small">
          Tarifs de référence : consultez le total et les éventuelles promotions
          dans l’application avant de confirmer. Un cadre, une livraison ou une
          option express ne sont pas automatiquement inclus.
        </p>
      </SeoSection>
      <SeoSection number="02" title="Quel format choisir pour votre photo ?">
        <div className="seo-choice-list">
          <article>
            <h3>Pour un album</h3>
            <p>
              Mesurez les pochettes ou l’espace disponible. Le 10 × 15 cm est un
              repère courant, mais une pochette prévue pour ce format ne
              convient pas nécessairement à un 13 × 18 cm.
            </p>
          </article>
          <article>
            <h3>Pour un cadre</h3>
            <p>
              Vérifiez les dimensions de l’image visible, pas seulement celles
              du cadre extérieur. Un passe-partout réduit l’ouverture disponible
              pour la photographie.
            </p>
          </article>
          <article>
            <h3>Pour un agrandissement</h3>
            <p>
              Partez d’un fichier net et suffisamment détaillé. Regardez l’image
              en zoom avant de choisir un grand format : les défauts peuvent
              devenir plus visibles quand le tirage s’agrandit.
            </p>
          </article>
        </div>
        <div className="seo-callout">
          <strong>Format papier et cadrage vont ensemble.</strong>
          <p>
            Le 10 × 15 et le 20 × 30 cm partagent les mêmes proportions.
            D’autres dimensions peuvent demander un recadrage différent :
            vérifiez l’aperçu pour chaque photo dans PICON.
          </p>
        </div>
      </SeoSection>
      <SeoSection
        number="03"
        title="Cadre, livraison : ce qui se vérifie en plus."
      >
        <p>
          Le prix du tirage ne correspond pas toujours au montant final de la
          commande. Un cadre dépend du format et de sa disponibilité ; les frais
          de livraison dépendent des modalités proposées pour votre adresse.
        </p>
        <p>
          Les options de commande standard ou express et leurs conditions sont
          précisées dans l’application. Les délais annoncés sur le site restent
          indicatifs ; ne choisissez pas une date de réception sans vérifier les
          conditions applicables.
        </p>
        <a href="/application-impression-photo" className="seo-text-link">
          Comprendre le récapitulatif de commande{" "}
          <ArrowRight size={17} aria-hidden="true" />
        </a>
      </SeoSection>
      <SeoSection
        number="04"
        title="Un format particulier ou un projet de plusieurs photos ?"
      >
        <p>
          Si la dimension recherchée n’apparaît pas dans la grille ou si vous
          hésitez sur un ensemble de cadres, contactez le laboratoire avant de
          passer commande. Une demande particulière nécessite une confirmation
          de faisabilité et de prix.
        </p>
        <p>
          <a href="mailto:infos@photopicon.com">infos@photopicon.com</a> ·{" "}
          <a href="tel:+22872683032">+228 72 68 30 32</a>
        </p>
        <a href="/tirage-photo-togo" className="seo-text-link">
          Découvrir le service de tirage PICON à Lomé{" "}
          <ArrowRight size={17} aria-hidden="true" />
        </a>
      </SeoSection>
    </SeoPageLayout>
  );
}
