import annetteCream from '../assets/images/annette_portrait_cream.jpg';
import annetteRed from '../assets/images/annette_portrait_red.jpg';
import aloeHoney from '../assets/images/aloe_gel_honey_1796200088267.jpg';
import aloePeach from '../assets/images/aloe_gel_peach_1796200088420.jpg';
import aloeFreedom from '../assets/images/aloe_gel_freedom_1796200089657.jpg';
import aloeSivera from '../assets/images/aloe_gel_sivera_1796200089875.jpg';
import bodyMissionImg from '../assets/images/body_mission_lifestyle_1796200090721.jpg';
import mindMasterImg from '../assets/images/mind_master_gold.jpg';
import zeitgardSoinsImg from '../assets/images/zeitgard_soins.jpg';
import zeitgardNanoImg from '../assets/images/zeitgard_nano_gold.jpg';
import zeitgardFacialRitualImg from '../assets/images/zeitgard_facial_ritual_1796201443112.jpg';
import aloeViaSoinsImg from '../assets/images/aloe_via_soins.jpg';
import parfumsBeImg from '../assets/images/parfums_be.jpg';
import parfumFamousImg from '../assets/images/parfum_famous_clean.jpg';
import parfumGloriousImg from '../assets/images/parfum_glorious_clean.jpg';
import gloriousElixirWomenImg from '../assets/images/glorious_elixir_women_clean.jpg';
import partnerConsultationImg from '../assets/images/partner_wellness_consultation_1796201442780.jpg';
import socialStudioImg from '../assets/images/social_content_studio_1796201442118.jpg';
import contactAtelierImg from '../assets/images/contact_botanical_atelier_1796201443464.jpg';

export const BRAND_CONFIG = {
  brandName: 'LR Annette Vision',
  advisorName: 'Annette Ndanga',
  role: 'Distributrice indépendante LR Health & Beauty',
  mottoPrimary: 'La beauté commence par le bien-être.',
  mottoSecondary: 'Votre bien-être, notre priorité.',
  phoneDisplay: '+33 6 41 30 31 44',
  phoneHref: 'tel:+33641303144',
  whatsappNumber: '33641303144',
  email: 'ndangaannette@gmail.com',
  emailHref: 'mailto:ndangaannette@gmail.com',
  shopUrl: 'https://shop.lrworld.com/home?PHP=eDXyTLC%2FQzwoRiaeCrceag%3D%3D&casrnc=e1e69',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const STUDIO_VISUALS = {
  partnerConsultation: {
    image: partnerConsultationImg,
    alt: 'Consultation bien-être personnalisée autour d’un carnet de routine et de soins botaniques',
  },
  socialStudio: {
    image: socialStudioImg,
    alt: 'Atelier éditorial de présentation des soins à l’aloe vera et produits botaniques LR',
  },
  contactAtelier: {
    image: contactAtelierImg,
    alt: 'Espace bien-être serein avec feuilles d’aloe vera, eucalyptus et brume hydratante sur travertin',
  },
};

export const ANNETTE_PORTRAITS = [
  {
    id: 'aloe',
    label: 'Portrait officiel',
    caption: 'Annette Ndanga — Conseillère & distributrice indépendante LR',
    image: annetteRed,
    alt: 'Portrait d’Annette Ndanga en tenue traditionnelle lumineuse',
  },
  {
    id: 'conseil',
    label: 'Accompagnement',
    caption: 'Annette Ndanga — Écoute & conseil personnalisé bien-être',
    image: annetteCream,
    alt: 'Portrait d’Annette Ndanga en veste claire, conseillère indépendante LR Health & Beauty',
  },
];

export type ProductCategory = 'aloe-vera' | 'soins' | 'nutrition' | 'parfums';

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  focusTag: string;
  image: string;
  imageAspect?: 'cover' | 'contain';
  shortPurpose: string;
  composition: string;
  dosageOrUsage: string;
  highlights: string[];
  whatsappPrompt: string;
}

export const CATEGORY_FILTERS: { id: 'all' | ProductCategory; label: string }[] = [
  { id: 'all', label: 'Toute la sélection' },
  { id: 'aloe-vera', label: 'Aloe Vera' },
  { id: 'soins', label: 'Soins & Zeitgard' },
  { id: 'nutrition', label: 'Vitalité & Body Mission' },
  { id: 'parfums', label: 'Parfums' },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'aloe-miel',
    name: 'Aloe Vera Drinking Gel Miel',
    category: 'aloe-vera',
    categoryLabel: 'Aloe Vera à boire',
    focusTag: 'Formule douce et traditionnelle',
    image: aloeHoney,
    shortPurpose:
      "90 % d'aloe vera et 9 % de miel. Pour accompagner une routine bien-être générale tout en douceur au quotidien.",
    composition: '90 % gel pur d’aloe vera · 9 % miel de fleurs naturel',
    dosageOrUsage: 'Dose indiquée : 90 ml par jour (en complément d’une alimentation variée et équilibrée).',
    highlights: ['Routine quotidienne', 'Formule douce', 'Tradition et miel'],
    whatsappPrompt: 'Bonjour Annette, je souhaite connaître le prix et les conseils pour Aloe Vera Drinking Gel Miel.',
  },
  {
    id: 'aloe-peche',
    name: 'Aloe Vera Drinking Gel Pêche',
    category: 'aloe-vera',
    categoryLabel: 'Aloe Vera à boire',
    focusTag: 'Sans sucre ajouté · Goût pêche',
    image: aloePeach,
    shortPurpose:
      "98 % d'aloe vera sans sucre ajouté, avec une note fruitée légère pour intégrer facilement le rituel dans votre journée.",
    composition: '98 % gel pur d’aloe vera · arôme pêche · sans sucre ajouté',
    dosageOrUsage: 'Dose indiquée : 90 ml par jour, pur ou dilué selon vos préférences.',
    highlights: ['98 % aloe vera', 'Sans sucre ajouté', 'Saveur pêche'],
    whatsappPrompt: 'Bonjour Annette, je souhaite connaître le prix de Aloe Vera Drinking Gel Pêche.',
  },
  {
    id: 'aloe-freedom',
    name: 'Aloe Vera Drinking Gel Freedom',
    category: 'aloe-vera',
    categoryLabel: 'Aloe Vera à boire',
    focusTag: 'Confort & mobilité',
    image: aloeFreedom,
    shortPurpose:
      "88 % d'aloe vera. Pensé pour accompagner la mobilité et le confort articulaire au quotidien dans une routine équilibrée.",
    composition: '88 % gel pur d’aloe vera · nutriments ciblés pour le confort quotidien',
    dosageOrUsage: 'Dose indiquée : 90 ml par jour en cure régulière.',
    highlights: ['Mobilité', 'Confort au quotidien', 'Routine active'],
    whatsappPrompt: 'Bonjour Annette, je souhaite connaître le prix de Aloe Vera Drinking Gel Freedom.',
  },
  {
    id: 'aloe-sivera',
    name: 'Aloe Vera Drinking Gel Sivera',
    category: 'aloe-vera',
    categoryLabel: 'Aloe Vera à boire',
    focusTag: 'Miel & extrait d’ortie',
    image: aloeSivera,
    shortPurpose:
      "90 % d'aloe vera, 7 % de miel et 2 % d'extrait d'ortie. Une formule complète pour soutenir le bien-être général.",
    composition: '90 % gel pur d’aloe vera · 7 % miel · 2 % ortie',
    dosageOrUsage: 'Dose indiquée : 90 ml par jour, idéal le matin avant le repas.',
    highlights: ['Miel et ortie', 'Bien-être général', 'Rituel matinal'],
    whatsappPrompt: 'Bonjour Annette, je souhaite connaître le prix de Aloe Vera Drinking Gel Sivera.',
  },
  {
    id: 'mind-master-gold',
    name: 'Mind Master Gold',
    category: 'nutrition',
    categoryLabel: 'Vitalité & Concentration',
    focusTag: 'Journées intenses',
    image: mindMasterImg,
    imageAspect: 'contain',
    shortPurpose:
      "80 ml par jour pour accompagner les journées exigeantes, la concentration et l'énergie au quotidien.",
    composition:
      '33 % aloe vera · melon · thé blanc · orange sanguine · citron · curcuma · vitamines E, B12, D, K · fer & sélénium',
    dosageOrUsage: 'Dose indiquée : 80 ml par jour, de préférence après un repas.',
    highlights: ['Concentration', 'Énergie quotidienne', 'Micronutriments'],
    whatsappPrompt: 'Bonjour Annette, je souhaite connaître le prix et les informations sur Mind Master Gold.',
  },
  {
    id: 'zeitgard-soins',
    name: 'Zeitgard — Soins visage et corps',
    category: 'soins',
    categoryLabel: 'Cosmétique & Appareil',
    focusTag: 'Nettoyage doux & hydratation',
    image: zeitgardSoinsImg,
    shortPurpose:
      'Body Cream, Cleansing Cream, Facial Toner et appareil Zeitgard Pro pour structurer un rituel visage et corps complet.',
    composition: 'Gamme complète : Body Cream, Cleansing Cream, Facial Toner & technologie Zeitgard Pro',
    dosageOrUsage: 'Utilisation matin et soir selon votre type de peau, avec protocole personnalisé par Annette.',
    highlights: ['Nettoyage doux', 'Hydratation ciblée', 'Technologie Zeitgard'],
    whatsappPrompt: 'Bonjour Annette, je souhaite des conseils et le tarif pour la gamme Zeitgard.',
  },
  {
    id: 'zeitgard-nano-gold',
    name: 'Zeitgard Nano Gold',
    category: 'soins',
    categoryLabel: 'Cosmétique avancée',
    focusTag: 'Soin visage ciblé',
    image: zeitgardNanoImg,
    shortPurpose:
      'Soin jour, nuit et contour des yeux Nano Gold : une routine visage structurée alliant confort cutané et technologie Zeitgard.',
    composition: 'Soin de jour, soin de nuit et crème contour des yeux 2-en-1 Nano Gold',
    dosageOrUsage: 'Application quotidienne sur peau nettoyée selon les besoins de votre peau.',
    highlights: ['Soin jour & nuit', 'Contour des yeux', 'Texture soyeuse'],
    whatsappPrompt: 'Bonjour Annette, je veux connaître le prix du soin Zeitgard Nano Gold.',
  },
  {
    id: 'aloe-via-soins',
    name: 'Aloe Via — Soins quotidiens',
    category: 'soins',
    categoryLabel: 'Cosmétique Aloe Vera',
    focusTag: 'Hydratation & apaisement',
    image: aloeViaSoinsImg,
    shortPurpose:
      "Soins visage et corps à haute concentration en aloe vera : spray d'urgence, gel concentré et crème à la propolis.",
    composition: 'Concentré 90 % aloe vera, Emergency Spray 83 % aloe vera, Propolis Cream 79 % aloe vera',
    dosageOrUsage: 'Application locale ou quotidienne pour hydrater, apaiser et protéger la barrière cutanée.',
    highlights: ['Haute teneur aloe vera', 'Peaux sensibles', 'Toute la famille'],
    whatsappPrompt: 'Bonjour Annette, je souhaite connaître le prix des soins Aloe Via.',
  },
  {
    id: 'body-mission',
    name: 'Body Mission',
    category: 'nutrition',
    categoryLabel: 'Équilibre & Nutrition',
    focusTag: 'Routine pas à pas',
    image: bodyMissionImg,
    shortPurpose:
      "Gamme bien-être et routines alimentaires équilibrées pour construire un rythme qui vous ressemble, sans promesse irréaliste.",
    composition: 'Shakes, soupes, thés et accompagnement nutritionnel Body Mission',
    dosageOrUsage: 'Programme structuré et adaptable avec l’accompagnement humain d’Annette.',
    highlights: ['Routine équilibrée', 'Suivi bienveillant', 'Adapté à votre rythme'],
    whatsappPrompt: 'Bonjour Annette, je souhaite découvrir la gamme Body Mission et connaître les tarifs.',
  },
  {
    id: 'parfums-be',
    name: 'Collection Parfums BE',
    category: 'parfums',
    categoryLabel: 'Parfumerie LR',
    focusTag: 'Huit signatures olfactives',
    image: parfumsBeImg,
    shortPurpose:
      'Une collection expressive (Cheerful, Think Big, In Focus, Wild, Magical, Feel Shiny, Amaze, Into Jungle) selon votre humeur.',
    composition: 'Eaux de parfum de caractère disponibles en plusieurs facettes aromatiques',
    dosageOrUsage: 'Annette vous aide à cibler la fragrance adaptée à vos notes favorites.',
    highlights: ['Notes variées', 'Tenue soignée', 'Conseil olfactif'],
    whatsappPrompt: 'Bonjour Annette, je voudrais découvrir les Parfums BE et connaître leurs prix.',
  },
  {
    id: 'parfum-famous',
    name: 'Famous Elixir Men',
    category: 'parfums',
    categoryLabel: 'Parfumerie LR',
    focusTag: 'Élixir masculin',
    image: parfumFamousImg,
    shortPurpose:
      'Une composition boisée et épicée affirmée, pensée pour les amateurs de sillages élégants et structurés.',
    composition: 'Élixir masculin aux accords boisés, racines aromatiques et épices chaudes',
    dosageOrUsage: 'À découvrir avec Annette selon vos préférences olfactives.',
    highlights: ['Accords boisés', 'Sillage affirmé', 'Flacon signature'],
    whatsappPrompt: 'Bonjour Annette, je veux connaître le prix de Famous Elixir Men.',
  },
  {
    id: 'parfum-glorious',
    name: 'Glorious Elixir Men',
    category: 'parfums',
    categoryLabel: 'Parfumerie LR',
    focusTag: 'Iconic Elixirs',
    image: parfumGloriousImg,
    shortPurpose:
      'Un élixir intense mêlant cardamome fraîche, résine ambrée et bois profonds pour une présence raffinée.',
    composition: 'Notes de cardamome verte, accords ambrés et bois précieux',
    dosageOrUsage: 'Conseillé pour le soir ou les occasions marquantes.',
    highlights: ['Cardamome & ambre', 'Caractère intense', 'Conseil sur mesure'],
    whatsappPrompt: 'Bonjour Annette, je veux connaître le prix de Glorious Elixir Men.',
  },
  {
    id: 'glorious-elixir-women',
    name: 'Glorious Elixir Women',
    category: 'parfums',
    categoryLabel: 'Parfumerie LR',
    focusTag: 'Iconic Elixirs féminin',
    image: gloriousElixirWomenImg,
    shortPurpose:
      'Un bouquet floral lumineux relevé de baies roses et de notes dorées pour souligner votre présence au naturel.',
    composition: 'Fleurs blanches solaires, baies roses et fond chaleureux',
    dosageOrUsage: 'À vaporiser sur les points de pulsation ; conseil disponible sur WhatsApp.',
    highlights: ['Fleurs blanches', 'Baies roses', 'Élégance solaire'],
    whatsappPrompt: 'Bonjour Annette, je veux connaître le prix de Glorious Elixir Women.',
  },
];

export interface SocialProfile {
  id: 'linkedin' | 'instagram' | 'tiktok' | 'facebook' | 'youtube';
  name: string;
  handle: string;
  url: string;
  formatLabel: string;
  editorialFocus: string;
  ctaLabel: string;
}

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@annettendanga',
    url: 'https://www.instagram.com/annettendanga?knvt=ZzlsczQ2YW5mcmpp&utm_source=qr',
    formatLabel: 'Routines & visuels quotidiens',
    editorialFocus:
      'Découverte des soins Zeitgard, routines Aloe Vera du matin et réponses aux questions fréquentes en story.',
    ctaLabel: 'Suivre sur Instagram',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@annettendanga',
    url: 'https://www.tiktok.com/@annettendanga?_r=1&_t=ZG-9BciDrsj81h',
    formatLabel: 'Formats courts & démonstrations',
    editorialFocus:
      'Présentations dynamiques des produits phares LR, astuces pratiques et moments d’échange avec la communauté.',
    ctaLabel: 'Voir les vidéos TikTok',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@annettendanga5608',
    url: 'https://youtube.com/@annettendanga5608?si=XJ80R68DrdNEu-JF',
    formatLabel: 'Guides détaillés & présentations',
    editorialFocus:
      'Explications complètes des gammes Aloe Vera, Body Mission et témoignages de parcours au sein de LR.',
    ctaLabel: 'Explorer la chaîne YouTube',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'Annette Ndanga',
    url: 'https://www.facebook.com/share/1C9gozMMN4/?mibextid=wwXIfr',
    formatLabel: 'Actualités & communauté',
    editorialFocus:
      'Partages d’offres du moment, conseils bien-être accessibles et invitations aux sessions d’information.',
    ctaLabel: 'Rejoindre sur Facebook',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'Annette Ndanga',
    url: 'https://www.linkedin.com/in/annette-ndanga-990779253?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
    formatLabel: 'Parcours & opportunité Partenaire',
    editorialFocus:
      'Présentation professionnelle, développement d’équipe et accompagnement des futurs partenaires LR Health & Beauty.',
    ctaLabel: 'Se connecter sur LinkedIn',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Vous explorez les gammes',
    description: 'Parcourez la sélection ou lancez le diagnostic rapide pour repérer les soins adaptés à votre objectif.',
  },
  {
    step: '02',
    title: 'Vous cliquez sur Prix sur WhatsApp',
    description: 'Votre message s’ouvre déjà pré-rempli avec le produit ou la routine qui retient votre attention.',
  },
  {
    step: '03',
    title: 'Annette vous répond personnellement',
    description: 'Un échange humain, sans robot : elle écoute vos habitudes et vérifie chaque détail avec vous.',
  },
  {
    step: '04',
    title: 'Prix, disponibilité et commande',
    description: 'Elle vous confirme le tarif exact et vous guide vers la boutique officielle LR ou la solution la plus simple.',
  },
  {
    step: '05',
    title: 'Client Privilégié ou Partenaire',
    description: 'Selon vos envies, vous profitez des avantages client ou découvrez le modèle partenaire à votre rythme.',
  },
];

export interface RitualTabItem {
  id: string;
  tabLabel: string;
  kicker: string;
  title: string;
  summary: string;
  image: string;
  details: { label: string; text: string }[];
  note: string;
  ctaText: string;
  whatsappMessage: string;
}

export const RITUAL_TABS: RitualTabItem[] = [
  {
    id: 'aloe-ritual',
    tabLabel: 'Aloe Vera à boire',
    kicker: 'Rituel 01 · Vitalité interne',
    title: 'Quatre Drinking Gels pour accompagner votre quotidien',
    summary:
      "Chaque Drinking Gel LR répond à une préférence gustative ou à un objectif bien-être précis. Annette vous aide à choisir la formule adaptée à vos habitudes.",
    image: aloeHoney,
    details: [
      { label: 'Miel (90 % aloe vera + 9 % miel)', text: 'Formule douce et traditionnelle pour le bien-être général.' },
      { label: 'Pêche (98 % aloe vera)', text: 'Sans sucre ajouté, goût léger et fruité.' },
      { label: 'Freedom (88 % aloe vera)', text: 'Dédié au confort et à la mobilité au quotidien.' },
      { label: 'Sivera (90 % aloe vera + 7 % miel + 2 % ortie)', text: 'Routine quotidienne associant miel et ortie.' },
    ],
    note: 'Dose indiquée : 90 ml par jour pour chaque Drinking Gel. Suivez la notice et la dose indiquée.',
    ctaText: 'Choisir mon gel avec Annette',
    whatsappMessage: 'Bonjour Annette, pouvez-vous m’aider à choisir le Drinking Gel Aloe Vera le plus adapté à mon quotidien ?',
  },
  {
    id: 'zeitgard-ritual',
    tabLabel: 'Soins Zeitgard',
    kicker: 'Rituel 02 · Éclat du visage',
    title: 'Nettoyage doux, hydratation et technologie Zeitgard Pro',
    summary:
      "La beauté commence par le bien-être : des gestes simples, réguliers et adaptés à votre peau — sans surcharger votre salle de bain.",
    image: zeitgardFacialRitualImg,
    details: [
      { label: 'Cleansing Cream & Facial Toner', text: 'Préparent et apaisent l’épiderme matin et soir.' },
      { label: 'Appareil Zeitgard Pro', text: 'Complète les soins cosmétiques avec précision à la maison.' },
      { label: 'Nano Gold & Body Cream', text: 'Nourrissent la peau jour après jour pour plus de souplesse.' },
    ],
    note: 'Annette adapte les étapes selon la sensibilité de votre peau et le temps dont vous disposez.',
    ctaText: 'Demander le détail Zeitgard',
    whatsappMessage: 'Bonjour Annette, je souhaite connaître le détail de la routine visage Zeitgard.',
  },
  {
    id: 'body-mission-ritual',
    tabLabel: 'Body Mission',
    kicker: 'Rituel 03 · Équilibre alimentaire',
    title: 'Une routine structurée, réaliste et sans promesse excessive',
    summary:
      "Body Mission accompagne vos objectifs d'équilibre pas à pas. Annette vous présente la gamme concrètement pour bâtir un programme tenable sur la durée.",
    image: bodyMissionImg,
    details: [
      { label: 'Approche progressive', text: 'Des repas simples à intégrer dans un emploi du temps chargé.' },
      { label: 'Suivi humain régulier', text: 'Des points sur WhatsApp pour ajuster votre rythme sans pression.' },
      { label: 'Complémentarité', text: 'Associable selon vos besoins avec les thés ou le Pro Balance LR.' },
    ],
    note: 'S’inscrit toujours dans le cadre d’une alimentation variée et d’un mode de vie sain.',
    ctaText: 'Découvrir Body Mission sur WhatsApp',
    whatsappMessage: 'Bonjour Annette, je souhaite en savoir plus sur la gamme Body Mission et ses tarifs.',
  },
  {
    id: 'mind-master-ritual',
    tabLabel: 'Mind Master Gold',
    kicker: 'Rituel 04 · Journées intenses',
    title: 'Accompagner votre concentration et votre énergie au quotidien',
    summary:
      "80 ml par jour associant 33 % d'aloe vera, curcuma, thé blanc, melon, agrumes et un complexe ciblé de vitamines E, B12, D, K, fer et sélénium.",
    image: mindMasterImg,
    details: [
      { label: 'Apport ciblé (80 ml / jour)', text: 'Pratique pour les périodes de charge mentale ou de rythme soutenu.' },
      { label: 'Actifs végétaux & micronutriments', text: 'Curcuma, thé blanc, orange sanguine, citron, fer et sélénium.' },
      { label: 'Intégration simple', text: 'Une prise quotidienne à associer à une bonne hydratation.' },
    ],
    note: 'Les compléments alimentaires ne remplacent pas une alimentation variée et équilibrée.',
    ctaText: 'Demander le prix Mind Master Gold',
    whatsappMessage: 'Bonjour Annette, je veux connaître le prix et les détails de Mind Master Gold.',
  },
];
