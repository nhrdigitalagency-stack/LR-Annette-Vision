import annetteCream from '../assets/images/annette_portrait_cream.jpg';
import annetteRed from '../assets/images/annette_portrait_red.jpg';
import annetteOrigAloeVera from '../assets/images/annette_orig_aloe_vera.jpg';
import mindMasterImg from '../assets/images/mind_master_gold.jpg';
import zeitgardNanoImg from '../assets/images/zeitgard_nano_gold.jpg';
import parfumsBeImg from '../assets/images/parfums_be.jpg';
import parfumFamousImg from '../assets/images/parfum_famous_clean.jpg';
import parfumGloriousImg from '../assets/images/parfum_glorious_clean.jpg';
import gloriousElixirWomenImg from '../assets/images/glorious_elixir_women_clean.jpg';

const IMG_ALOE_PECHE = '/assets/aistudio/1_8d6d84ea.jpeg';
const IMG_ALOE_MIEL = '/assets/aistudio/2_61436535.jpeg';
const IMG_ALOE_SIVERA = '/assets/aistudio/3_57daf1a3.jpeg';
const IMG_ALOE_FREEDOM = '/assets/aistudio/4_4039ece7.jpeg';
const IMG_BODY_MISSION = '/assets/aistudio/5_c4e88555.jpeg';
const IMG_ALOE_VIA_BOX = '/assets/aistudio/7_4c6cd3c2.jpeg';
const IMG_ZEITGARD_PRO = '/assets/aistudio/WhatsApp_Image_2026-12-02_at_14.36.23_6f6a694d.jpeg';
const IMG_ALOE_VIA_GAMME = '/assets/aistudio/WhatsApp_Image_2026-12-02_at_14.36.26_ebd8c9ca.jpeg';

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

export const PARTNER_SHOWCASE = {
  image: annetteOrigAloeVera,
  alt: 'Annette Ndanga présentant les Drinking Gels Aloe Vera LR Health & Beauty',
};

export const HERO_PRODUCT_SLIDES = [
  {
    id: 'annette-aloe-gels',
    tabLabel: 'Annette · Aloe Vera',
    badge: 'La santé commence de l’intérieur · 90 ml / jour',
    title: 'Annette & les gels à boire Aloe Vera LR',
    description:
      'Coups de pouce pour votre bien-être : stabilisent, protègent, soutien hypoglycémique, prévention et plus d’énergie pour votre équilibre personnel.',
    image: annetteOrigAloeVera,
    alt: 'Annette Ndanga présentant les quatre Drinking Gels Aloe Vera LR Health & Beauty',
    whatsappPrompt:
      'Bonjour Annette, je souhaite découvrir les gels à boire Aloe Vera LR et connaître les tarifs.',
  },
  {
    id: 'annette-zeitgard-pro',
    tabLabel: 'Annette · Zeitgard Pro',
    badge: 'Technologie intelligente · 4 modules',
    title: 'Annette & Zeitgard Pro — Institut à domicile',
    description:
      'Découvrez une nouvelle technologie intelligente : un appareil et 4 modules de soins. Une routine de nettoyage pour une peau éclatante, votre institut de beauté à domicile.',
    image: IMG_ZEITGARD_PRO,
    alt: 'Annette Ndanga présentant l’appareil LR Zeitgard Pro avec ses 4 modules de soins visage et corps',
    whatsappPrompt:
      'Bonjour Annette, je souhaite connaître les détails et tarifs de l’appareil Zeitgard Pro et ses 4 modules.',
  },
  {
    id: 'annette-body-mission',
    tabLabel: 'Annette · Body Mission',
    badge: 'Programme minceur durable',
    title: 'Annette & LR Body Mission — Sans effet yo-yo',
    description:
      'Réveillez la beauté qui est en vous. Un programme optimal et efficace pour atteindre vos objectifs, sans effet yo-yo et facile d’utilisation pour une solution durable.',
    image: IMG_BODY_MISSION,
    alt: 'Annette Ndanga présentant le programme LR Body Mission pour l’équilibre et la perte de poids durable',
    whatsappPrompt:
      'Bonjour Annette, je souhaite démarrer le programme Body Mission LR et connaître le tarif.',
  },
  {
    id: 'aloe-via-gamme',
    tabLabel: 'Aloe Via Soins',
    badge: 'Corps · Visage · Mains',
    title: 'Gamme complète Aloe Via LR',
    description:
      'Les produits Aloe Vera pour encore plus d’efficacité au quotidien : des soins ciblés nécessaires chaque jour pour le corps, le visage et les mains.',
    image: IMG_ALOE_VIA_GAMME,
    alt: 'Collection complète des soins LR Aloe Via pour le corps, le visage et les mains',
    whatsappPrompt:
      'Bonjour Annette, je souhaite découvrir les soins quotidiens Aloe Via pour le corps, le visage et les mains.',
  },
];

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
    id: 'aloe-peche',
    name: 'Drinking Gel Aloe Vera Pêche',
    category: 'aloe-vera',
    categoryLabel: 'Gels à boire Aloe Vera',
    focusTag: '98 % Aloe Vera · Sans sucre ajouté',
    image: IMG_ALOE_PECHE,
    imageAspect: 'contain',
    shortPurpose:
      'Coups de pouce pour votre bien-être général : rôle protecteur, régulateur et nutritif. Stabilise, protège, soutien hypoglycémique, prévention et plus d’énergie.',
    composition: '98 % gel d’aloe vera · arôme pêche · sans sucre ajouté · adapté aux diabétiques',
    dosageOrUsage: 'Dose indiquée : 90 ml par jour (en complément d’une alimentation variée et équilibrée).',
    highlights: ['98 % aloe vera', 'Sans sucre ajouté', '90 ml / jour'],
    whatsappPrompt: 'Bonjour Annette, je souhaite connaître le prix du Drinking Gel Aloe Vera Pêche.',
  },
  {
    id: 'aloe-miel',
    name: 'Drinking Gel Aloe Vera Miel',
    category: 'aloe-vera',
    categoryLabel: 'Gels à boire Aloe Vera',
    focusTag: '90 % Aloe Vera + 9 % Miel',
    image: IMG_ALOE_MIEL,
    imageAspect: 'contain',
    shortPurpose:
      'Pour votre bien-être général : rôle protecteur, régulateur et nutritif au quotidien. Stabilise, protège, prévention et énergie pour votre équilibre personnel.',
    composition: '90 % gel pur d’aloe vera · 9 % miel de fleurs naturel (formule traditionnelle)',
    dosageOrUsage: 'Dose indiquée : 90 ml par jour, avant les repas.',
    highlights: ['90 % aloe vera', '9 % miel naturel', '90 ml / jour'],
    whatsappPrompt: 'Bonjour Annette, je souhaite connaître le prix et les conseils pour le Drinking Gel Aloe Vera Miel.',
  },
  {
    id: 'aloe-sivera',
    name: 'Drinking Gel Aloe Vera Sivera',
    category: 'aloe-vera',
    categoryLabel: 'Gels à boire Aloe Vera',
    focusTag: 'Circulation, os & tissus conjonctifs',
    image: IMG_ALOE_SIVERA,
    imageAspect: 'contain',
    shortPurpose:
      'Pensé pour la circulation sanguine, les os et les tissus conjonctifs : aide à l’absorption du calcium et soutient la résistance et l’élasticité des tissus.',
    composition: '90 % gel pur d’aloe vera · 7 % miel · 2 % extrait d’ortie naturelle',
    dosageOrUsage: 'Dose indiquée : 90 ml par jour en cure régulière.',
    highlights: ['Miel & ortie', 'Circulation & tissus', '90 ml / jour'],
    whatsappPrompt: 'Bonjour Annette, je souhaite connaître le prix du Drinking Gel Aloe Vera Sivera.',
  },
  {
    id: 'aloe-freedom',
    name: 'Drinking Gel Aloe Vera Freedom',
    category: 'aloe-vera',
    categoryLabel: 'Gels à boire Aloe Vera',
    focusTag: 'Motricité & liberté de mouvement',
    image: IMG_ALOE_FREEDOM,
    imageAspect: 'contain',
    shortPurpose:
      'Dédié à votre motricité et votre aisance physique : conçu pour accompagner articulations, ligaments, tendons et liberté des mouvements au quotidien.',
    composition: '88 % gel pur d’aloe vera · nutriments ciblés pour la mobilité et les articulations',
    dosageOrUsage: 'Dose indiquée : 90 ml par jour dans le cadre d’une routine régulière.',
    highlights: ['88 % aloe vera', 'Motricité & confort', '90 ml / jour'],
    whatsappPrompt: 'Bonjour Annette, je souhaite connaître le prix du Drinking Gel Aloe Vera Freedom.',
  },
  {
    id: 'zeitgard-soins',
    name: 'Zeitgard Pro — Appareil & 4 modules',
    category: 'soins',
    categoryLabel: 'Technologie intelligente LR',
    focusTag: 'Institut de beauté à domicile',
    image: IMG_ZEITGARD_PRO,
    imageAspect: 'contain',
    shortPurpose:
      'Découvrez une nouvelle technologie intelligente : un appareil et 4 modules de soins. Une routine de nettoyage pour une peau éclatante, votre institut de beauté à domicile.',
    composition: 'Appareil Zeitgard Pro + 4 embouts de soin · Body Cream · Cleansing Cream · Facial Toner',
    dosageOrUsage: 'Routine matin et soir avec accompagnement d’Annette pour prendre soin de votre peau.',
    highlights: ['1 appareil · 4 modules', 'Peau éclatante', 'Institut à domicile'],
    whatsappPrompt: 'Bonjour Annette, je souhaite connaître le tarif et les modules de l’appareil Zeitgard Pro.',
  },
  {
    id: 'aloe-via-gamme',
    name: 'Aloe Via — Gamme complète quotidienne',
    category: 'soins',
    categoryLabel: 'Soins Aloe Vera LR',
    focusTag: 'Corps, visage et mains',
    image: IMG_ALOE_VIA_GAMME,
    imageAspect: 'contain',
    shortPurpose:
      'Les produits Aloe Vera encore plus d’efficacité. Nécessaires au quotidien pour prendre soin du corps, du visage et des mains de toute la famille.',
    composition: 'Soins lavants, crèmes hydratantes, laits corps, soins visage et mains Aloe Via',
    dosageOrUsage: 'Annette vous oriente vers les soins adaptés à votre type de peau et vos habitudes.',
    highlights: ['Corps, visage & mains', 'Usage quotidien', 'Haute efficacité'],
    whatsappPrompt: 'Bonjour Annette, je veux découvrir la gamme complète Aloe Via corps, visage et mains.',
  },
  {
    id: 'aloe-via-soins',
    name: 'Aloe Via — Coffret d’urgence & soins ciblés',
    category: 'soins',
    categoryLabel: 'Soins essentiels Aloe Vera',
    focusTag: 'Concentrated · Emergency · Propolis',
    image: IMG_ALOE_VIA_BOX,
    imageAspect: 'contain',
    shortPurpose:
      'Les essentiels à garder toujours sous la main : hydratation intense, apaisement cutané et protection quotidienne pour le visage, le corps et les mains.',
    composition:
      'Concentrated Gel 90 % · Instant Emergency Spray 83 % · Protecting Propolis Cream 79 % · Emergency Cream Gel 15 %',
    dosageOrUsage: 'Application locale ou quotidienne sur peau propre pour hydrater, calmer et protéger.',
    highlights: ['90 % & 83 % aloe vera', 'Trousse essentielle', 'Peaux sensibles'],
    whatsappPrompt: 'Bonjour Annette, je souhaite connaître le prix du coffret Aloe Via (Spray, Gel Concentré, Propolis).',
  },
  {
    id: 'body-mission',
    name: 'Programme LR Body Mission',
    category: 'nutrition',
    categoryLabel: 'Minceur & Équilibre',
    focusTag: 'Sans effet yo-yo · Solution durable',
    image: IMG_BODY_MISSION,
    imageAspect: 'contain',
    shortPurpose:
      'Réveillez la beauté qui est en vous. Un programme optimal et efficace pour atteindre vos objectifs, sans effet yo-yo, facile d’utilisation pour une perte de poids durable.',
    composition: 'Shakes, soupes, thé Herbal Fasting, Pro Balance, Protein Power et suivi personnalisé',
    dosageOrUsage: 'Programme clé en main avec l’accompagnement continu d’Annette selon votre objectif.',
    highlights: ['Sans effet yo-yo', 'Facile d’utilisation', 'Perte de poids durable'],
    whatsappPrompt: 'Bonjour Annette, je souhaite démarrer le programme Body Mission et connaître les tarifs.',
  },
  {
    id: 'mind-master-gold',
    name: 'Mind Master Formula Gold',
    category: 'nutrition',
    categoryLabel: 'Vitalité & Performance',
    focusTag: 'Énergie & concentration',
    image: mindMasterImg,
    imageAspect: 'contain',
    shortPurpose:
      '80 ml par jour pour accompagner les journées exigeantes, la concentration et l’énergie mentale et physique au quotidien.',
    composition:
      '33 % aloe vera · curcuma · thé blanc · orange sanguine · citron · vitamines E, B12, D, K · fer & sélénium',
    dosageOrUsage: 'Dose indiquée : 80 ml par jour, de préférence après un repas.',
    highlights: ['Concentration', 'Énergie quotidienne', 'Micronutriments'],
    whatsappPrompt: 'Bonjour Annette, je souhaite connaître le prix et les informations sur Mind Master Gold.',
  },
  {
    id: 'zeitgard-nano-gold',
    name: 'Zeitgard Nano Gold',
    category: 'soins',
    categoryLabel: 'Soin visage avancé',
    focusTag: 'Jour, nuit & contour des yeux',
    image: zeitgardNanoImg,
    imageAspect: 'contain',
    shortPurpose:
      'Soin jour, nuit et crème contour des yeux 2-en-1 Nano Gold : une routine visage structurée alliant confort cutané et technologie Zeitgard.',
    composition: 'Soin de jour, soin de nuit et crème contour des yeux 2-en-1 Nano Gold LR',
    dosageOrUsage: 'Application quotidienne sur peau nettoyée selon les besoins de votre peau.',
    highlights: ['Soin jour & nuit', 'Contour des yeux', 'Texture soyeuse'],
    whatsappPrompt: 'Bonjour Annette, je veux connaître le prix du soin Zeitgard Nano Gold.',
  },
  {
    id: 'parfums-be',
    name: 'Collection Parfums BE',
    category: 'parfums',
    categoryLabel: 'Parfumerie LR',
    focusTag: 'Huit signatures olfactives',
    image: parfumsBeImg,
    imageAspect: 'contain',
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
      'Découverte des soins Zeitgard Pro, routines Aloe Vera du matin et réponses aux questions fréquentes en story.',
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
    description: 'Parcourez les produits réels LR ou lancez le guide rapide pour cibler votre objectif.',
  },
  {
    step: '02',
    title: 'Vous cliquez sur Prix sur WhatsApp',
    description: 'Votre message s’ouvre déjà pré-rempli avec le produit ou le programme choisi.',
  },
  {
    step: '03',
    title: 'Annette vous répond personnellement',
    description: 'Un échange humain, sans robot : elle écoute vos besoins et vérifie chaque détail avec vous.',
  },
  {
    step: '04',
    title: 'Création de compte & commande',
    description:
      'Elle vous confirme le tarif exact, puis vous créez votre compte client sur la boutique officielle LR pour commander et suivre votre colis.',
  },
  {
    step: '05',
    title: 'Client Privilégié ou Partenaire',
    description:
      'Selon vos envies, vous profitez des avantages client ou découvrez le modèle partenaire à votre rythme.',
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
    tabLabel: 'Gels à boire Aloe Vera',
    kicker: 'Rituel 01 · Coups de pouce bien-être',
    title: 'Stabilisent, protègent et redonnent de l’énergie au quotidien',
    summary:
      'Les gels à boire Aloe Vera sont de véritables coups de pouce pour votre bien-être : ils stabilisent, protègent, offrent un soutien hypoglycémique, agissent en prévention et apportent plus d’énergie pour votre équilibre personnel.',
    image: IMG_ALOE_PECHE,
    details: [
      { label: 'Pêche (98 % aloe vera)', text: 'Sans sucre ajouté, adapté aux diabétiques — bien-être général.' },
      { label: 'Miel (90 % aloe vera + 9 % miel)', text: 'Formule douce et traditionnelle — rôle protecteur et nutritif.' },
      { label: 'Sivera (90 % + miel + ortie)', text: 'Soutien de la circulation sanguine, des os et tissus conjonctifs.' },
      { label: 'Freedom (88 % aloe vera)', text: 'Dédié à la motricité, aux articulations et à la liberté de mouvement.' },
    ],
    note: 'Dose indiquée : 90 ml par jour pour chaque Drinking Gel. Suivez la notice et les recommandations.',
    ctaText: 'Choisir mon gel avec Annette',
    whatsappMessage: 'Bonjour Annette, pouvez-vous m’aider à choisir le Drinking Gel Aloe Vera adapté à mon quotidien ?',
  },
  {
    id: 'zeitgard-ritual',
    tabLabel: 'Zeitgard Pro (4 modules)',
    kicker: 'Rituel 02 · Technologie intelligente',
    title: 'Votre institut de beauté à domicile, en toute simplicité',
    summary:
      'Découvrez une nouvelle technologie intelligente : un appareil et 4 modules de soins. Une routine de nettoyage pour une peau éclatante — votre institut de beauté à domicile. Prenez soin de vous.',
    image: IMG_ZEITGARD_PRO,
    details: [
      { label: '1 appareil · 4 modules de soins', text: 'Nettoyage en profondeur, soin visage ciblé et complément corps.' },
      { label: 'Cleansing Cream & Facial Toner', text: 'Préparent et affinent le grain de peau pour un teint éclatant.' },
      { label: 'Body Cream Zeitgard', text: 'Lisse et améliore la souplesse cutanée au quotidien.' },
    ],
    note: 'Annette vous explique concrètement l’utilisation des 4 modules adaptés à votre type de peau.',
    ctaText: 'Demander le détail Zeitgard Pro',
    whatsappMessage: 'Bonjour Annette, je souhaite connaître le détail et le prix de l’appareil Zeitgard Pro et ses 4 modules.',
  },
  {
    id: 'body-mission-ritual',
    tabLabel: 'Body Mission',
    kicker: 'Rituel 03 · Perte de poids durable',
    title: 'Réveillez la beauté qui est en vous, sans effet yo-yo',
    summary:
      'Un programme optimal et efficace pour atteindre vos objectifs, sans effet yo-yo et facile d’utilisation. Ensemble, trouvons une solution durable pour votre perte de poids.',
    image: IMG_BODY_MISSION,
    details: [
      { label: 'Facile d’utilisation', text: 'Shakes, soupes, thés et Pro Balance simples à intégrer chaque jour.' },
      { label: 'Solution durable, sans effet yo-yo', text: 'Un rythme progressif et réaliste conçu pour tenir dans le temps.' },
      { label: 'Accompagnement par Annette', text: 'Suivi régulier et ajustements sur WhatsApp pour rester motivé(e).' },
    ],
    note: 'S’inscrit toujours dans le cadre d’une alimentation variée et équilibrée et d’un mode de vie sain.',
    ctaText: 'Démarrer Body Mission avec Annette',
    whatsappMessage: 'Bonjour Annette, je souhaite démarrer le programme Body Mission et connaître les tarifs.',
  },
  {
    id: 'aloe-via-ritual',
    tabLabel: 'Soins Aloe Via',
    kicker: 'Rituel 04 · Corps, visage et mains',
    title: 'Les produits Aloe Vera pour encore plus d’efficacité au quotidien',
    summary:
      'Nécessaires au quotidien pour prendre soin du corps, du visage et des mains : toute la gamme Aloe Via combine haute concentration en aloe vera et confort cutané immédiat.',
    image: IMG_ALOE_VIA_GAMME,
    details: [
      { label: 'Corps & hygiène quotidienne', text: 'Gels lavants doux, laits hydratants et soins protecteurs pour la famille.' },
      { label: 'Visage & soins ciblés', text: 'Crèmes jour/nuit, gel concentré 90 % et spray d’urgence 83 %.' },
      { label: 'Mains & zones sèches', text: 'Crème à la propolis 79 % et soins nourrissants haute tolérance.' },
    ],
    note: 'Demandez à Annette la sélection Aloe Via adaptée à votre peau et à vos besoins quotidiens.',
    ctaText: 'Découvrir les soins Aloe Via',
    whatsappMessage: 'Bonjour Annette, je veux connaître les tarifs des soins Aloe Via pour le corps, le visage et les mains.',
  },
];

export interface TestimonialItem {
  id: string;
  authorName: string;
  profileLabel: string;
  productRange: string;
  quote: string;
  highlightOutcome: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'retour-zeitgard',
    authorName: 'Clarisse M.',
    profileLabel: 'Cliente accompagnée · Routine visage',
    productRange: 'Zeitgard Pro & 4 modules',
    quote:
      'Annette a pris le temps de m’expliquer chaque module par message vocal avant ma commande. Ma routine du soir est devenue un vrai moment de détente à la maison, simple à suivre et très agréable sur la peau.',
    highlightOutcome: 'Routine institut à domicile',
  },
  {
    id: 'retour-aloe-peche',
    authorName: 'Jean-Paul D.',
    profileLabel: 'Client Privilégié · Bien-être quotidien',
    productRange: 'Drinking Gel Aloe Vera Pêche',
    quote:
      'J’hésitais entre plusieurs gels à boire. En discutant sur WhatsApp, Annette m’a orienté vers la formule Pêche sans sucre ajouté et m’a guidé étape par étape pour créer mon compte sur la boutique officielle LR.',
    highlightOutcome: 'Conseil ciblé & commande fluide',
  },
  {
    id: 'retour-body-mission',
    authorName: 'Nadia K.',
    profileLabel: 'Cliente accompagnée · Équilibre',
    productRange: 'Programme LR Body Mission',
    quote:
      'Ce qui fait la différence, c’est l’accompagnement humain. Les conseils pratiques d’Annette sur l’organisation des journées m’ont aidée à garder le cap sereinement, sans sensation de frustration.',
    highlightOutcome: 'Suivi régulier & rythme durable',
  },
  {
    id: 'retour-aloe-via',
    authorName: 'Sandrine T.',
    profileLabel: 'Cliente famille · Soins quotidiens',
    productRange: 'Gamme Aloe Via (Box & Soins)',
    quote:
      'Le coffret Aloe Via est toujours à portée de main chez nous, du spray d’urgence au gel concentré. Pouvoir poser une question rapide à Annette sur l’usage d’un soin est vraiment rassurant.',
    highlightOutcome: 'Essentiels famille à portée de main',
  },
];

