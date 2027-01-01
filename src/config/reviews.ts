/**
 * Avis Google affichés sur l'accueil, recopiés mot pour mot depuis la fiche Google
 * (siteConfig.googleBusinessUrl). Ne rien corriger ni embellir, fautes comprises.
 *
 * Pour les mettre à jour : remplacer `items`, puis `rating`, `count` et `checkedOn`.
 * Si GOOGLE_PLACES_API_KEY est configurée, les avis de l'API remplacent ceux-ci.
 */
export const manualReviews = {
  rating: 4.9,
  count: 22,
  /** Date du relevé, affichée à côté de la note */
  checkedOn: "1er janvier 2027",
  items: [
    {
      author: "Avrora",
      rating: 5,
      date: "Novembre 2026",
      text: "Remplacement d'une chaudière fioul par une PAC.\n\nTravaux bien réalisés equipe au top et le suivi ainsi que l'accompagnement de Élie et Charly est impeccable.\n\nJe recommande.",
    },
    {
      author: "Layla H.",
      rating: 5,
      date: "Décembre 2026",
      text: "Étant jeune propriétaire, j’ai fait appel à ARTIZEN pour me conseiller sur mes travaux. Aujourd’hui, mon isolation thermique par l’extérieur est réalisée ainsi que l’installation de ma pompe à chaleur. Bon accompagnement. Je recommande.",
    },
    {
      author: "Patrice B.",
      rating: 5,
      date: "Novembre 2026",
      text: "Nous sommes pleinement satisfaits de l'isolation par l’extérieur de notre débarras.\nMerci à l’ensemble de l’équipe d’Artizen Habitat pour l'excellente communication du début à la fin de notre projet, pour votre réactivité et pour l’efficacité de l'équipe d'ouvriers qui est intervenue. Merci également pour votre suivi du chantier tout au long des travaux qui nous rassure beaucoup en tant que client.\nRavis d’avoir pu réaliser ce projet grâce à vous, nous allons pouvoir passer l'hiver au chaud et l'été au frais 🙂.\nBonne continuation à Artizen Habitat.",
    },
    {
      author: "Alain M.",
      rating: 5,
      date: "Novembre 2026",
      text: "Très satisfait de la clim réversible. J'ai été super bien accompagné. Les poseurs étaient très sympathique. Je recommande",
    },
    {
      author: "Laura P.",
      rating: 5,
      date: "Octobre 2026",
      text: "J'ai fait appel a cette entreprise pour l'isolation extérieure de ma maison. Je recommande les yeux fermés : prestation de qualité, réactivité et professionnalisme sont au RDV.",
    },
    {
      author: "Océane D.",
      rating: 5,
      date: "Décembre 2026",
      text: "Très satisfait de l’entreprise ! Travail sérieux et une équipe professionnelle . Les travaux ont été réalisés à la perfection, avec de bons conseils et un résultat à la hauteur de mes attentes. Je recommande sans hésitation !",
    },
  ],
};
