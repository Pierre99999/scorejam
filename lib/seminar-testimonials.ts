export type Lang = "fr" | "en"

export type SeminarTestimonial = {
  name: string
  role: string
  company: string
  /** Portrait or company logo under /public, e.g. "/images/testimonials/bruno-virieux.jpg". */
  photo?: string
  quote: Record<Lang, string>
}

export const TESTIMONIALS: SeminarTestimonial[] = [
  {
    name: "Bruno Virieux",
    role: "CEO",
    company: "PrediSurge",
    quote: {
      fr: "Oubliez tout ce que vous pensiez savoir sur les ventes : ce que propose Pierre, c'est un reset total. Le plus impressionnant ? Tout ce que vous découvrez paraît immédiatement évident… et surtout, directement actionnable dès la sortie de la salle.",
  en: "Forget everything you thought you knew about sales: what Pierre offers is a total reset. The most impressive part? Everything you discover feels immediately obvious… and above all, directly actionable the moment you leave the room.",
  },
  },
  {
  name: "Théo Vasquez",
  role: "CEO",
  company: "Levier",
  quote: {
  fr: "Pierre a changé ma façon de voir la vente. Ça m'a débloqué !",
  en: "Pierre changed the way I see sales. It unlocked me!",
  },
  },
  {
  name: "François Moyne",
  role: "",
  company: "Woosmap",
  quote: {
  fr: "Ce n'est pas encore une énième nouvelle méthode/technique de vente. Ton approche est très pragmatique et transposable quel que soit son domaine d'activité. J'ai particulièrement apprécié ton concept de \"donnée construite\".",
  en: "This isn't yet another new sales method or technique. Your approach is very pragmatic and transferable whatever your line of business. I especially appreciated your concept of \"constructed data\".",
  },
  },
  {
  name: "François Bourghelle",
  role: "Directeur",
  company: "ARI affichage & PLV",
  quote: {
  fr: "Enfin une formation qui incite à l'action ! Une prise de recul sur nos pratiques, des échanges, une méthode et un outil à s'approprier et, dès aujourd'hui, une autre manière d'aborder les entretiens et de construire son action.",
  en: "Finally, a training that drives action! A step back from our practices, real exchanges, a method and a tool to make your own and, starting today, a different way to approach meetings and build your plan of action.",
  },
  },
  {
  name: "Elisa Passeron-Nguyen",
  role: "",
  company: "CSL Conseil",
  quote: {
  fr: "Tu nous as montré de façon magistrale comment mener une « autopsie d'un processus commercial » ! Cela n'a plus rien à voir avec une « simple » vente standard, telle que nous la connaissions depuis toujours, pour devenir plutôt de l'ingénierie commerciale.",
  en: "You masterfully showed us how to run an \"autopsy of a sales process\"! It has nothing to do anymore with a \"simple\" standard sale as we've always known it; it becomes sales engineering.",
  },
  },
  {
  name: "Eric Lenoir",
  role: "Président",
  company: "Groupe Agapé",
  quote: {
  fr: "Cette journée de transformation était vraiment décapante. Ton expérience, la singularité de ta vision et ton amour de la transmission nous ont permis de faire un sacré saut, qui rayonne déjà dans l'entreprise.",
  en: "This day of transformation was truly bracing. Your experience, the uniqueness of your vision and your love of passing on knowledge allowed us to take a huge leap, one that is already spreading across the company.",
  },
  },
  {
  name: "Sébastien Cuisinier",
  role: "Directeur Commercial",
  company: "MDO",
  quote: {
  fr: "Pendant mes études, j'avais été particulièrement marqué par la notion de « myopie du décideur ». Avec Pierre Gaubil, j'ai découvert la myopie du vendeur ! À force d'être éblouis par les méthodes de vente apprises depuis des années, hypnotisés par nos funnels et CRM à renseigner, nous perdons de vue l'essentiel. Cette journée m'a permis de retrouver une vision plus claire de mon métier.",
  en: "During my studies, I was particularly struck by the notion of \"decision-maker myopia\". With Pierre Gaubil, I discovered salesperson myopia! Dazzled by the sales methods we've learned for years, hypnotized by our funnels and the CRMs we have to fill in, we lose sight of what matters. This day gave me back a clearer vision of my job.",
  },
  },
  {
  name: "Benoit Bernard",
  role: "Directeur",
  company: "Poitou Décort",
  quote: {
  fr: "Partir ou rester ! Notre temps est précieux. Merci Pierre de nous avoir bousculés dans nos certitudes et de nous permettre, dès aujourd'hui, d'être plus efficients et efficaces dans notre activité commerciale. Une expérience et une expertise incisives qui nous transforment après seulement une petite journée.",
  en: "Walk away or stay! Our time is precious. Thank you, Pierre, for shaking up our certainties and for enabling us, starting today, to be more efficient and effective in our sales activity. Incisive experience and expertise that transform us after just one short day.",
  },
  },
  {
  name: "Nadège Kaci",
  role: "COO",
  company: "Tonton Gégé",
  quote: {
  fr: "Je suis venue chercher un déclic. Pierre me l'a apporté à 1 000 %. Une phrase m'a particulièrement arrêtée : « Les problèmes d'entreprise justifient une décision, les douleurs humaines la déclenchent. »\n\nJe pensais qu'il me manquait le bon argumentaire, la bonne approche commerciale. En réalité, il me manquait aussi une grille de lecture : celle qui permet de dépasser le problème exprimé pour comprendre la douleur profonde qui pousse réellement un client à agir. C'est toute la différence.\n\nUne journée dense, sans filtre, qui pousse à remettre en question ses certitudes et surtout à regarder sa stratégie commerciale avec beaucoup plus de lucidité.\n\nSi vous vendez en B2B et que vos opportunités avancent, discutent, mûrissent… mais ne se concluent jamais, cette masterclass mérite votre attention. Elle vous aidera peut-être à arrêter de vous raconter des histoires sur votre stratégie commerciale et à revenir à l'essentiel : comprendre ce qui déclenche réellement la décision avec les bonnes conversations.\n\nMerci pour la qualité de la journée et le format petit groupe.",
  en: "I came looking for a breakthrough. Pierre delivered it 1,000%. One sentence really stopped me: \"Business problems justify a decision; human pain triggers it.\"\n\nI thought I was missing the right pitch, the right sales approach. In reality, I was also missing a reading grid: one that lets you look past the stated problem to understand the deep pain that actually drives a client to act. That makes all the difference.\n\nA dense, unfiltered day that pushes you to question your certainties and, above all, to look at your sales strategy with much more clarity.\n\nIf you sell B2B and your opportunities move forward, get discussed, mature… but never close, this masterclass deserves your attention. It may help you stop telling yourself stories about your sales strategy and get back to what matters: understanding what really triggers the decision, through the right conversations.\n\nThank you for the quality of the day and the small-group format.",
  },
  },
  {
  name: "François-Xavier Bravo",
  role: "Coach agile",
  company: "",
  quote: {
  fr: "Merci encore Pierre pour cette journée qui a été riche en enseignements et en recadrages de croyances (spoiler alert : on ne fait JAMAIS de démo produit en premier !). Mon conseil pour ceux qui vont me lire : arrêtez de perdre du temps et allez écouter Pierre ! Ses enseignements vous apporteront une valeur inestimable !",
  en: "Thanks again, Pierre, for a day rich in lessons and in reframed beliefs (spoiler alert: you NEVER lead with a product demo!). My advice to anyone reading this: stop wasting time and go listen to Pierre! His teachings will bring you invaluable value!",
  },
  },
  {
  name: "Rémy Deloffre",
  role: "Transformational CFO",
  company: "",
  quote: {
  fr: "Merci pour cette journée riche en transmission, on sent une méthode de vente vécue, revisitée, et transmise avec conviction. Je recommande vivement !!!",
  en: "Thank you for a day so rich in knowledge-sharing. You can feel a sales method that has been lived, revisited, and passed on with conviction. I highly recommend it!!!",
  },
  },
  {
  name: "Bruno Smadja",
  role: "CEO",
  company: "Mobile Film Festival",
  quote: {
  fr: "Une bien belle journée Pierre Gaubil, un grand merci à toi. Toutes tes années de vente sur 2 continents combinées à ton esprit analytique donnent un résultat sacrément puissant. Tu es toujours aussi sharp dans tes analyses, mais j'aime ça :) Je le conseille à tout le monde, à tout âge, car cela permet de questionner nos habitudes de vente avec une véritable méthodologie. Et maintenant, au boulot !!!!",
  en: "A truly great day, Pierre Gaubil, a big thank you. All your years of selling across 2 continents, combined with your analytical mind, produce a seriously powerful result. You're as sharp as ever in your analysis, and I love it :) I recommend it to everyone, at any age, because it lets you question your sales habits with a real methodology. And now, back to work!!!!",
  },
  },
  {
  name: "Sonia Mancy",
  role: "Consultante AI",
  company: "",
  quote: {
  fr: "Merci Pierre pour cette journée décoiffante ! J'ai conclu 2 ventes ce matin à 8h30. Levée aux aurores pour faire de gros ajustements à la préparation de ce RDV. J'ai trouvé où ils avaient mal, j'ai déclenché l'urgence, et là, j'ai sorti la prescription médicale.",
  en: "Thank you, Pierre, for a mind-blowing day! I closed 2 deals this morning at 8:30. I got up at dawn to make major adjustments to my preparation for the meeting. I found where it really hurt, I triggered the urgency, and then I brought out the prescription.",
  },
  },
  {
  name: "Damien Ducourty",
  role: "CEO",
  company: "Zero Limit",
  quote: {
  fr: "Un grand merci Pierre ! Se retrouver une journée à tes côtés, un professionnel qui aime clairement ce qu'il fait et le fait bien, c'est énergisant et inspirant. Être dépositaire de la mise en œuvre de ta méthodologie, fruit de ta passion, de la synthèse de tes lectures et de tes dizaines d'années d'expérience, c'est un privilège ! Et cela ne s'arrête pas là, car l'objectif de Pierre est bien de transformer l'approche de son audience sur l'un des challenges encore trop souvent mal appréciés de l'entrepreneuriat : celui de la vente. Ce qui est offert en détail dans son livre (Sales Unlocked). C'est une évidence : ce type de journée est un rendez-vous incontournable ! Une journée agréable, une transmission de qualité et actionnable immédiatement. Cerise sur le gâteau, tout cela est supporté par un outil IA rapide et pratique. Chapeau bas !",
  en: "A huge thank you, Pierre! Spending a day alongside you, a professional who clearly loves what he does and does it well, is energizing and inspiring. Being entrusted with putting your methodology into practice, the fruit of your passion, your reading and your decades of experience, is a privilege! And it doesn't stop there, because Pierre's goal is to transform how his audience approaches one of the most underestimated challenges of entrepreneurship: selling. It's all laid out in detail in his book (Sales Unlocked). It's obvious: this kind of day is a must! A pleasant day, high-quality teaching that's immediately actionable. The icing on the cake: it's all backed by a fast, practical AI tool. Hats off!",
  },
  },
  {
  name: "Nash",
  role: "CEO",
  company: "AI x Leaders",
  quote: {
  fr: "Il faut être prêt à s’entendre dire des choses peu agréables, comprendre vite que l’on oublie de se connaître soi-même, reprendre contact avec les véritables point de focus que la vente implique et puis il faut se laisser porter par Pierre qui, comme d’habitude, entre franc-parler, bon sens paysan et méthodologie d’une précision chirurgicale, parvient à donner la fibre commerciale à un scientifique engoncé dans son produit, à faire prendre conscience à un très bon vendeur qu’il réussit moyennement uniquement grâce à ses acquis et qu’il pourrait aller beaucoup plus loin, ou à ouvrir les yeux de ceux qui pensent comme moi que la vente n’est pas pour eux et à les armer des bons outils pour faire exploser leur CA !",
  en: "You have to be ready to hear some uncomfortable things, to realize quickly that we forget to know ourselves, to reconnect with the real points of focus that selling involves, and then to let yourself be carried by Pierre who, as usual, with his straight talk, down-to-earth common sense and surgically precise methodology, manages to give sales instinct to a scientist wrapped up in his product, to make a very good salesperson realize he is only moderately successful on the strength of what he already knows and could go much further, or to open the eyes of those who, like me, think sales isn't for them, and arm them with the right tools to make their revenue explode!",
  },
  },
  {
  name: "Vincent Lannoy",
  role: "Responsable produit et GTM",
  company: "DataScoot",
  quote: {
  fr: "C'était un plaisir de participer, de se faire gentiment chahuter dans nos réflexes et méthodes :-) Le plus intéressant est de combiner vente et positionnement stratégique, ce qui invite à un vrai travail. Mise en application immédiate, résultats à la clef. Top !",
  en: "It was a pleasure to take part and have our reflexes and methods gently shaken up :-) The most interesting part is combining sales and strategic positioning, which calls for real work. Immediate application, with results to show for it. Excellent!",
  },
  },
  {
  name: "Bastien Vial-Collet",
  role: "CEO",
  company: "Omeon",
  quote: {
  fr: "Excellente Masterclass Sales Unlocked de Pierre hier. Pierre, avec une approche pragmatique et débarrassée de tout a priori, nous aide à voir la vente sous un angle nouveau. Merci !",
  en: "Excellent Sales Unlocked Masterclass with Pierre yesterday. With a pragmatic approach free of any preconceptions, Pierre helps us see selling from a new angle. Thank you!",
  },
  },
  {
  name: "Laura Terriou",
  role: "CEO",
  company: "Formula",
  quote: {
  fr: "Tous les entrepreneurs devraient passer par une journée où ils se mettent à la place de leurs clients et apprennent à leur parler. C'est très riche car chacun présente son business, ses problématiques du moment, et Pierre nous met en situation. Merci pour cette journée !",
  en: "Every entrepreneur should spend a day putting themselves in their customers' shoes and learning how to talk to them. It's very rich because everyone presents their business and their current challenges, and Pierre puts us into real situations. Thank you for this day!",
  },
  },
  ]
