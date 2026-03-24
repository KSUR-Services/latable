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
      badge: "Offre de lancement a prix reduit",
      headline: "Votre restaurant merite un site a la hauteur de votre cuisine",
      headlineAccent: "Pret en 15 minutes. 49 $ une seule fois.",
      subheadline:
        "Vos clients vous cherchent en ligne. Offrez-leur un site pro avec votre carte, vos photos et un formulaire de reservation. Un seul paiement, zero abonnement.",
      ctaPrimary: "Creer mon site - 49 $",
      ctaSecondary: "Voir un exemple",
      badges: ["Paiement unique", "En ligne en 15 min", "Zero competence technique"],
    },
    problem: {
      label: "Le constat",
      headline: "Sans site web, vous perdez des clients chaque jour",
      stats: [
        { value: "77%", label: "des clients consultent le site d'un restaurant avant d'y aller" },
        { value: "60%", label: "renoncent a venir s'il n'y a pas de site" },
        { value: "30%", label: "des restaurants n'ont toujours pas de site web" },
      ],
      description:
        "Vos concurrents sont en ligne. Vos clients s'y attendent. Mais creer un site, c'est cher, complique et ca prend du temps. C'etait vrai. Avant La Table.",
    },
    solution: {
      label: "La solution",
      headline: "La Table : votre restaurant en ligne en quelques minutes",
      points: [
        { title: "Aucune competence technique", description: "Vous savez taper au clavier et choisir une photo ? Vous savez creer votre site." },
        { title: "Zero frais recurrents", description: "49 $ une fois. Votre site vous appartient, point final." },
        { title: "Immediat", description: "De l'inscription a la mise en ligne : moins de 15 minutes." },
      ],
    },
    howItWorks: {
      label: "Comment ca marche",
      headline: "Trois etapes et c'est en ligne",
      steps: [
        {
          number: "01",
          title: "Inscrivez-vous",
          description: "Un paiement unique de 49 $. Pas d'abonnement, pas de mauvaise surprise. Acces immediat a votre espace.",
        },
        {
          number: "02",
          title: "Ajoutez votre contenu",
          description: "Importez votre carte, vos photos, vos horaires et vos coordonnees. Un formulaire de reservation en option. Tout se fait en glisser-deposer.",
        },
        {
          number: "03",
          title: "Publiez",
          description: "Un clic pour mettre en ligne. Partagez votre lien et accueillez vos nouveaux clients.",
        },
      ],
    },
    demo: {
      label: "Voyez par vous-meme",
      headline: "Voici ce que vos clients decouvriront",
      subtitle: "Un exemple concret de site cree avec La Table",
      note: "Exemple de site restaurant : le votre sera tout aussi reussi",
    },
    features: {
      label: "Fonctionnalites",
      headline: "Tout ce qu'il faut pour briller en ligne",
      subtitle: "L'essentiel, sans le superflu. Chaque fonctionnalite a sa raison d'etre.",
      items: [
        { title: "Site mono-page", description: "Toutes les infos sur une seule page claire et fluide. Vos clients trouvent tout en un coup d'oeil." },
        { title: "Carte des plats", description: "Mettez en valeur vos creations avec descriptions et prix. Mise a jour en quelques clics." },
        { title: "Galerie photos", description: "Vos plats et votre ambiance parlent d'eux-memes. Publiez vos plus belles photos et seduisez vos futurs convives." },
        { title: "Formulaire de reservation", description: "Vos clients reservent directement depuis votre page. Vous recevez une notification par email aussitot." },
        { title: "Parfait sur mobile", description: "La majorite de vos visiteurs arrivent depuis leur telephone. Votre site est impeccable sur tous les ecrans." },
        { title: "Ultra rapide", description: "Chargement en moins d'une seconde. Pas de plugins, pas de lenteur. Que de la performance." },
      ],
    },
    socialProof: {
      label: "Ils nous font confiance",
      headline: "Les restaurateurs adorent La Table",
      testimonials: [
        {
          quote: "Mon site etait en ligne avant le coup de feu du soir. Mes habitues adorent consulter la carte avant de venir.",
          name: "Maria Santos",
          role: "Proprietaire, Taqueria del Sol",
        },
        {
          quote: "De zero a un site pro en 10 minutes chrono. Rien que le formulaire de reservation a rentabilise l'investissement.",
          name: "James Chen",
          role: "Chef-Proprietaire, Jade Garden",
        },
        {
          quote: "Enfin un outil qui fonctionne sans prise de tete. Pas d'abonnement qui grignote mes marges. Mes 49 $ les mieux investis.",
          name: "Antoine Dupont",
          role: "Proprietaire, Cafe Lyon",
        },
      ],
    },
    pricing: {
      label: "Tarifs",
      headline: "Des tarifs clairs, sans surprise",
      subtitle: "Demarrez gratuitement ou passez au Pro. Aucun frais cache, jamais.",
      free: {
        name: "Gratuit",
        price: "0 $",
        period: "pour toujours",
        description: "Testez La Table avec une page basique. Sans carte bancaire.",
        cta: "Demarrer gratuitement",
        features: [
          "Site mono-page basique",
          "Jusqu'a 10 plats",
          "1 photo",
          "Coordonnees du restaurant",
          "Design adapte au mobile",
          "Logo La Table affiche",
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
        description: "Tout le necessaire pour un site restaurant qui impressionne.",
        cta: "Obtenir mon site Pro",
        features: [
          "Site mono-page professionnel",
          "Plats illimites avec categories",
          "Galerie photos complete",
          "Formulaire de reservation integre",
          "Design optimise pour le mobile",
          "Hebergement rapide et fiable inclus",
          "Lien personnalise a partager",
          "Modifiable quand vous voulez",
        ],
      },
    },
    faq: {
      label: "FAQ",
      headline: "Vos questions, nos reponses",
      items: [
        { q: "Faut-il des competences en informatique ?", a: "Absolument pas. Si vous savez envoyer un email et choisir une photo, vous pouvez creer votre site avec La Table. On gere tout le technique : hebergement, design, performance. Vous, concentrez-vous sur vos clients." },
        { q: "C'est vraiment un paiement unique ?", a: "Oui, 49 $ une seule fois. Pas de frais mensuels, pas de renouvellement, pas de mauvaise surprise. L'hebergement est inclus, sans supplement." },
        { q: "Je peux modifier ma carte et mes photos ensuite ?", a: "Bien sur. Connectez-vous et modifiez ce que vous voulez, quand vous voulez. C'est votre site, vous en faites ce que vous voulez." },
        { q: "Le site s'affiche bien sur telephone ?", a: "Parfaitement. Chaque site La Table est concu pour s'afficher impeccablement sur telephone, tablette et ordinateur. Comme la majorite des recherches se font sur mobile, c'est notre priorite." },
        { q: "Et si je ne suis pas satisfait ?", a: "Satisfait ou rembourse, sans condition. Si votre site ne vous plait pas, ecrivez-nous et on vous rembourse. Aussi simple que ca." },
        { q: "Est-ce que j'ai mon propre nom de domaine ?", a: "Votre site obtient un lien propre du type votrerestaurant.latable.co, a partager partout. Vous avez deja un nom de domaine ? On peut vous aider a le connecter." },
        { q: "Ca prend combien de temps ?", a: "La plupart des restaurateurs ont leur site en ligne en 15 minutes. Ajoutez vos infos, telechargez quelques photos, publiez. C'est fait." },
        { q: "Le plan gratuit inclut quoi exactement ?", a: "Un site basique avec jusqu'a 10 plats, 1 photo et vos coordonnees. Envie de plus ? Passez au Pro a tout moment pour des plats illimites, une galerie, les reservations et votre propre lien." },
      ],
    },
    finalCta: {
      headline: "Votre restaurant merite d'etre visible en ligne",
      subtitle: "Rejoignez les restaurateurs qui font deja confiance a La Table. Un paiement, un site superbe, zero complication.",
      cta: "Commencer pour 49 $",
      ctaFree: "Ou demarrer gratuitement",
    },
    footer: {
      tagline: "De beaux sites web pour les restaurants",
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
