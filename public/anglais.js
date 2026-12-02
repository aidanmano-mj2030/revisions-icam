/*
 * Studicam : données d'anglais (2ème année), partagées par la matière Anglais (dossiers Vocabulary et
 * Grammar de index.html) et par la Révision DS d'anglais (revision-ds-2026-12-ang.js).
 * Chargé sans defer, avant le script principal de index.html.
 *
 * Règles : les mots et les phrases viennent des fiches et du manuel du cours. Les traductions
 * notées « DeepL » viennent de deepl.com, prises telles quelles ; celles notées « manuel » sont
 * celles du manuel. Les phrases d'exercices sont celles que les élèves ont complétées en classe,
 * reprises telles quelles (aucune phrase inventée).
 */
window.StudicamAnglais = (function () {
    'use strict';
    return {
        // ---------- Vocabulary ----------
        // Technology – Equipment (encadré du manuel) : [mot, traduction du manuel]
        EQUIP: [
            ['device', 'appareil, dispositif'], ['software', 'logiciel'], ['hardware', 'matériel informatique'], ['printer', 'imprimante'],
            ['copier', 'photocopieuse'], ['function (n / vb)', 'fonction / fonctionner'], ['feature', 'caractéristique'], ['keyboard', 'clavier'],
            ['laptop', 'ordinateur portable'], ['mouse', 'souris'], ['screen', 'écran'], ['monitor', 'moniteur'], ['voicemail', 'messagerie vocale'],
            ['swipe (vb)', 'faire défiler'], ['click (vb)', 'cliquer'], ['drag and drop (vb)', 'glisser-déposer'], ['plug in (vb)', 'brancher'],
            ['unplug (vb)', 'débrancher'], ['crash (vb)', 'tomber en panne (PC)'], ['share (vb)', 'partager']
        ],
        // Airport Chaos : [mot, définition, exemple, traduction DeepL]
        AIRPORT: [
            ['Layover', 'A stop between two flights.', 'I have a three-hour layover in Chicago.', 'escale'],
            ['Glitch', 'A small technical problem.', 'A computer glitch disrupted the system.', 'problème technique'],
            ['Stranded', 'Unable to continue your journey.', 'Thousands of passengers were stranded.', 'passager bloqué'],
            ['Cancelled', 'A flight that will not take place.', 'Our flight was cancelled.', 'annulation'],
            ['Delayed', 'Happening later than planned.', 'My flight was delayed by five hours.', 'retard'],
            ['Ground stop', 'An order preventing aircraft from taking off.', 'The FAA ordered a ground stop.', 'interdiction de décollage'],
            ['Outage', 'A period when a service or system stops working.', 'A telecommunications outage affected airports.', 'panne'],
            ['Rebook', 'To arrange a new flight.', 'I had to rebook my flight.', 'changement de réservation'],
            ['Boarding gate', 'The place where passengers board a plane.', 'We rushed to the boarding gate.', "porte d'embarquement"],
            ['Refund', 'Money returned after a purchase.', 'The airline offered a full refund.', 'remboursement'],
            ['Backlog', 'A build-up of unfinished work.', 'Airports faced a huge backlog of flights.', 'retard accumulé'],
            ['Air traffic control', 'The system that manages aircraft movements.', 'Air traffic control experienced communication problems.', 'contrôle aérien']
        ],
        // Connectivity in industry (fiche CAN / COULD) : [mot, définition, traduction DeepL]
        DEF: [
            ['Connectivity', 'The connection between devices and systems', 'connectivité'],
            ['Sensor', 'A device that detects changes in its environment', 'capteur'],
            ['Data', 'Information collected by machines', 'données'],
            ['Remote monitoring', 'Observing or controlling equipment from another location', 'télésurveillance'],
            ['Automation', 'Using machines to perform tasks automatically', 'automatisation'],
            ['Downtime', 'The period when a machine is not working', "temps d'arrêt"],
            ['Predictive maintenance', 'Identifying possible equipment failures before they happen', 'maintenance prédictive'],
            ['Real-time', 'Information available immediately', 'temps réel']
        ],
        // What is Industry 4.0?, exercice 1 : [mot, définition, traduction DeepL]
        INDUS: [
            ['mechanisation', 'introducing automatic devices into a process', 'mécanisation'],
            ['assembly line', 'production process with pre-defined steps for machines and workers', 'chaîne de montage'],
            ['digitisation', 'conversion from analog to digital', 'numérisation'],
            ['manufacturing', 'producing goods', 'fabrication'],
            ['business', 'commercial, industrial, or professional activity', 'entreprise'],
            ['networking', 'connecting objects or people', 'mise en réseau']
        ],
        // Mots de la frise sans définition : [mot, traduction DeepL]
        FRISE: [
            ['steam power', 'énergie à vapeur'], ['weaving loom', 'métier à tisser'], ['mass production', 'production de masse'],
            ['electrical energy', 'énergie électrique'], ['automation', 'automatisation'], ['computers and electronics', 'informatique et électronique'],
            ['cyber physical systems', 'systèmes cyber-physiques'], ['Internet of Things', 'Internet des objets'], ['networks', 'réseaux']
        ],
        // La frise : étapes et mots de l'exercice 3 [mot, indice de l'étape, explication]
        ETAPES: ['Industry 1.0 (1784)', 'Industry 2.0 (1870)', 'Industry 3.0 (1969)', 'Industry 4.0 (today)'],
        FRISE_EX: [
            ['mechanisation', 0, "Industry 1.0 : mechanisation, avec la machine à vapeur et le métier à tisser."],
            ['assembly line', 1, "Industry 2.0 : assembly line, avec l'énergie électrique."],
            ['mass production', 1, "Industry 2.0 : mass production, grâce à la chaîne de montage."],
            ['automation', 2, "Industry 3.0 : automation, avec l'informatique et l'électronique."],
            ['Internet of Things', 3, "Industry 4.0 : Internet of Things, avec les systèmes cyber-physiques."],
            ['networks', 3, "Industry 4.0 : networks."]
        ],
        // Texte de l'exercice 2 et sa version (traduction DeepL)
        TEXTE_INDUS: "The first industrial revolution brought mechanisation, the second led to the development of the assembly line and mass production, the third brought digitisation. Now, the networking of real and virtual worlds is gradually becoming the Internet of Things (IoT). This is known as the fourth industrial revolution or Industry 4.0, with the enormous potential to decisively transform manufacturing processes and business models.",
        VERSION_INDUS: "La première révolution industrielle a marqué le début de la mécanisation, la deuxième a conduit au développement de la chaîne de montage et de la production de masse, et la troisième a donné naissance à la numérisation. Aujourd'hui, l'interconnexion entre les mondes réel et virtuel prend progressivement la forme de l'Internet des objets (IoT). Ce phénomène, connu sous le nom de quatrième révolution industrielle ou Industrie 4.0, recèle un immense potentiel susceptible de transformer de manière décisive les processus de fabrication et les modèles économiques.",
        DEF_INDUS: ["It is the extension of the Internet of Things into the industrial world and its processes.", "Il s'agit de l'extension de l'Internet des objets au monde industriel et à ses processus."],
        // Unit 6, Technology and working practices, exercice 2 : [mot, définition, traduction DeepL]
        TERMS: [
            ['asset', 'something owned by a company that may generate cash flow, reduce expenses or improve sales', 'actif'],
            ['embedded', 'firmly fixed inside', 'embarqué'],
            ['routing', 'finding the best path for the data to travel over a network', 'routage'],
            ['unfold', 'gradually develop', 'déploiement'],
            ['wayfinding', 'travelling between two locations using environmental or spatial signs', 'orientation'],
            ['scheduling', 'planning', 'planification'],
            ['rollout', 'making a product or service available for the 1st time', 'mise en service']
        ],
        // Encadrés « Keywords » du manuel : [mot, traduction du manuel]
        KW_IIOT: [
            ['an asset', 'une ressource (ici)'], ['a computing device', 'un appareil informatique'], ['faulty', 'défectueux'], ['to hamper', 'entraver'],
            ['to occur', 'se produire'], ['predictive maintenance', "l'entretien prédictif"], ['a rollout', 'un déploiement']
        ],
        KW_ADD: [
            ['a blueprint', 'un plan, une épure'], ['forging', 'le forgeage'], ['a layer', 'une couche'], ['materials', 'les matériaux'],
            ['moulding', 'le moulage'], ['a process', 'un procédé'], ['a standard means', 'une méthode standardisée'], ['a tool', 'un outil']
        ],
        // Phrases d'exercices de vocabulaire complétées en classe : [phrase, bonne réponse, 3 intrus, explication, source]
        PHRASES_VOCAB: [
            ["What are the main ___ and ___ of this new smartphone?", 'functions … features', ['function … feature', 'devices … hardware', 'screens … software'], "functions and features : les fonctions et caractéristiques ; au pluriel (« the main… »).", 'Exercice 1 – Les mots à connaître : Equipment'],
            ["My connecting flight leaves in four hours, so I have a long ___.", 'layover', ['backlog', 'outage', 'refund'], "layover : a stop between two flights.", 'Vocabulary practice – Airport Chaos']
        ],

        // Verbes irréguliers : [base, prétérit, participe passé, traduction DeepL de « to + base »]
        // (lie, lay, lain envoyé à DeepL comme « to lie down », pour ne pas le confondre avec lie, lied, lied : mentir)
        VERBES: [
            ["be", "was / were", "been", "être"],
            ["become", "became", "become", "devenir"],
            ["begin", "began", "begun", "commencer"],
            ["bite", "bit", "bitten", "mordre"],
            ["blow", "blew", "blown", "souffler"],
            ["break", "broke", "broken", "casser"],
            ["bring", "brought", "brought", "apporter"],
            ["build", "built", "built", "construire"],
            ["burn", "burnt", "burnt", "brûler"],
            ["buy", "bought", "bought", "acheter"],
            ["catch", "caught", "caught", "attraper"],
            ["choose", "chose", "chosen", "choisir"],
            ["come", "came", "come", "venir"],
            ["cost", "cost", "cost", "coûter"],
            ["cut", "cut", "cut", "couper"],
            ["deal", "dealt", "dealt", "distribuer"],
            ["dig", "dug", "dug", "creuser"],
            ["do", "did", "done", "faire"],
            ["draw", "drew", "drawn", "dessiner"],
            ["dream", "dreamt", "dreamt", "rêver"],
            ["drink", "drank", "drunk", "boire"],
            ["drive", "drove", "driven", "conduire"],
            ["eat", "ate", "eaten", "manger"],
            ["fall", "fell", "fallen", "tomber"],
            ["feed", "fed", "fed", "nourrir"],
            ["feel", "felt", "felt", "sentir"],
            ["fight", "fought", "fought", "se battre"],
            ["find", "found", "found", "trouver"],
            ["fly", "flew", "flown", "voler"],
            ["forbid", "forbade", "forbidden", "interdire"],
            ["forget", "forgot", "forgotten", "oublier"],
            ["forgive", "forgave", "forgiven", "pardonner"],
            ["freeze", "froze", "frozen", "geler"],
            ["get", "got", "got", "obtenir"],
            ["give", "gave", "given", "donner"],
            ["go", "went", "gone", "aller"],
            ["grow", "grew", "grown", "grandir"],
            ["hang", "hung", "hung", "suspendre"],
            ["have", "had", "had", "avoir"],
            ["hear", "heard", "heard", "entendre"],
            ["hide", "hid", "hidden", "cacher"],
            ["hit", "hit", "hit", "frapper"],
            ["hold", "held", "held", "tenir"],
            ["hurt", "hurt", "hurt", "faire mal"],
            ["keep", "kept", "kept", "garder"],
            ["know", "knew", "known", "savoir"],
            ["lay", "laid", "laid", "poser"],
            ["lead", "led", "led", "conduire"],
            ["learn", "learnt", "learnt", "apprendre"],
            ["leave", "left", "left", "partir"],
            ["lend", "lent", "lent", "prêter"],
            ["let", "let", "let", "laisser"],
            ["lie", "lay", "lain", "s'allonger"],
            ["lose", "lost", "lost", "perdre"],
            ["make", "made", "made", "faire"],
            ["mean", "meant", "meant", "signifier"],
            ["meet", "met", "met", "rencontrer"],
            ["mislead", "misled", "misled", "induire en erreur"],
            ["pay", "paid", "paid", "payer"],
            ["put", "put", "put", "mettre"],
            ["read", "read", "read", "lire"],
            ["ride", "rode", "ridden", "chevaucher"],
            ["ring", "rang", "rung", "sonner"],
            ["rise", "rose", "risen", "se lever"],
            ["run", "ran", "run", "courir"],
            ["say", "said", "said", "dire"],
            ["see", "saw", "seen", "voir"],
            ["sell", "sold", "sold", "vendre"],
            ["send", "sent", "sent", "envoyer"],
            ["set", "set", "set", "régler"],
            ["shake", "shook", "shaken", "secouer"],
            ["shine", "shone", "shone", "briller"],
            ["shoot", "shot", "shot", "tirer"],
            ["show", "showed", "shown", "montrer"],
            ["shut", "shut", "shut", "fermer"],
            ["sing", "sang", "sung", "chanter"],
            ["sink", "sank", "sunk", "couler"],
            ["sit", "sat", "sat", "s'asseoir"],
            ["sleep", "slept", "slept", "dormir"],
            ["speak", "spoke", "spoken", "parler"],
            ["spend", "spent", "spent", "dépenser"],
            ["stand", "stood", "stood", "se tenir debout"],
            ["steal", "stole", "stolen", "voler"],
            ["stick", "stuck", "stuck", "coller"],
            ["strike", "struck", "struck", "frapper"],
            ["swim", "swam", "swum", "nager"],
            ["take", "took", "taken", "prendre"],
            ["teach", "taught", "taught", "enseigner"],
            ["tear", "tore", "torn", "déchirer"],
            ["tell", "told", "told", "raconter"],
            ["think", "thought", "thought", "penser"],
            ["throw", "threw", "thrown", "lancer"],
            ["understand", "understood", "understood", "comprendre"],
            ["wake", "woke", "woken", "se réveiller"],
            ["wear", "wore", "worn", "porter"],
            ["win", "won", "won", "gagner"],
            ["write", "wrote", "written", "écrire"]
        ],
        // Glossaire du manuel (vocabulaire de la présentation des stages) : [mot, traduction du manuel]
        ENTREPRISE: [
            ['a blue-collar worker', 'un col-bleu, un(e) ouvrier(ère)'], ['a chairman', 'un(e) directeur(trice)'], ['a chief executive', 'un(e) dirigeant(e)'],
            ['competition', 'la concurrence'], ['competitiveness', 'la compétitivité'], ['corporate culture', "la culture d'entreprise"],
            ['coworking', 'le travail collaboratif'], ['an employee', 'un(e) employé(e)'], ['an engineer', 'un(e) ingénieur(e)'],
            ['a family business', 'une entreprise familiale'], ['a firm', 'une société'], ['the headquarters', 'le siège'],
            ['an independent worker', 'un(e) travailleur(se) indépendant(e)'], ['a junior executive', 'un(e) jeune cadre'], ['management', 'la direction'],
            ['a manager', 'un(e) directeur(rice)'], ['overtime', 'des heures supplémentaires'], ['a parent company', 'une maison mère'],
            ['a partnership', 'un partenariat'], ['a plant manager', "un(e) directeur(rice) d'usine"], ['senior management', 'les cadres supérieurs'],
            ['to set up a company', 'monter une entreprise'], ['a shareholder, stockholder', 'un(e) actionnaire'], ['small and medium-sized companies', 'des petites et moyennes entreprises'],
            ['staff', 'le personnel'], ['a start-up', 'une jeune pousse'], ['a subsidiary', 'une filiale'],
            ['a technician', 'un(e) technicien(ne)'], ['a white-collar worker', 'un col blanc, un(e) employé(e)'], ['the workforce', "la main d'œuvre"]
        ],
        USINE: [
            ['an assembly plant', "une usine d'assemblage"], ['a carmaker', 'un constructeur automobile'], ['a chemical plant', 'une usine de produits chimiques'],
            ['a coal-fired power station', 'une centrale à charbon'], ['a components factory', 'une usine de composants électroniques'], ['a computer plant', "une fabrique d'ordinateurs"],
            ['a cutting workshop', 'un atelier de décolletage'], ['a design department', "un bureau d'étude"], ['an electrical production shop', 'un atelier de fabrications électriques'],
            ['a manufacturing / production facility', 'une unité de production'], ['a gasworks', 'une usine à gaz'], ['a hydropower station', 'une centrale hydroélectrique'],
            ['an industrial facility', 'une installation industrielle'], ['an industrial manufacturer', 'un fabricant industriel'], ['an ironworks', 'une fonderie'],
            ['a machining workshop', "un atelier d'usinage"], ['to manufacture', 'fabriquer'], ['a nuclear power plant', 'une centrale nucléaire'],
            ['a power plant', 'une centrale électrique'], ['a procurement department', 'un service des approvisionnements'], ['a production floor', 'un atelier de production'],
            ['a research and development department', 'un département de recherche et développement'], ['a steelworks', 'une aciérie'], ['a testing department', 'un département qualité et contrôle'],
            ['a thermal power station', 'une centrale thermique'], ['a turnkey plant', 'une usine clés en main'], ['a warehouse', 'un entrepôt'],
            ['to work on the assembly line', 'travailler à la chaîne'], ['a workshop', 'un atelier'], ['a work sequencing department', "un bureau de l'ordonnancement"]
        ],
        // Truth and lies : [mot, définition, traduction DeepL, rubrique]
        LIES: [
            ['White lie', "A small, harmless lie told to be polite or avoid hurting someone's feelings.", 'mensonge innocent', 'Types of lies'],
            ['Fib', 'A very minor, unimportant untruth often told by children.', 'petit mensonge', 'Types of lies'],
            ['Half-truth', 'A statement that mixes fact with a false or hidden impression.', 'demi-vérité', 'Types of lies'],
            ['Pack of lies', 'A story or explanation where every single part is completely false.', 'fausseté', 'Types of lies'],
            ['Stretch / bend the truth', 'To exaggerate or slightly alter facts so they are not entirely accurate.', 'déformer / fausser la vérité', 'Verbs and actions'],
            ['Make something up', 'To invent a story or excuse on the spot.', 'inventer quelque chose', 'Verbs and actions'],
            ['Lie through your teeth', 'To look someone in the eye and tell a bold, shameless lie.', 'mentir effrontément', 'Verbs and actions'],
            ['Mislead', 'To give a false idea or lead someone to believe something incorrect.', 'induire en erreur', 'Verbs and actions'],
            ['Come clean', 'To finally confess and admit the truth.', 'avouer la vérité', 'Telling the truth'],
            ['Level with someone', 'To speak honestly and directly to a person.', "être franc avec quelqu'un", 'Telling the truth'],
            ['Frank / sincere', 'Adjectives used to describe someone who speaks with complete honesty.', 'franc / sincère', 'Telling the truth']
        ],
        // Truth and lies, gap-fill exercise : [phrase, bonne réponse, intrus]
        LIES_EX: [
            ["Tim didn't want to hurt his mom's feelings, so he told a ___ about her cooking.", 'white lie', ['pack of lies', 'half-truth', 'level']],
            ["The police officer asked the suspect to finally ___ and tell what happened.", 'come clean', ['make something up', 'mislead', 'level with']],
            ["You can't believe a word he says; his whole story was a ___.", 'pack of lies', ['white lie', 'fib', 'come clean']],
            ["I need you to ___ with me: are we going to finish this project on time?", 'level', ['mislead', 'fib', 'stretch']]
        ],
        // ---------- Grammar ----------
        // Prononciation de -ED : [son, règle, exemples]
        ED_REGLES: [
            ['/t/', 'après un son <b>sourd</b> (voiceless, « chuchoté ») : p, k, f, ss, sh, ch, gh, ç, x', ['jump – jumped', 'cook – cooked', 'cough – coughed', 'watch – watched', 'kiss – kissed', 'wash – washed']],
            ['/d/', 'après un son <b>sonore</b> (voiced) : b, g, l, m, n, r, th, v, w, y, z, et après toutes les <b>voyelles</b> : a, e, i, o, u', ['rub – rubbed', 'drag – dragged', 'love – loved', 'bathe – bathed', 'use – used', 'free – freed', 'massage – massaged', 'name – named', 'learn – learned', 'bang – banged', 'call – called', 'care – cared', 'charge – charged']],
            ['/id/', 'après un verbe qui se termine par le son <b>d</b> ou <b>t</b>', ['wait – waited', 'hate – hated', 'want – wanted', 'add – added', 'decide – decided']]
        ],
        // Exemples de la fiche et exercice : [verbe, son]
        ED_EXEMPLES: [['learn', '/d/'], ['love', '/d/'], ['create', '/id/'], ['clap', '/t/'], ['listen', '/d/'], ['weld', '/id/']],
        ED_EX: [
            ['play', '/d/'], ['study', '/d/'], ['decide', '/id/'], ['want', '/id/'], ['like', '/t/'], ['show', '/d/'], ['look', '/t/'], ['stop', '/t/'], ['happen', '/d/'], ['carry', '/d/'],
            ['enjoy', '/d/'], ['drag', '/d/'], ['drop', '/t/'], ['start', '/id/'], ['follow', '/d/'], ['prefer', '/d/'], ['mix', '/t/'], ['admit', '/id/'], ['propel', '/d/']
        ],
        // Give advice (les 5 façons de la fiche) : [façon, structure, exemples]
        ADVICE: [
            ['Use a modal verb', '<b>should</b> / <b>shouldn\'t</b> + base verbale <b>sans to</b> · <b>ought to</b> / <b>ought not to</b> + base verbale (toujours avec <i>to</i>)', ['You should do more traveling.', "You shouldn't drink so much beer.", 'You ought to do more traveling.', 'You ought not to drink so much beer.']],
            ['Make it into a question', '<b>Why don\'t you</b> + base verbale sans to ? · <b>How about</b> + verbe en <b>-ing</b> ? (conseil moins direct)', ["Why don't you spend some more time working on the project?", 'How about asking your tutor for some more constructive criticism?']],
            ["Put yourself in the person's position", '<b>If I were you, I would</b> + base verbale sans to · négatif : <b>I would not</b> + base verbale', ['If I were you, I would travel more.', 'If I were you, I would not buy a new phone yet.']],
            ['Make a suggestion', '<b>I would suggest</b> / <b>I would recommend</b> + verbe en <b>-ing</b> · négatif : <b>I would suggest not</b> / <b>I would recommend not</b> + verbe en -ing (conseil peu direct)', ["I would suggest asking your tutor if you aren't sure what to do.", 'I would recommend getting advice from your co-workers.', 'I would suggest not refusing to do the project.', 'I would recommend not parking in the dark parking lot behind the building.']],
            ['Give advice in a strong way', '<b>You had better</b> + base verbale <b>sans to</b> : pour insister sur l\'importance du conseil', ['You had better start working on your homework because it is already 10pm.', 'You had better call in sick and stay in bed. Your fever is 39 degrees!']]
        ],
        // Give advice, PRACTICE (complété en classe) : [phrase, bonne réponse, intrus, consigne]
        ADVICE_EX: [
            ['If you want to get good grades you ___ study every evening.', 'had better', ['had better to', 'would suggest', 'ought'], 'INSIST'],
            ['If you want to have fun this weekend, ___ go to the music festival.', "why don't you", ['how about', 'you had better to', 'why you not'], 'MAKE IT A QUESTION'],
            ['Your parents miss you; you ___ call them more often.', 'should', ['should to', 'ought', 'would suggest'], 'USE A MODAL'],
            ['The green beans are burnt; ___ not eat them!', 'If I were you, I would', ['If I was you, I will', 'If I were you, I would to', 'You had better to'], "PUT YOURSELF IN THE OTHER PERSON'S POSITION"],
            ['The chicken is delicious. I ___ eating some.', 'would suggest', ['would suggest to', 'had better', 'should'], 'MAKE A SUGGESTION'],
            ['I loved the two movies about De Gaule. You ___ to go see it.', 'ought', ['should', 'had better', 'would'], 'USE A MODAL'],
            ['If you want to stay fit, ___ go to the gym twice a week?', "why don't you", ['how about', 'had you better', 'why you not'], 'MAKE IT A QUESTION'],
            ['You hurt his feelings. You ___ apologize for what you said.', 'had better', ['had better to', 'would suggest', 'ought'], 'INSIST']
        ],
        // Traduire « permettre » : phrases traduites par DeepL, à compléter [phrase, bonne réponse, intrus, explication]
        PERM: [
            ["My boss ___ me leave early on Fridays.", 'lets', ['allows', 'enables', 'permits'], "let + me + verbe sans to : lets me leave. Allow, enable et permit demandent to (allows me to leave)."],
            ["This app ___ you to share documents.", 'allows', ['lets', 'makes', 'takes'], "allow + sb + to + verbe : allows you to share (DeepL). Let se construit sans to, make et take ne vont pas ici."],
            ["I'm taking the liberty of ___ you.", 'contacting', ['contact', 'to contact', 'contacted'], "take the liberty of + verbe en -ing : contacting."],
            ["Weather ___, we'll go to the beach tomorrow.", 'permitting', ['permits', 'permitted', 'allowing'], "weather permitting = « si le temps le permet », expression toute faite."]
        ],
        // Les quatre traductions (français, traduction DeepL, ce qu'il faut retenir)
        PERM_TRAD: [
            ["Le patron me permet de partir tôt le vendredi.", "My boss lets me leave early on Fridays.", "let + me + verbe sans to ; « le vendredi » (chaque semaine) → on Fridays."],
            ["Cette application permet le partage des documents.", "This app allows you to share documents.", "DeepL choisit allow ; la fiche de cours range ce sens avec enable / make it possible."],
            ["Je me permets de vous contacter.", "I'm taking the liberty of contacting you.", "take the liberty of + verbe en -ing (contacting)."],
            ["Si le temps le permet, nous irions à la plage demain.", "Weather permitting, we'll go to the beach tomorrow.", "weather permitting = « si le temps le permet », expression toute faite."]
        ],
        // CAN / COULD / WILL BE ABLE TO, exercice 1 : [phrase, bonne réponse, explication]
        CCW: ['can', "can't", 'could', "couldn't", 'will be able to', "won't be able to"],
        CCW_EX: [
            ["Modern industrial robots ___ perform repetitive tasks with great precision.", 'can', "Aujourd'hui (modern) : can."],
            ["Twenty years ago, factory managers ___ monitor production from their smartphones.", "couldn't", "Passé (twenty years ago), et impossible à l'époque : couldn't."],
            ["Connected sensors ___ detect abnormal vibrations in industrial machines.", 'can', "Capacité actuelle : can."],
            ["In the future, artificial intelligence ___ predict equipment failures before they happen.", 'will be able to', "Futur (in the future) : will be able to."],
            ["Before industrial automation, workers ___ control every machine from a central computer.", "couldn't", "Passé (before…), impossible : couldn't."],
            ["Engineers ___ use real-time data to improve production efficiency.", 'can', "Présent : can."],
            ["In a few years, factories ___ operate with fewer human interventions.", 'will be able to', "Futur (in a few years) : will be able to."],
            ["Traditional machines ___ communicate with other machines unless they are equipped with the appropriate technology.", "can't", "Présent, impossible sans équipement : can't."],
            ["With 5G connectivity, industrial robots ___ exchange information more quickly.", 'can', "Capacité actuelle : can."]
        ],
        // Exercice 2 (transformer) : [phrase, mot imposé, réponse]
        CCW_TRANSFO: [
            ["Connected machines exchange information.", "CAN", "Connected machines can exchange information."],
            ["Engineers did not monitor machines remotely 40 years ago.", "COULDN'T", "Engineers couldn't monitor machines remotely 40 years ago."],
            ["Artificial intelligence may identify production problems automatically in the future.", "WILL BE ABLE TO", "Artificial intelligence will be able to identify production problems automatically in the future."],
            ["Sensors detect temperature changes.", "CAN", "Sensors can detect temperature changes."],
            ["In the past, factories did not collect real-time production data.", "COULDN'T", "In the past, factories couldn't collect real-time production data."],
            ["Future industrial robots may work together without human intervention.", "WILL BE ABLE TO", "Future industrial robots will be able to work together without human intervention."]
        ],
        // MAKE / DO : propositions pour une forme donnée (la bonne en premier)
        MD: {
            do: ['do', 'make', 'does', 'makes'], does: ['does', 'makes', 'do', 'make'], did: ['did', 'made', 'done', 'do'], done: ['done', 'made', 'did', 'make'], doing: ['doing', 'making', 'do', 'make'],
            make: ['make', 'do', 'makes', 'does'], makes: ['makes', 'does', 'make', 'do'], made: ['made', 'did', 'done', 'make'], making: ['making', 'doing', 'make', 'do']
        },
        // MAKE / DO, exercices 1 et 2 : [phrase, bonne réponse, explication, source]
        MD_EX: [
            ["I need to ___ my homework before tomorrow.", 'do', "do homework.", 'Exercise 1'],
            ["Our company ___ electronic components.", 'makes', "Produire : make, 3e personne → makes.", 'Exercise 1'],
            ["We must ___ a decision before Friday.", 'make', "make a decision ; après must, base verbale.", 'Exercise 1'],
            ["The technician ___ an inspection every morning.", 'does', "do an inspection, 3e personne → does.", 'Exercise 1'],
            ["She ___ a lot of mistakes in her first report.", 'makes', "make a mistake.", 'Exercise 1'],
            ["They want to ___ business with foreign companies.", 'do', "do business.", 'Exercise 1'],
            ["We need to ___ some research before starting the project.", 'do', "do research.", 'Exercise 1'],
            ["He always ___ his best at work.", 'does', "do your best, 3e personne → does.", 'Exercise 1'],
            ["The manager ___ a phone call to the client.", 'makes', "make a phone call.", 'Exercise 1'],
            ["Our team has ___ excellent progress this year.", 'made', "make progress ; après has → participe passé made.", 'Exercise 1'],
            ["I have to ___ some paperwork this afternoon.", 'do', "do paperwork.", 'Exercise 1'],
            ["The company ___ a profit last year.", 'made', "make a profit ; last year → prétérit made.", 'Exercise 1'],
            ["We need to ___ a plan for the new project.", 'make', "make a plan.", 'Exercise 1'],
            ["Can you ___ me a favour?", 'do', "do someone a favour.", 'Exercise 1'],
            ["The engineer ___ a lot of effort to solve the problem.", 'made', "make an effort ; récit au passé → made.", 'Exercise 1'],
            ["Last week, our team ___ an important decision.", 'made', "make a decision ; last week → prétérit made.", 'Exercise 2 – Professional situations'],
            ["Tomorrow, I will ___ an inspection of the building.", 'do', "do an inspection ; après will → base verbale.", 'Exercise 2 – Professional situations'],
            ["The company is ___ a lot of money this year.", 'making', "make money ; is + -ing → making.", 'Exercise 2 – Professional situations'],
            ["We haven't ___ enough research yet.", 'done', "do research ; après haven't → participe passé done.", 'Exercise 2 – Professional situations'],
            ["The technician ___ a mistake yesterday.", 'made', "make a mistake ; yesterday → prétérit made.", 'Exercise 2 – Professional situations'],
            ["I am ___ a training course at the moment.", 'doing', "do a training course ; am + -ing → doing.", 'Exercise 2 – Professional situations'],
            ["The manager has ___ an appointment with the supplier.", 'made', "make an appointment ; après has → made (jamais « maked »).", 'Exercise 2 – Professional situations'],
            ["We need to ___ improvements to the production process.", 'make', "make improvements.", 'Exercise 2 – Professional situations']
        ],
        // MAKE / DO, exercice 3 (corriger) : [phrase fausse ou juste, correction]
        MD_CORRIGER: [
            ["I need to make my homework.", "I need to do my homework."],
            ["The company does electronic equipment.", "The company makes electronic equipment."],
            ["He did a mistake in the calculation.", "He made a mistake in the calculation."],
            ["She made a lot of progress.", "CORRECT (make progress)."],
            ["The technician makes an inspection every day.", "The technician does an inspection every day."],
            ["I have to make some paperwork.", "I have to do some paperwork."],
            ["They did a decision yesterday.", "They made a decision yesterday."]
        ],
        MD_EXPRESSIONS: [
            ['make a decision', 'do homework'], ['make a mistake', 'do research'], ['make a profit', 'do a job'], ['make a plan', 'do business'], ['make an appointment', 'do an exercise'],
            ['make a complaint', 'do the shopping'], ['make progress', 'do your best'], ['make a phone call', 'do paperwork'], ['make a suggestion', 'do a task'], ['make an effort', 'do an inspection']
        ]
    };
})();
