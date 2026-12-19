import { SeoPageLayout, SeoSection } from "@/components/SeoPageLayout";
import { ArrowRight } from "lucide-react";

export default function ApplicationPhoto() {
  return (
    <SeoPageLayout
      path="/application-impression-photo"
      eyebrow="Application Android · de votre galerie au papier"
      title={
        <>
          Imprimez vos photos
          <br />
          <em>depuis votre téléphone.</em>
        </>
      }
      intro="Avec l’application PICON, préparez vos tirages photo au Togo depuis votre galerie : sélectionnez les images, choisissez les formats et vérifiez le cadrage avant de confirmer. Voici les étapes pour vous lancer."
      image="/media/picon-app-demo-poster_db3abc42.jpg"
      imageAlt="Écran réel de l’application mobile PICON pour la préparation d’une commande photo"
      imageCaption="Un écran réel de l’application PICON."
      phone
      faqs={[
        {
          question: "Où télécharger l’application officielle PICON ?",
          answer:
            "L’application Android PICON est disponible sur Google Play. Les boutons de cette page ouvrent sa fiche officielle, associée à l’identifiant com.photopicon.app.",
        },
        {
          question: "Comment charger mes photos dans PICON ?",
          answer:
            "Depuis l’application Android, sélectionnez les images dans votre galerie mobile. Privilégiez les fichiers d’origine et n’envoyez que des images pour lesquelles vous disposez des droits nécessaires.",
        },
        {
          question: "Puis-je ajuster le cadrage avant de commander ?",
          answer:
            "Oui. L’application propose un aperçu et un outil de recadrage avant validation. Vérifiez le résultat pour chaque image, en particulier lorsque ses proportions diffèrent de celles du papier choisi.",
        },
        {
          question: "Comment connaître les frais et modalités de livraison ?",
          answer:
            "Consultez les options proposées dans l’application pour votre commande. Les frais, la zone desservie et le récapitulatif sont à vérifier avant de confirmer ; ne supposez pas une livraison gratuite ou une couverture de toutes les localités.",
        },
      ]}
    >
      <SeoSection
        number="01"
        title="Installez PICON depuis sa fiche officielle."
      >
        <p>
          Ouvrez Google Play avec le bouton de cette page, puis installez PICON
          sur un appareil Android compatible. Les informations de compatibilité
          et la version disponible sont indiquées par Google Play.
        </p>
        <p>
          Le site web vous permet de découvrir l’offre. C’est l’application qui
          réunit les étapes de commande : galerie, formats, quantités, options
          et récapitulatif.
        </p>
      </SeoSection>
      <SeoSection
        number="02"
        title="Choisissez vos photos, puis leurs dimensions."
      >
        <p>
          Commencez par les images que vous souhaitez vraiment garder ou offrir.
          Sélectionnez-les dans votre galerie, puis indiquez le format et le
          nombre de tirages souhaités.
        </p>
        <p>
          Pour un album ou un cadre existant, mesurez l’emplacement avant de
          choisir. Un même fichier peut demander un cadrage différent selon le
          format retenu.
        </p>
        <a href="/tarifs-formats-photo" className="seo-text-link">
          Voir les formats et prix avant de choisir{" "}
          <ArrowRight size={17} aria-hidden="true" />
        </a>
      </SeoSection>
      <SeoSection
        number="03"
        title="Vérifiez l’aperçu, pas seulement la miniature."
      >
        <p>
          Utilisez la prévisualisation pour contrôler les bords de votre image.
          Si vous recadrez un portrait, veillez à conserver l’espace nécessaire
          autour du visage. Si le fichier est peu détaillé, envisagez un format
          plus petit.
        </p>
        <p>
          Une option de cadre peut être proposée selon les disponibilités. Les
          options et promotions applicables sont à consulter dans l’application
          ; elles ne sont pas automatiquement incluses avec chaque tirage.
        </p>
      </SeoSection>
      <SeoSection
        number="04"
        title="Relisez le récapitulatif avant de confirmer."
      >
        <ul className="seo-checklist">
          <li>Photos, formats et quantités sélectionnés.</li>
          <li>Cadrage de chaque image et options éventuelles.</li>
          <li>Coordonnées de réception et zone de livraison proposée.</li>
          <li>
            Total des tirages, frais de livraison et suppléments éventuels.
          </li>
          <li>Moyen de paiement et délai applicable à la commande.</li>
        </ul>
        <p>
          Les options standard ou express dépendent de l’offre proposée. Les
          délais publiés de 72 h ou 24 h restent indicatifs. Consultez les{" "}
          <a href="/cgu-cgv">CGU et CGV</a> pour les conditions de commande et
          la{" "}
          <a href="/politique-de-confidentialite">
            politique de confidentialité
          </a>{" "}
          pour le traitement des photos et données transmises.
        </p>
      </SeoSection>
      <SeoSection number="05" title="Le parcours en images, en 26 secondes.">
        <div className="seo-demo">
          <video
            controls
            playsInline
            preload="none"
            poster="/media/picon-app-demo-poster_db3abc42.jpg"
            aria-label="Démonstration vidéo de l’application PICON"
          >
            <source src="/media/picon-app-demo_7ff673fa.mp4" type="video/mp4" />
            Votre navigateur ne prend pas en charge cette vidéo. Les étapes sont
            décrites sur cette page.
          </video>
          <div>
            <h3>De la galerie au récapitulatif.</h3>
            <p>
              Cette démonstration vous donne un aperçu de l’application. Pour
              votre commande, fiez-vous aux formats, prix et options affichés
              dans la version installée sur votre téléphone.
            </p>
            <a href="/tirage-photo-togo" className="seo-text-link">
              Découvrir le service de tirage photo{" "}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </SeoSection>
    </SeoPageLayout>
  );
}
