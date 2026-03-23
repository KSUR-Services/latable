export type Locale = "en" | "fr";

export const translations = {
  en: {
    nav: {
      howItWorks: "How it works",
      features: "Features",
      pricing: "Pricing",
      faq: "FAQ",
      getStarted: "Get started",
    },
    hero: {
      badge: "Now available: limited launch price",
      headline: "Your restaurant deserves a website that works as hard as you do",
      headlineAccent: "Ready in 15 minutes. Just $49.",
      subheadline:
        "Stop losing customers to competitors with better websites. Get a professional, mobile-ready restaurant page with your menu, photos, and reservation form. One payment, no subscriptions.",
      ctaPrimary: "Build your website - $49",
      ctaSecondary: "See a live demo",
      badges: ["One-time payment", "Live in 15 min", "No tech skills needed"],
    },
    problem: {
      label: "The problem",
      headline: "Every day without a website, you lose customers",
      stats: [
        { value: "77%", label: "of diners check a restaurant's website before visiting" },
        { value: "60%", label: "won't visit if there's no website at all" },
        { value: "30%", label: "of restaurants still have no website" },
      ],
      description:
        "Your competitors have websites. Your customers expect one. But building a site is expensive, complicated, and time-consuming. Until now.",
    },
    solution: {
      label: "The solution",
      headline: "La Table: your restaurant online in minutes",
      points: [
        { title: "No tech skills required", description: "If you can type and upload photos, you can build your site." },
        { title: "No monthly fees", description: "One payment of $49. Your site is yours forever." },
        { title: "No waiting", description: "Go from sign-up to live website in under 15 minutes." },
      ],
    },
    howItWorks: {
      label: "How it works",
      headline: "Three simple steps to go live",
      steps: [
        {
          number: "01",
          title: "Sign up and pay",
          description: "One simple payment of $49. No subscriptions, no surprises. You get instant access to your dashboard.",
        },
        {
          number: "02",
          title: "Add your content",
          description: "Upload your menu, photos, hours, and contact info. Add a reservation form if you want. Simple drag-and-drop.",
        },
        {
          number: "03",
          title: "Go live",
          description: "Hit publish and share your link. Your restaurant now has a professional online presence.",
        },
      ],
    },
    demo: {
      label: "See it in action",
      headline: "This is what your customers will see",
      subtitle: "A real example of a restaurant page built with La Table",
      note: "Example restaurant page: your site will look just as good",
    },
    features: {
      label: "Features",
      headline: "Everything your restaurant needs online",
      subtitle: "No bloat, no complexity. Just the essentials, done beautifully.",
      items: [
        { title: "Single-page website", description: "Everything your customers need in one clean, scrollable page. No confusing navigation." },
        { title: "Menu display", description: "Showcase your dishes with descriptions and prices. Easy to update whenever your menu changes." },
        { title: "Photo gallery", description: "Let your food and ambiance do the talking. Upload your best photos and wow potential guests." },
        { title: "Reservation form", description: "Let customers request a table right from your page. You get notified by email instantly." },
        { title: "Mobile-friendly", description: "Most of your customers will visit on their phone. Your site looks perfect on every screen." },
        { title: "Lightning fast", description: "Your site loads in under a second. No heavy plugins, no bloat, just clean performance." },
      ],
    },
    socialProof: {
      label: "Trusted by restaurants",
      headline: "Restaurants love La Table",
      testimonials: [
        {
          quote: "I had my site live before the dinner rush. My regulars love being able to check the menu before they come in.",
          name: "Maria Santos",
          role: "Owner, Taqueria del Sol",
        },
        {
          quote: "We went from zero web presence to a professional site in 10 minutes. The reservation form alone has paid for itself.",
          name: "James Chen",
          role: "Chef-Owner, Jade Garden",
        },
        {
          quote: "Finally, something that just works. No monthly fees eating into our margins. Best $49 I've spent this year.",
          name: "Antoine Dupont",
          role: "Owner, Cafe Lyon",
        },
      ],
    },
    pricing: {
      label: "Pricing",
      headline: "Simple pricing, no surprises",
      subtitle: "Start free or go all-in. No hidden fees, ever.",
      free: {
        name: "Free",
        price: "$0",
        period: "forever",
        description: "Try La Table with a basic restaurant page. No credit card required.",
        cta: "Start for free",
        features: [
          "Basic single-page website",
          "Up to 10 menu items",
          "1 photo",
          "Contact info display",
          "Mobile-friendly design",
          "La Table branding",
        ],
        limitations: [
          "No reservation form",
          "No custom link",
          "No photo gallery",
        ],
      },
      pro: {
        name: "Pro",
        badge: "Most popular",
        price: "$49",
        period: "one-time payment",
        description: "Everything you need for a professional restaurant website.",
        cta: "Get your website now",
        features: [
          "Professional single-page website",
          "Unlimited menu items with categories",
          "Full photo gallery",
          "Reservation request form",
          "Mobile-optimized design",
          "Fast, reliable hosting included",
          "Custom link to share",
          "Edit anytime, it's yours",
        ],
      },
    },
    faq: {
      label: "FAQ",
      headline: "Common questions",
      items: [
        { q: "Do I need any technical skills?", a: "Not at all. If you can type and upload photos, you can build your website with La Table. We handle all the technical stuff: hosting, design, performance. You focus on your restaurant." },
        { q: "Is it really a one-time payment?", a: "Yes! $49 once and the website is yours. No monthly fees, no annual renewals, no hidden charges. Hosting is included at no extra cost." },
        { q: "Can I update my menu and photos later?", a: "Absolutely. You can log in and change your menu, photos, hours, or any other details whenever you want. It's your site." },
        { q: "Will my website work on phones?", a: "Yes. Every La Table website is fully responsive and looks beautiful on phones, tablets, and desktops. Since most restaurant searches happen on mobile, we optimize for that experience first." },
        { q: "What if I'm not satisfied?", a: "We offer a 100% money-back guarantee. If you're not happy with your website, reach out and we'll refund your payment, no questions asked." },
        { q: "Do I get my own domain name?", a: "Your site gets a clean link like yourrestaurant.latable.co that you can share anywhere. If you already own a custom domain, we can help you connect it." },
        { q: "How long does it take to set up?", a: "Most restaurant owners have their site live within 15 minutes. Just add your info, upload some photos, and publish." },
        { q: "What's included in the free plan?", a: "The free plan gives you a basic single-page website with up to 10 menu items, 1 photo, and contact info. Upgrade to Pro anytime for unlimited items, a photo gallery, reservation form, and your own custom link." },
      ],
    },
    finalCta: {
      headline: "Your restaurant deserves to be found online",
      subtitle: "Join the restaurants already using La Table. One payment, one beautiful website, zero headaches.",
      cta: "Get started for $49",
      ctaFree: "Or start for free",
    },
    footer: {
      tagline: "Beautiful websites for restaurants",
      email: "hello@latable.co",
    },
  },
  fr: {
    nav: {
      howItWorks: "Comment ca marche",
      features: "Fonctionnalites",
      pricing: "Tarifs",
      faq: "FAQ",
      getStarted: "Commencer",
    },
    hero: {
      badge: "Disponible maintenant : prix de lancement",
      headline: "Votre restaurant merite un site web qui travaille aussi dur que vous",
      headlineAccent: "Pret en 15 minutes. Seulement 49 $.",
      subheadline:
        "Arretez de perdre des clients face a des concurrents mieux presentes en ligne. Obtenez un site professionnel avec votre menu, photos et formulaire de reservation. Un seul paiement, sans abonnement.",
      ctaPrimary: "Creer votre site - 49 $",
      ctaSecondary: "Voir la demo",
      badges: ["Paiement unique", "En ligne en 15 min", "Aucune competence technique"],
    },
    problem: {
      label: "Le probleme",
      headline: "Chaque jour sans site web, vous perdez des clients",
      stats: [
        { value: "77%", label: "des clients consultent le site d'un restaurant avant de s'y rendre" },
        { value: "60%", label: "ne viendront pas s'il n'y a pas de site web" },
        { value: "30%", label: "des restaurants n'ont toujours pas de site" },
      ],
      description:
        "Vos concurrents ont des sites web. Vos clients en attendent un. Mais creer un site est cher, complique et chronophage. Jusqu'a maintenant.",
    },
    solution: {
      label: "La solution",
      headline: "La Table : votre restaurant en ligne en minutes",
      points: [
        { title: "Aucune competence technique", description: "Si vous savez taper et telecharger des photos, vous pouvez creer votre site." },
        { title: "Pas de frais mensuels", description: "Un paiement unique de 49 $. Votre site vous appartient pour toujours." },
        { title: "Pas d'attente", description: "De l'inscription a la mise en ligne en moins de 15 minutes." },
      ],
    },
    howItWorks: {
      label: "Comment ca marche",
      headline: "Trois etapes simples pour etre en ligne",
      steps: [
        {
          number: "01",
          title: "Inscrivez-vous et payez",
          description: "Un paiement simple de 49 $. Pas d'abonnement, pas de surprise. Acces immediat a votre tableau de bord.",
        },
        {
          number: "02",
          title: "Ajoutez votre contenu",
          description: "Telechargez votre menu, vos photos, horaires et coordonnees. Ajoutez un formulaire de reservation si vous le souhaitez.",
        },
        {
          number: "03",
          title: "Publiez",
          description: "Cliquez sur publier et partagez votre lien. Votre restaurant a desormais une presence professionnelle en ligne.",
        },
      ],
    },
    demo: {
      label: "Voyez par vous-meme",
      headline: "Voici ce que vos clients verront",
      subtitle: "Un exemple reel de page restaurant creee avec La Table",
      note: "Exemple de page restaurant : votre site sera tout aussi beau",
    },
    features: {
      label: "Fonctionnalites",
      headline: "Tout ce dont votre restaurant a besoin en ligne",
      subtitle: "Pas de superflu, pas de complexite. L'essentiel, magnifiquement realise.",
      items: [
        { title: "Site mono-page", description: "Tout ce dont vos clients ont besoin sur une page claire et simple. Navigation intuitive." },
        { title: "Affichage du menu", description: "Presentez vos plats avec descriptions et prix. Facile a mettre a jour a chaque changement." },
        { title: "Galerie photos", description: "Laissez vos plats et votre ambiance parler d'eux-memes. Impressionnez vos futurs clients." },
        { title: "Formulaire de reservation", description: "Permettez aux clients de reserver directement depuis votre page. Notification par email instantanee." },
        { title: "Adapte au mobile", description: "La plupart de vos clients visiteront depuis leur telephone. Votre site est parfait sur tous les ecrans." },
        { title: "Ultra rapide", description: "Votre site se charge en moins d'une seconde. Pas de plugins lourds, des performances optimales." },
      ],
    },
    socialProof: {
      label: "Approuve par les restaurants",
      headline: "Les restaurants adorent La Table",
      testimonials: [
        {
          quote: "Mon site etait en ligne avant le service du soir. Mes habitues adorent pouvoir consulter le menu avant de venir.",
          name: "Maria Santos",
          role: "Proprietaire, Taqueria del Sol",
        },
        {
          quote: "On est passe de zero presence en ligne a un site professionnel en 10 minutes. Le formulaire de reservation s'est rentabilise tout seul.",
          name: "James Chen",
          role: "Chef-Proprietaire, Jade Garden",
        },
        {
          quote: "Enfin quelque chose qui marche. Pas de frais mensuels qui grignottent nos marges. Les meilleurs 49 $ depenses cette annee.",
          name: "Antoine Dupont",
          role: "Proprietaire, Cafe Lyon",
        },
      ],
    },
    pricing: {
      label: "Tarifs",
      headline: "Tarifs simples, sans surprise",
      subtitle: "Commencez gratuitement ou passez au Pro. Aucun frais cache.",
      free: {
        name: "Gratuit",
        price: "0 $",
        period: "pour toujours",
        description: "Essayez La Table avec une page restaurant basique. Sans carte bancaire.",
        cta: "Commencer gratuitement",
        features: [
          "Site mono-page basique",
          "Jusqu'a 10 plats au menu",
          "1 photo",
          "Affichage des coordonnees",
          "Design adapte au mobile",
          "Branding La Table",
        ],
        limitations: [
          "Pas de formulaire de reservation",
          "Pas de lien personnalise",
          "Pas de galerie photos",
        ],
      },
      pro: {
        name: "Pro",
        badge: "Le plus populaire",
        price: "49 $",
        period: "paiement unique",
        description: "Tout ce qu'il faut pour un site restaurant professionnel.",
        cta: "Obtenir votre site",
        features: [
          "Site mono-page professionnel",
          "Plats illimites avec categories",
          "Galerie photos complete",
          "Formulaire de reservation",
          "Design optimise mobile",
          "Hebergement rapide et fiable inclus",
          "Lien personnalise a partager",
          "Modifiable a tout moment",
        ],
      },
    },
    faq: {
      label: "FAQ",
      headline: "Questions frequentes",
      items: [
        { q: "Ai-je besoin de competences techniques ?", a: "Pas du tout. Si vous savez taper et telecharger des photos, vous pouvez creer votre site avec La Table. On s'occupe de tout le technique : hebergement, design, performance." },
        { q: "C'est vraiment un paiement unique ?", a: "Oui ! 49 $ une seule fois et le site est a vous. Pas de frais mensuels, pas de renouvellement annuel, pas de frais caches. L'hebergement est inclus." },
        { q: "Puis-je modifier mon menu et mes photos plus tard ?", a: "Absolument. Connectez-vous et modifiez menu, photos, horaires ou tout autre detail quand vous voulez. C'est votre site." },
        { q: "Mon site fonctionnera-t-il sur telephone ?", a: "Oui. Chaque site La Table est entierement responsive et s'affiche parfaitement sur telephones, tablettes et ordinateurs." },
        { q: "Et si je ne suis pas satisfait ?", a: "Nous offrons une garantie satisfait ou rembourse a 100%. Si vous n'etes pas content, contactez-nous et nous vous rembourserons, sans questions." },
        { q: "Ai-je mon propre nom de domaine ?", a: "Votre site recoit un lien type votrerestaurant.latable.co que vous pouvez partager partout. Si vous avez deja un domaine, on peut vous aider a le connecter." },
        { q: "Combien de temps faut-il pour configurer ?", a: "La plupart des restaurateurs ont leur site en ligne en 15 minutes. Ajoutez vos infos, telechargez des photos et publiez." },
        { q: "Qu'est-ce qui est inclus dans le plan gratuit ?", a: "Le plan gratuit vous donne un site basique avec jusqu'a 10 plats, 1 photo et vos coordonnees. Passez au Pro a tout moment pour des plats illimites, une galerie, un formulaire de reservation et votre propre lien." },
      ],
    },
    finalCta: {
      headline: "Votre restaurant merite d'etre trouve en ligne",
      subtitle: "Rejoignez les restaurants qui utilisent deja La Table. Un paiement, un beau site, zero tracas.",
      cta: "Commencer pour 49 $",
      ctaFree: "Ou commencer gratuitement",
    },
    footer: {
      tagline: "De beaux sites web pour restaurants",
      email: "hello@latable.co",
    },
  },
} as const;

/* eslint-disable @typescript-eslint/no-explicit-any */
export type Translations = typeof translations.en extends infer T ? { [K in keyof T]: T[K] } : never;

// Helper to get translations for a locale without literal type issues
export function getTranslations(locale: Locale): Translations {
  return translations[locale] as any;
}
