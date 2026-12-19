import { SeoPageLayout, SeoSection } from "@/components/SeoPageLayout";
import { ArrowRight } from "lucide-react";

export default function TiragePhoto() {
  return (
    <SeoPageLayout
      path="/tirage-photo-togo"
      eyebrow="Laboratoire à Lomé · souvenirs sur papier"
      title={
        <>
          Le tirage photo au Togo,
          <br />
          <em>à hauteur de souvenir.</em>
        </>
      }
      intro="Un portrait de famille, une cérémonie, un moment de tous les jours : certaines photos méritent de quitter votre galerie. À Lomé, PICON prépare vos tirages photo à partir des images que vous choisissez dans son application Android."
      image="/media/picon-inspection-tirage_f61acdcc.webp"
      imageAlt="Vérification d’un tirage photo au laboratoire PICON"
      imageCaption="Du fichier numérique au tirage que l’on garde."
      faqs={[
        {
          question: "Où faire imprimer ses photos à Lomé ?",
          answer:
            "PICON est un laboratoire photo implanté à Lomé, au Togo. Vous pouvez préparer votre commande dans l’application Android : photos, formats, quantités et modalités de réception. Pour une question sur le laboratoire, contactez infos@photopicon.com.",
        },
        {
          question: "Peut-on commander directement sur ce site ?",
          answer:
            "Non. Ce site présente le service et les tarifs. Le choix des photos, les options, la validation et le paiement de votre commande se font dans l’application officielle PICON, disponible sur Google Play.",
        },
        {
          question: "La livraison est-elle disponible partout au Togo ?",
          answer:
            "Les zones desservies, les frais et les options de livraison sont à vérifier dans l’application avant validation. La présence du service au Togo ne signifie pas que toutes les localités sont automatiquement couvertes.",
        },
        {
          question: "Quels délais prévoir pour ses tirages ?",
          answer:
            "Les délais publiés sont indicatifs : 72 heures en standard et 24 heures en express lorsque cette option est disponible. Vérifiez les conditions applicables à votre commande dans l’application ; ces indications ne constituent pas une garantie de livraison à une date donnée.",
        },
      ]}
    >
      <SeoSection
        number="01"
        title="Tirage ou impression photo : du numérique au papier."
      >
        <p>
          Un tirage photo transforme un fichier de votre téléphone en une
          photographie sur papier. Vous choisissez l’image, sa dimension et sa
          quantité ; le laboratoire prend ensuite le relais pour préparer les
          impressions.
        </p>
        <p>
          À la différence d’une photo que l’on fait défiler sur un écran, un
          tirage se glisse dans un album, s’offre à un proche ou trouve sa place
          dans un cadre. PICON réunit ce choix de formats et le parcours de
          commande dans une application pensée pour votre téléphone.
        </p>
        <a href="/application-impression-photo" className="seo-text-link">
          Voir comment commander dans l’application{" "}
          <ArrowRight size={17} aria-hidden="true" />
        </a>
      </SeoSection>
      <SeoSection
        number="02"
        title="Un format pour chaque façon de garder vos photos."
      >
        <div className="seo-choice-list">
          <article>
            <h3>Albums et photos à partager</h3>
            <p>
              Les petits formats, comme le 10 × 15 cm, conviennent aux souvenirs
              à conserver ou à offrir. Mesurez votre album pour vérifier que la
              photo y trouvera sa place.
            </p>
          </article>
          <article>
            <h3>Portraits à encadrer</h3>
            <p>
              Pour un portrait posé sur un meuble ou accroché au mur, partez des
              dimensions de votre cadre. Les formats 20 × 25, 20 × 30 ou 24 × 30
              cm ne sont pas interchangeables.
            </p>
          </article>
          <article>
            <h3>Photos qui prennent de la place</h3>
            <p>
              Un agrandissement donne plus de présence à l’image. Vérifiez sa
              netteté et le cadrage avant de retenir un grand format, surtout si
              le fichier provient d’une messagerie.
            </p>
          </article>
        </div>
        <a href="/tarifs-formats-photo" className="seo-text-link">
          Comparer les 11 formats et leurs prix en FCFA{" "}
          <ArrowRight size={17} aria-hidden="true" />
        </a>
      </SeoSection>
      <SeoSection
        number="03"
        title="Trois vérifications avant d’envoyer votre photo."
      >
        <ol className="seo-numbered-list">
          <li>
            <strong>Retrouvez le fichier d’origine.</strong> Préférez l’image de
            votre galerie à une capture d’écran ou à une version compressée.
            Elle conserve généralement davantage de détails.
          </li>
          <li>
            <strong>Regardez les détails.</strong> Zoomez sur les visages et les
            zones importantes. Une photo déjà floue sur votre écran ne gagne pas
            en netteté simplement parce qu’elle est imprimée.
          </li>
          <li>
            <strong>Contrôlez les bords.</strong> Les proportions du fichier et
            celles du papier peuvent différer. Utilisez l’aperçu et le recadrage
            pour éviter de couper un visage ou un élément important.
          </li>
        </ol>
      </SeoSection>
      <SeoSection
        number="04"
        title="Un laboratoire à Lomé, un parcours depuis votre téléphone."
      >
        <p>
          Vous n’avez pas besoin de vous déplacer pour préparer votre commande :
          choisissez vos photos dans l’application, consultez les options
          disponibles, puis vérifiez les informations de réception.
        </p>
        <p>
          Les frais de livraison, les zones desservies et les éventuelles
          options express doivent être confirmés dans l’application. Pour une
          demande particulière ou une incertitude sur votre fichier, l’équipe
          PICON peut vous orienter avant validation.
        </p>
        <div className="seo-callout">
          <strong>Besoin d’un conseil ?</strong>
          <p>
            Appelez le <a href="tel:+22872683032">+228 72 68 30 32</a> ou
            écrivez à{" "}
            <a href="mailto:infos@photopicon.com">infos@photopicon.com</a>.
            Consultez aussi les{" "}
            <a href="/cgu-cgv">conditions de commande et de livraison</a>.
          </p>
        </div>
      </SeoSection>
    </SeoPageLayout>
  );
}
