/**
 * Contenu des pages services. Chaque service génère une page /services/[slug]
 * optimisée SEO (Service + FAQPage + BreadcrumbList en JSON-LD).
 * Adaptez les textes à vos vraies prestations : un contenu unique et précis
 * est ce qui fait la différence sur Google.
 */
export type ServiceIcon = "home" | "layout" | "bath" | "kitchen" | "paint" | "wall" | "pump" | "snow" | "roof" | "facade";

export type ServiceCategory = "energie" | "interieur";

export type Service = {
  slug: string;
  /** "energie" = cœur de métier RGE, mis en avant partout ; "interieur" = travaux complémentaires */
  category: ServiceCategory;
  /** Accroche courte affichée sur la carte (ex: "Jusqu'à 3× moins de consommation") */
  highlight?: string;
  /** Aides potentiellement mobilisables (affichées avec la mention « sous conditions ») */
  aides?: string[];
  title: string;
  /** Titre SEO (≤ 42 caractères : « | Artizen Habitat » est ajouté, Google coupe vers 60) */
  metaTitle: string;
  /** Titre H1 de la page, plus explicite que `title` (défaut : `title`) */
  h1?: string;
  /** Meta description (≤ 160 caractères) */
  metaDescription: string;
  icon: ServiceIcon;
  /** Photo d'illustration (public/images) */
  image: string;
  excerpt: string;
  intro: string[];
  prestations: string[];
  benefits: { title: string; text: string }[];
  faq: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    category: "energie",
    slug: "pompe-a-chaleur",
    title: "Pompe à chaleur",
    highlight: "Air/eau et air/air",
    metaTitle: "Installation pompe à chaleur RGE",
    h1: "Installation de pompe à chaleur",
    metaDescription:
      "Installation de pompe à chaleur air/eau et air/air par une entreprise certifiée RGE : étude, dimensionnement, pose et mise en service. Aides possibles sous conditions.",
    icon: "pump",
    image: "/images/service-pompe-a-chaleur.jpg",
    excerpt:
      "Remplacez votre chaudière fioul ou gaz par une pompe à chaleur performante, dimensionnée pour votre logement.",
    intro: [
      "La pompe à chaleur capte les calories présentes dans l'air extérieur pour chauffer votre logement et, selon les modèles, produire votre eau chaude. Pour un kilowattheure d'électricité consommé, elle restitue plusieurs kilowattheures de chaleur : c'est l'une des solutions les plus efficaces pour réduire durablement votre facture de chauffage.",
      "Entreprise certifiée RGE, Artizen Habitat réalise l'étude de votre logement, dimensionne l'équipement au plus juste, installe et met en service votre pompe à chaleur. Une installation par un professionnel RGE est indispensable pour prétendre aux aides publiques.",
    ],
    prestations: [
      "Visite technique et étude des besoins de chauffage",
      "Dimensionnement de la pompe à chaleur",
      "Pompe à chaleur air/eau (remplacement de chaudière)",
      "Pompe à chaleur air/air (mono ou multi-split)",
      "Raccordement au circuit de chauffage et à l'eau chaude sanitaire",
      "Mise en service, réglages et prise en main",
      "Contrat d'entretien",
    ],
    benefits: [
      { title: "Factures en baisse", text: "Une énergie largement renouvelable, puisée dans l'air extérieur." },
      { title: "Installation RGE", text: "Condition indispensable pour bénéficier des aides de l'État." },
      { title: "Confort toute l'année", text: "Chaleur homogène l'hiver ; certains modèles rafraîchissent l'été." },
    ],
    aides: ["MaPrimeRénov'", "Certificats d'économies d'énergie (CEE)", "Éco-prêt à taux zéro", "TVA à taux réduit"],
    faq: [
      {
        q: "Quelle différence entre une pompe à chaleur air/eau et air/air ?",
        a: "La pompe à chaleur air/eau alimente vos radiateurs ou votre plancher chauffant, et peut produire l'eau chaude : elle remplace une chaudière. La pompe à chaleur air/air diffuse de l'air chaud (et souvent frais) par des unités murales : c'est une climatisation réversible.",
      },
      {
        q: "Quelles aides pour installer une pompe à chaleur ?",
        a: "Selon l'équipement, vos revenus et votre logement, vous pouvez prétendre à MaPrimeRénov', aux primes CEE, à l'éco-prêt à taux zéro et à une TVA réduite. Les pompes à chaleur air/air sont moins aidées que les modèles air/eau. Dans tous les cas, l'installation doit être réalisée par une entreprise RGE.",
      },
      {
        q: "Une pompe à chaleur doit-elle être entretenue ?",
        a: "Oui. L'entretien est obligatoire tous les deux ans pour les pompes à chaleur de 4 à 70 kW. Un entretien régulier préserve aussi les performances et la durée de vie de l'appareil.",
      },
      {
        q: "Ma maison est-elle adaptée à une pompe à chaleur ?",
        a: "La plupart des logements le sont, mais l'isolation, les émetteurs (radiateurs, plancher) et le climat comptent. C'est l'objet de notre visite technique : nous vous disons franchement si la pompe à chaleur est pertinente, et s'il faut d'abord isoler.",
      },
    ],
  },
  {
    category: "energie",
    slug: "climatisation",
    title: "Climatisation réversible",
    highlight: "Rafraîchir l'été, chauffer l'hiver",
    metaTitle: "Climatisation réversible",
    h1: "Installation de climatisation réversible",
    metaDescription:
      "Installation de climatisation réversible mono-split, multi-split ou gainable par un professionnel. Fraîcheur l'été, chauffage économique l'hiver. Devis gratuit.",
    icon: "snow",
    image: "/images/service-climatisation.jpg",
    excerpt:
      "Une climatisation réversible discrète et silencieuse, pour rafraîchir l'été et chauffer à moindre coût l'hiver.",
    intro: [
      "La climatisation réversible est une pompe à chaleur air/air : en été elle rafraîchit et déshumidifie votre intérieur, en hiver elle chauffe avec un rendement bien supérieur à des radiateurs électriques classiques.",
      "Nous vous conseillons sur la solution la plus adaptée — mono-split pour une pièce, multi-split pour plusieurs, gainable pour une diffusion invisible — puis nous l'installons dans le respect de la réglementation sur les fluides frigorigènes.",
    ],
    prestations: [
      "Étude des pièces à climatiser et dimensionnement",
      "Climatisation mono-split",
      "Climatisation multi-split",
      "Climatisation gainable",
      "Pose du groupe extérieur et passage des liaisons",
      "Mise en service et entretien",
    ],
    benefits: [
      { title: "2 en 1", text: "Fraîcheur l'été et chauffage économique l'hiver." },
      { title: "Discrétion", text: "Unités silencieuses, implantation soignée des équipements." },
      { title: "Conseil", text: "Le bon type d'appareil et la bonne puissance pour chaque pièce." },
    ],
    aides: ["Certificats d'économies d'énergie (CEE)", "TVA à taux réduit"],
    faq: [
      {
        q: "Une climatisation réversible peut-elle chauffer toute la maison ?",
        a: "Oui, si elle est correctement dimensionnée et que le logement est bien isolé. Pour remplacer une chaudière et produire l'eau chaude, une pompe à chaleur air/eau est généralement plus adaptée.",
      },
      {
        q: "La climatisation est-elle aidée ?",
        a: "Les aides sont plus limitées que pour une pompe à chaleur air/eau : MaPrimeRénov' ne finance pas les pompes à chaleur air/air. Selon votre situation, une prime CEE ou une TVA réduite peut s'appliquer. Nous vous indiquons ce qui concerne votre projet.",
      },
      {
        q: "Faut-il une autorisation pour installer le groupe extérieur ?",
        a: "En copropriété, l'accord de la copropriété est généralement nécessaire, et certaines communes encadrent l'aspect des façades. Nous vérifions ces points avec vous avant l'installation.",
      },
    ],
  },
  {
    category: "energie",
    slug: "isolation-des-combles",
    title: "Isolation des combles",
    highlight: "Jusqu'à 30 % des pertes de chaleur",
    metaTitle: "Isolation des combles RGE",
    h1: "Isolation des combles perdus et aménagés",
    metaDescription:
      "Isolation des combles perdus par soufflage et des combles aménagés (rampants) par une entreprise RGE. Moins de pertes de chaleur, aides possibles sous conditions.",
    icon: "roof",
    image: "/images/service-isolation-combles.jpg",
    excerpt:
      "Le toit est la première source de déperditions : isoler vos combles est le geste le plus rentable.",
    intro: [
      "Selon l'ADEME, jusqu'à 25 à 30 % de la chaleur d'une maison non isolée s'échappe par le toit. Isoler les combles est donc souvent le premier chantier à mener : rapide, efficace, et vite rentabilisé.",
      "Artizen Habitat, certifiée RGE, isole vos combles perdus par soufflage d'isolant ou vos combles aménagés sous rampants, avec des épaisseurs conformes aux exigences des aides à la rénovation énergétique.",
    ],
    prestations: [
      "Diagnostic des combles et de l'isolation existante",
      "Isolation des combles perdus par soufflage",
      "Isolation des combles aménagés (rampants)",
      "Isolation du plancher des combles",
      "Pose de pare-vapeur et traitement de l'étanchéité à l'air",
      "Repérage et protection des conduits et spots",
    ],
    benefits: [
      { title: "Rentabilité", text: "L'un des travaux d'isolation au meilleur rapport coût / économies." },
      { title: "Chantier rapide", text: "Des combles perdus isolés généralement en une journée." },
      { title: "Confort d'été", text: "Une maison moins chaude sous le toit lors des fortes chaleurs." },
    ],
    aides: ["MaPrimeRénov'", "Certificats d'économies d'énergie (CEE)", "Éco-prêt à taux zéro", "TVA à taux réduit"],
    faq: [
      {
        q: "Quelle épaisseur d'isolant faut-il ?",
        a: "On raisonne en résistance thermique (R). Les aides exigent couramment R ≥ 7 m².K/W pour les combles perdus et R ≥ 6 pour les rampants. L'épaisseur correspondante dépend de l'isolant choisi.",
      },
      {
        q: "Combien de temps durent les travaux ?",
        a: "L'isolation de combles perdus par soufflage se fait généralement en une journée. L'isolation de combles aménagés demande plus de temps, selon la surface et les finitions.",
      },
      {
        q: "Peut-on isoler des combles déjà isolés ?",
        a: "Oui. Si l'isolant existant est tassé, abîmé ou insuffisant, nous le complétons ou le remplaçons après diagnostic.",
      },
    ],
  },
  {
    category: "energie",
    slug: "isolation-thermique-exterieur",
    title: "Isolation thermique par l'extérieur (ITE)",
    highlight: "Isoler sans perdre de surface",
    metaTitle: "Isolation par l'extérieur (ITE)",
    h1: "Isolation thermique par l'extérieur (ITE)",
    metaDescription:
      "Isolation thermique par l'extérieur (ITE) par une entreprise certifiée RGE : isolant sous enduit ou bardage, suppression des ponts thermiques et façade neuve. Aides sous conditions.",
    icon: "facade",
    image: "/images/service-ite.jpg",
    excerpt:
      "Isolez vos murs par l'extérieur : aucune surface perdue, ponts thermiques traités et façade entièrement rénovée.",
    intro: [
      "Les murs représentent une part importante des déperditions d'une maison. L'isolation thermique par l'extérieur (ITE) enveloppe le bâtiment d'un manteau isolant continu, recouvert d'un enduit ou d'un bardage.",
      "Avantage décisif : vous ne perdez aucun mètre carré habitable, les travaux se déroulent sans toucher à votre intérieur, et votre façade est rénovée dans le même temps. Notre certification RGE vous ouvre l'accès aux aides publiques.",
    ],
    prestations: [
      "Diagnostic de la façade et du support",
      "Accompagnement pour la déclaration préalable de travaux",
      "Pose d'isolant (polystyrène, laine de roche, fibre de bois…)",
      "Finition sous enduit ou sous bardage",
      "Traitement des points singuliers : tableaux, appuis, rives",
      "Échafaudage et protection des abords",
    ],
    benefits: [
      { title: "Zéro surface perdue", text: "L'isolation se fait côté extérieur, votre intérieur reste intact." },
      { title: "Ponts thermiques traités", text: "Une enveloppe continue, plus performante qu'une isolation intérieure." },
      { title: "Façade neuve", text: "Isolation et ravalement réalisés en une seule opération." },
    ],
    aides: ["MaPrimeRénov'", "Certificats d'économies d'énergie (CEE)", "Éco-prêt à taux zéro", "TVA à taux réduit"],
    faq: [
      {
        q: "Faut-il une autorisation pour une ITE ?",
        a: "Oui, l'ITE modifie l'aspect extérieur : une déclaration préalable de travaux en mairie est généralement nécessaire, et le PLU peut imposer des règles (couleur, épaisseur). Nous vous accompagnons dans cette démarche.",
      },
      {
        q: "Quelle performance viser ?",
        a: "Les aides exigent couramment une résistance thermique R ≥ 3,7 m².K/W pour les murs. Le choix de l'isolant dépend aussi du support, de l'exposition et du rendu souhaité.",
      },
      {
        q: "Combien de temps dure un chantier d'ITE ?",
        a: "Comptez généralement quelques semaines pour une maison individuelle, selon la surface, les finitions et la météo. Un planning précis est fourni avec le devis.",
      },
    ],
  },
  {
    category: "energie",
    slug: "ravalement-de-facade",
    title: "Ravalement de façade",
    highlight: "Protéger et valoriser",
    metaTitle: "Ravalement de façade et enduit",
    h1: "Ravalement de façade",
    metaDescription:
      "Ravalement de façade : nettoyage, traitement des fissures, enduit, peinture et imperméabilisation. Possibilité de coupler avec une isolation par l'extérieur (ITE).",
    icon: "facade",
    image: "/images/service-ravalement-facade.jpg",
    excerpt:
      "Nettoyage, réparation des fissures, enduit et peinture : une façade saine, protégée et remise à neuf.",
    intro: [
      "La façade protège votre maison des intempéries. Avec le temps, elle se salit, se fissure et perd son imperméabilité : un ravalement restaure sa fonction protectrice et redonne de la valeur à votre bien.",
      "Bon à savoir : lors d'un ravalement important, la réglementation peut imposer d'isoler la façade, sauf exceptions. C'est l'occasion d'étudier une isolation thermique par l'extérieur, réalisée en même temps.",
    ],
    prestations: [
      "Diagnostic de l'état de la façade",
      "Nettoyage, démoussage et traitement anti-mousse",
      "Réparation des fissures et reprise des enduits",
      "Enduit de façade et peinture",
      "Imperméabilisation et hydrofuge",
      "Option : ravalement avec isolation par l'extérieur",
    ],
    benefits: [
      { title: "Protection", text: "Une façade étanche qui protège durablement la maçonnerie." },
      { title: "Valorisation", text: "Un bien plus attractif, à la revente comme à la location." },
      { title: "Économies", text: "Couplé à une ITE, le ravalement devient un investissement énergétique." },
    ],
    aides: ["Aides possibles si couplé à une isolation (ITE)"],
    faq: [
      {
        q: "Le ravalement est-il obligatoire ?",
        a: "Le propriétaire doit maintenir sa façade en bon état. Certaines communes imposent un ravalement périodique (souvent tous les 10 ans) et peuvent adresser une injonction.",
      },
      {
        q: "Faut-il isoler lors d'un ravalement ?",
        a: "Depuis 2017, lors de travaux de ravalement importants, l'isolation de la façade peut être obligatoire, sauf impossibilité technique, juridique ou disproportion économique. Nous étudions avec vous l'option ITE.",
      },
      {
        q: "Le ravalement est-il soumis à autorisation ?",
        a: "Une déclaration préalable en mairie est souvent requise, en particulier en cas de changement d'aspect ou dans un secteur protégé.",
      },
    ],
  },
  {
    category: "interieur",
    slug: "renovation-interieure",
    title: "Rénovation intérieure",
    metaTitle: "Rénovation intérieure clé en main",
    metaDescription:
      "Rénovation intérieure de maison et d'appartement : démolition, plâtrerie, sols, peinture, finitions. Un seul interlocuteur et un devis gratuit et détaillé.",
    icon: "home",
    image: "/images/service-renovation-interieure.jpg",
    excerpt:
      "Rénovation complète ou partielle de votre maison ou appartement, de la démolition aux finitions.",
    intro: [
      "Vous souhaitez redonner vie à un logement ancien, moderniser votre intérieur ou adapter votre maison à une nouvelle vie de famille ? Artizen Habitat prend en charge votre rénovation intérieure de A à Z.",
      "Nous coordonnons l'ensemble des corps de métier pour vous offrir un chantier fluide, propre et livré dans les délais, avec un interlocuteur unique du premier rendez-vous à la réception des travaux.",
    ],
    prestations: [
      "Démolition et évacuation des gravats",
      "Redistribution des pièces et création de cloisons",
      "Plâtrerie, faux plafonds et isolation",
      "Pose de sols : parquet, carrelage, PVC",
      "Peinture et revêtements muraux",
      "Menuiseries intérieures et finitions",
    ],
    benefits: [
      { title: "Interlocuteur unique", text: "Un seul contact pour coordonner tous les corps de métier." },
      { title: "Devis détaillé", text: "Un chiffrage clair, poste par poste, sans surprise." },
      { title: "Chantier propre", text: "Protection des zones de vie et nettoyage en fin de chantier." },
    ],
    faq: [
      {
        q: "Combien de temps dure une rénovation intérieure ?",
        a: "Cela dépend de la surface et de l'ampleur des travaux : de quelques jours pour une pièce à plusieurs semaines pour un logement complet. Un planning précis est fourni avec le devis.",
      },
      {
        q: "Peut-on habiter le logement pendant les travaux ?",
        a: "Souvent oui, en organisant le chantier pièce par pièce. Nous en discutons lors de la visite technique pour limiter la gêne au quotidien.",
      },
      {
        q: "Le devis est-il gratuit ?",
        a: "Oui, la visite et le devis sont gratuits et sans engagement.",
      },
    ],
  },
  {
    category: "interieur",
    slug: "amenagement-interieur",
    title: "Aménagement intérieur",
    metaTitle: "Aménagement intérieur sur mesure",
    metaDescription:
      "Aménagement intérieur sur mesure : dressing, placards, rangements, cloisons, aménagement de combles. Optimisez chaque mètre carré de votre habitat.",
    icon: "layout",
    image: "/images/service-amenagement-interieur.jpg",
    excerpt:
      "Dressings, placards, rangements et cloisons sur mesure pour optimiser chaque mètre carré.",
    intro: [
      "Un intérieur bien aménagé, c'est plus d'espace, plus de confort et plus de valeur pour votre bien. Nous concevons et réalisons des aménagements sur mesure adaptés à votre mode de vie.",
      "Création d'un dressing, optimisation d'une entrée, aménagement de combles ou d'un sous-sol : chaque projet est pensé avec vous, dans le respect de votre budget.",
    ],
    prestations: [
      "Dressings et placards sur mesure",
      "Rangements intégrés et bibliothèques",
      "Création de cloisons et de verrières",
      "Aménagement de combles et sous-sols",
      "Création d'un bureau ou d'une chambre supplémentaire",
    ],
    benefits: [
      { title: "Sur mesure", text: "Des solutions adaptées à vos dimensions et à vos usages." },
      { title: "Gain de place", text: "Chaque recoin est exploité intelligemment." },
      { title: "Valorisation", text: "Un bien mieux agencé est un bien qui prend de la valeur." },
    ],
    faq: [
      {
        q: "Peut-on aménager des combles en pièce à vivre ?",
        a: "Oui, si la hauteur sous plafond et la structure le permettent. Nous vérifions la faisabilité lors de la visite et vous accompagnons sur l'isolation et les démarches éventuelles.",
      },
      {
        q: "Proposez-vous des verrières d'intérieur ?",
        a: "Oui, la verrière est idéale pour séparer un espace tout en conservant la lumière naturelle.",
      },
    ],
  },
  {
    category: "interieur",
    slug: "renovation-salle-de-bain",
    title: "Rénovation de salle de bain",
    metaTitle: "Rénovation de salle de bain",
    metaDescription:
      "Rénovation de salle de bain : douche à l'italienne, remplacement de baignoire, carrelage, meuble vasque, accessibilité PMR. Devis gratuit et travaux soignés.",
    icon: "bath",
    image: "/images/service-salle-de-bain.jpg",
    excerpt:
      "Douche à l'italienne, carrelage, meuble vasque : une salle de bain moderne, pratique et durable.",
    intro: [
      "La salle de bain est l'une des pièces les plus techniques de la maison. Étanchéité, évacuations, ventilation : chaque détail compte pour un résultat beau et durable.",
      "Nous rénovons votre salle de bain clé en main, de la dépose de l'existant jusqu'aux derniers joints, avec des matériaux choisis avec vous.",
    ],
    prestations: [
      "Dépose de l'ancienne salle de bain",
      "Création de douche à l'italienne",
      "Remplacement baignoire par douche",
      "Pose de carrelage et faïence",
      "Installation de meuble vasque et WC suspendu",
      "Adaptation PMR et salle de bain senior",
    ],
    benefits: [
      { title: "Étanchéité maîtrisée", text: "Des systèmes d'étanchéité adaptés aux pièces humides." },
      { title: "Clé en main", text: "Plomberie, carrelage, électricité et finitions coordonnés." },
      { title: "Accessibilité", text: "Des solutions sécurisées pour tous les âges." },
    ],
    faq: [
      {
        q: "Combien de temps dure la rénovation d'une salle de bain ?",
        a: "En général entre une et trois semaines selon la surface et les travaux de plomberie à prévoir.",
      },
      {
        q: "Peut-on remplacer une baignoire par une douche à l'italienne ?",
        a: "Oui, c'est l'une de nos demandes les plus fréquentes. La faisabilité dépend notamment de l'évacuation, que nous vérifions lors de la visite.",
      },
    ],
  },
  {
    category: "interieur",
    slug: "renovation-cuisine",
    title: "Rénovation de cuisine",
    metaTitle: "Rénovation et pose de cuisine",
    metaDescription:
      "Rénovation de cuisine : dépose, pose de cuisine équipée, crédence, plan de travail, sols et peinture. Une cuisine fonctionnelle et à votre image.",
    icon: "kitchen",
    image: "/images/service-cuisine.jpg",
    excerpt:
      "Pose de cuisine équipée, crédence, plan de travail et finitions pour une cuisine à votre image.",
    intro: [
      "Pièce de vie par excellence, la cuisine doit être à la fois pratique, agréable et facile à entretenir. Nous vous accompagnons pour repenser son agencement et la rénover entièrement.",
      "Nous prenons en charge la préparation des supports, les raccordements et la pose, pour une cuisine prête à l'emploi.",
    ],
    prestations: [
      "Dépose de l'ancienne cuisine",
      "Pose de cuisine équipée",
      "Crédence et plan de travail",
      "Ouverture de cuisine sur le séjour",
      "Sols, murs et peinture",
    ],
    benefits: [
      { title: "Agencement pensé", text: "Une circulation fluide et des rangements optimisés." },
      { title: "Pose soignée", text: "Des ajustements précis et des finitions nettes." },
      { title: "Coordination", text: "Plomberie, électricité et pose gérées ensemble." },
    ],
    faq: [
      {
        q: "Posez-vous des cuisines achetées en magasin ?",
        a: "Oui, nous pouvons poser une cuisine que vous avez achetée, ou vous accompagner dans le choix des éléments.",
      },
      {
        q: "Peut-on ouvrir la cuisine sur le salon ?",
        a: "Oui, sous réserve de vérifier si le mur est porteur. Nous étudions la faisabilité et les solutions adaptées.",
      },
    ],
  },
  {
    category: "interieur",
    slug: "peinture-revetements",
    title: "Peinture & revêtements",
    metaTitle: "Peinture et revêtements",
    metaDescription:
      "Peinture intérieure, papier peint, enduits décoratifs, pose de parquet, carrelage et sols souples. Des finitions impeccables pour un intérieur rafraîchi.",
    icon: "paint",
    image: "/images/service-peinture-revetements.jpg",
    excerpt:
      "Peinture, papier peint, parquet, carrelage, sols souples : des finitions impeccables.",
    intro: [
      "Une peinture refaite ou un nouveau sol suffisent souvent à transformer complètement une pièce. Encore faut-il une préparation des supports irréprochable.",
      "Nous réalisons vos travaux de peinture et de revêtements avec des produits de qualité, pour un rendu net et durable.",
    ],
    prestations: [
      "Préparation des supports (rebouchage, ponçage, enduits)",
      "Peinture murs, plafonds et boiseries",
      "Pose de papier peint et toile de verre",
      "Pose de parquet, stratifié et sols PVC",
      "Pose de carrelage sol et mur",
    ],
    benefits: [
      { title: "Préparation soignée", text: "La clé d'une peinture qui dure dans le temps." },
      { title: "Produits de qualité", text: "Des peintures adaptées à chaque pièce." },
      { title: "Respect des lieux", text: "Protection du mobilier et des sols pendant le chantier." },
    ],
    faq: [
      {
        q: "Faut-il vider la pièce avant les travaux de peinture ?",
        a: "Ce n'est pas toujours nécessaire : nous protégeons et déplaçons le mobilier si besoin.",
      },
      {
        q: "Quel sol choisir pour une pièce humide ?",
        a: "Le carrelage et certains sols vinyles sont parfaitement adaptés. Nous vous conseillons selon l'usage et votre budget.",
      },
    ],
  },
  {
    category: "interieur",
    slug: "platrerie-isolation",
    title: "Plâtrerie & isolation",
    metaTitle: "Plâtrerie et faux plafonds",
    metaDescription:
      "Plâtrerie et isolation intérieure : cloisons, doublages, faux plafonds, isolation des murs et combles. Plus de confort et moins de dépenses d'énergie.",
    icon: "wall",
    image: "/images/service-platrerie-isolation.jpg",
    excerpt:
      "Cloisons, doublages, faux plafonds et isolation pour plus de confort et d'économies.",
    intro: [
      "Bien isoler son logement, c'est gagner en confort thermique et acoustique tout en réduisant ses factures d'énergie.",
      "Nous réalisons vos travaux de plâtrerie et d'isolation intérieure : cloisons, doublages isolants, faux plafonds et isolation des combles.",
    ],
    prestations: [
      "Cloisons en plaques de plâtre",
      "Doublage isolant des murs",
      "Faux plafonds et plafonds suspendus",
      "Isolation des combles",
      "Isolation phonique",
    ],
    benefits: [
      { title: "Confort thermique", text: "Moins de déperditions, plus de confort été comme hiver." },
      { title: "Confort acoustique", text: "Des pièces plus calmes grâce à l'isolation phonique." },
      { title: "Économies", text: "Une isolation efficace réduit durablement vos factures." },
    ],
    faq: [
      {
        q: "L'isolation intérieure réduit-elle la surface habitable ?",
        a: "Légèrement, de quelques centimètres selon l'isolant choisi. Nous vous proposons des solutions performantes et peu épaisses si nécessaire.",
      },
      {
        q: "Peut-on bénéficier d'aides pour l'isolation ?",
        a: "Certains travaux d'isolation peuvent être éligibles à des aides selon votre situation et les conditions en vigueur. Renseignez-vous auprès de France Rénov' avant de signer votre devis.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const energyServices = services.filter((s) => s.category === "energie");
export const interiorServices = services.filter((s) => s.category === "interieur");
