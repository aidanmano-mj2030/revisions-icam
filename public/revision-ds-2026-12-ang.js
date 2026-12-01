/*
 * Studicam : contenu de la Révision DS d'anglais du samedi 5 décembre 2026 (A2), même jour que le
 * DS de CM (carte juste en dessous : ce fichier est chargé après revision-ds-2026-12-cm.js).
 *
 * Partie « Grammar » : trois fiches de cours (traduire « permettre » ; CAN, COULD, WILL BE ABLE TO ;
 * MAKE or DO), écrites par nous à partir des fiches distribuées en cours. Exercices : uniquement
 * les phrases des exercices complétés en classe, reprises telles quelles, avec la bonne réponse
 * (aucune phrase inventée). Les traductions français → anglais viennent de DeepL (deepl.com).
 * Partie « Vocabulary » : Technology – Equipment (encadré du manuel, mot → traduction), Airport
 * Chaos, What is Industry 4.0? et Technology and working practices (mot → définition et mot →
 * traduction DeepL ; les mots sans définition, seulement la traduction), plus les phrases
 * d'exercice complétées en classe et deux versions traduites par DeepL. Pas de formules.
 * Clés de progression : a2/ds/ds-2026-12-ang/<chapitre> et a2/ds/ds-2026-12-ang/examen-<filtre>.
 */
(function () {
    'use strict';
    const RD = window.StudicamRevisionDS;
    if (!RD) return;
    const { P, UL, NOTE, T, S } = RD.outils;

    // Propositions de MAKE / DO pour une forme donnée : la bonne, la même forme de l'autre verbe, deux autres formes
    const MD = {
        do: ['do', 'make', 'does', 'makes'], does: ['does', 'makes', 'do', 'make'], did: ['did', 'made', 'done', 'do'], done: ['done', 'made', 'did', 'make'], doing: ['doing', 'making', 'do', 'make'],
        make: ['make', 'do', 'makes', 'does'], makes: ['makes', 'does', 'make', 'do'], made: ['made', 'did', 'done', 'make'], making: ['making', 'doing', 'make', 'do']
    };
    const md = (phrase, rep, expl, src) => ({ q: phrase, opts: MD[rep].slice(), ok: [0], expl, src });
    const CCW = ['can', "can't", 'could', "couldn't", 'will be able to', "won't be able to"];
    const ccw = (phrase, rep, expl) => ({ q: phrase, opts: CCW.slice(), ok: [CCW.indexOf(rep)], expl, src: 'Exercise 1 – Complete the sentences' });
    // Vocabulaire de la fiche CAN / COULD, rangé dans la partie Vocabulary : [mot, définition, traduction DeepL]
    const DEF = [
        ['Connectivity', 'The connection between devices and systems', 'connectivité'],
        ['Sensor', 'A device that detects changes in its environment', 'capteur'],
        ['Data', 'Information collected by machines', 'données'],
        ['Remote monitoring', 'Observing or controlling equipment from another location', 'télésurveillance'],
        ['Automation', 'Using machines to perform tasks automatically', 'automatisation'],
        ['Downtime', 'The period when a machine is not working', "temps d'arrêt"],
        ['Predictive maintenance', 'Identifying possible equipment failures before they happen', 'maintenance prédictive'],
        ['Real-time', 'Information available immediately', 'temps réel']
    ];
    // « Permettre » : les quatre phrases traduites par DeepL, à compléter avec le bon verbe
    const perm = (q, opts, expl) => ({ q, opts, ok: [0], expl, src: 'TRANSLATE – phrases traduites par DeepL' });

    const GRAMMAR = [
        {
            id: 'permettre', code: 'PERMETTRE', titre: 'Traduire « permettre »', sous: 'Allow, let, permit · enable, make it possible · allow oneself, take the liberty',
            sections: [
                S('Trois sens, trois traductions', 'languages',
                    P(`En anglais, on ne traduit pas « permettre » toujours par le même verbe : on se demande d'abord <b>ce que la phrase veut dire</b>.`),
                    T(['Sens en français', 'Verbes anglais', 'Construction'], [
                        ['<b>Autoriser</b> quelqu\'un', 'ALLOW, LET, PERMIT', '<b>allow</b> sb <b>to</b> + verbe · <b>let</b> sb + verbe <b>sans to</b> · <b>permit</b> : plus formel, souvent au passif (<i>is not permitted</i>)'],
                        ['<b>Rendre possible</b>', 'ENABLE, MAKE IT POSSIBLE', '<b>enable</b> sb <b>to</b> + verbe · <b>enable</b> + nom · <b>make it possible to</b> + verbe'],
                        ['<b>Se permettre</b>', 'ALLOW ONESELF, TAKE THE LIBERTY', '<b>allow oneself</b> + nom (myself, himself…) · <b>take the liberty of</b> + verbe en <b>-ing</b>']
                    ]),
                    NOTE('Pièges', `<b>let</b> est irrégulier (let, let, let) et se construit sans <i>to</i> : <i>let me go</i>. Le pronom réfléchi s'accorde avec le sujet : <i>I allow myself</i>, <i>he allows himself</i>. « Si le temps le permet » se dit souvent simplement <i>weather permitting</i>.`)),
                S('Repérer le bon sens', 'search',
                    UL([
                        `Quelqu'un donne son accord à quelqu'un → <b>allow / let / permit</b>.`,
                        `Un outil, une technologie, une situation rend une action possible → <b>enable / make it possible</b>.`,
                        `On s'accorde soi-même quelque chose, ou on ose faire quelque chose poliment → <b>allow oneself / take the liberty of</b>.`
                    ]))
            ],
            qcm: [
                perm("My boss ___ me leave early on Fridays.", ['lets', 'allows', 'enables', 'permits'],
                    "let + me + verbe sans to : lets me leave. Allow, enable et permit demandent to (allows me to leave)."),
                perm("This app ___ you to share documents.", ['allows', 'lets', 'makes', 'takes'],
                    "allow + sb + to + verbe : allows you to share (DeepL). Let se construit sans to, make et take ne vont pas ici."),
                perm("I'm taking the liberty of ___ you.", ['contacting', 'contact', 'to contact', 'contacted'],
                    "take the liberty of + verbe en -ing : contacting."),
                perm("Weather ___, we'll go to the beach tomorrow.", ['permitting', 'permits', 'permitted', 'allowing'],
                    "weather permitting = « si le temps le permet », expression toute faite."),
                { calc: true, q: "Traduis : « Le patron me permet de partir tôt le vendredi. »", src: 'TRANSLATE',
                    steps: ["Sens : quelqu'un autorise quelqu'un → allow / let.", "Traduction DeepL : « My boss lets me leave early on Fridays. »", "À retenir : let + me + verbe sans to ; « le vendredi » (chaque semaine) → on Fridays."] },
                { calc: true, q: "Traduis : « Cette application permet le partage des documents. »", src: 'TRANSLATE',
                    steps: ["Sens : un outil rend une action possible.", "Traduction DeepL : « This app allows you to share documents. »", "Remarque : DeepL choisit allow ; la fiche de cours range ce sens avec enable / make it possible."] },
                { calc: true, q: "Traduis : « Je me permets de vous contacter. »", src: 'TRANSLATE',
                    steps: ["Sens : se permettre de faire quelque chose, poliment.", "Traduction DeepL : « I'm taking the liberty of contacting you. »", "À retenir : take the liberty of + verbe en -ing (contacting)."] },
                { calc: true, q: "Traduis : « Si le temps le permet, nous irions à la plage demain. »", src: 'TRANSLATE',
                    steps: ["Sens : si la situation le rend possible.", "Traduction DeepL : « Weather permitting, we'll go to the beach tomorrow. »", "À retenir : weather permitting = « si le temps le permet », expression toute faite."] }
            ]
        },
        {
            id: 'cancould', code: 'CAN / COULD', titre: 'CAN, COULD and WILL BE ABLE TO', sous: 'Capacité au présent, au passé, au futur · the connected factory',
            sections: [
                S('La règle', 'cpu',
                    T(['Forme', 'Emploi', 'Négation'], [
                        ['<b>CAN</b> + verbe', 'capacité ou possibilité <b>au présent</b>', '<b>can\'t</b> (cannot)'],
                        ['<b>COULD</b> + verbe', 'capacité ou possibilité <b>dans le passé</b>', '<b>couldn\'t</b>'],
                        ['<b>WILL BE ABLE TO</b> + verbe', 'capacité <b>dans le futur</b>', '<b>won\'t be able to</b>']
                    ]),
                    NOTE('Forme', `Après <b>can</b> et <b>could</b> : verbe à la base, <b>sans to</b>, sans -s, sans -ing, sans -ed (<i>can detect</i>, jamais <i>can to detect</i>). <b>Will can</b> n'existe pas : au futur, on dit <b>will be able to</b> + verbe, sans oublier <i>be</i> ni <i>to</i>.`)),
                S('Repères de temps', 'clock',
                    UL([
                        `<i>Twenty years ago, in the past, before…</i> → <b>could / couldn't</b>.`,
                        `<i>Today, modern, now…</i> → <b>can / can't</b>.`,
                        `<i>In the future, in a few years…</i> → <b>will be able to / won't be able to</b>.`
                    ]),
                    NOTE('Vocabulaire', `Les mots du texte (connectivity, sensor, data, downtime…) sont dans l'onglet Vocabulary, chapitre « Connectivity in industry ».`)),
                S('Reading – the connected factory (résumé)', 'factory',
                    P(`Le texte décrit une usine connectée : grâce à l'<b>Internet of Things (IoT)</b>, machines, capteurs et ordinateurs communiquent entre eux. Les capteurs mesurent température, pression, vitesse et vibrations, et les ingénieurs analysent ces données en temps réel. La maintenance prédictive permet de repérer les signes d'alerte et de réparer avant la panne. Autrefois, les ouvriers inspectaient les machines à la main ; aujourd'hui, les systèmes envoient des alertes sur le smartphone des techniciens. À l'avenir, l'IA et la 5G permettront de surveiller des usines entières à distance, avec des risques : cyberattaques, pannes de réseau, sécurité des données.`))
            ],
            qcm: [
                ccw("Modern industrial robots ___ perform repetitive tasks with great precision.", 'can', "Aujourd'hui (modern) : can."),
                ccw("Twenty years ago, factory managers ___ monitor production from their smartphones.", "couldn't", "Passé (twenty years ago), et impossible à l'époque : couldn't."),
                ccw("Connected sensors ___ detect abnormal vibrations in industrial machines.", 'can', "Capacité actuelle : can."),
                ccw("In the future, artificial intelligence ___ predict equipment failures before they happen.", 'will be able to', "Futur (in the future) : will be able to."),
                ccw("Before industrial automation, workers ___ control every machine from a central computer.", "couldn't", "Passé (before…), impossible : couldn't."),
                ccw("Engineers ___ use real-time data to improve production efficiency.", 'can', "Présent : can."),
                ccw("In a few years, factories ___ operate with fewer human interventions.", 'will be able to', "Futur (in a few years) : will be able to."),
                ccw("Traditional machines ___ communicate with other machines unless they are equipped with the appropriate technology.", "can't", "Présent, impossible sans équipement : can't."),
                ccw("With 5G connectivity, industrial robots ___ exchange information more quickly.", 'can', "Capacité actuelle : can."),
                { calc: true, q: "Exercise 2 – Transform the sentences : réécris chaque phrase avec le mot entre parenthèses.", src: 'Exercise 2',
                    steps: [
                        "1. Connected machines exchange information. (CAN) → Connected machines can exchange information.",
                        "2. Engineers did not monitor machines remotely 40 years ago. (COULDN'T) → Engineers couldn't monitor machines remotely 40 years ago.",
                        "3. Artificial intelligence may identify production problems automatically in the future. (WILL BE ABLE TO) → Artificial intelligence will be able to identify production problems automatically in the future.",
                        "4. Sensors detect temperature changes. (CAN) → Sensors can detect temperature changes.",
                        "5. In the past, factories did not collect real-time production data. (COULDN'T) → In the past, factories couldn't collect real-time production data.",
                        "6. Future industrial robots may work together without human intervention. (WILL BE ABLE TO) → Future industrial robots will be able to work together without human intervention."
                    ] },
                { calc: true, q: "Exercise 3 – Correct the mistake : « Smart sensors can to detect problems. »", src: 'Exercise 3',
                    steps: ["Après can, le verbe est à la base, sans to.", "→ Smart sensors can detect problems."] },
                { calc: true, q: "Reading comprehension (voir le résumé du texte) : réponds en anglais. 1. What is the Internet of Things (IoT)? 2. What types of information can industrial sensors collect? 3. How does predictive maintenance reduce downtime? 5. How does connectivity help engineers today?", src: 'Reading – The connected factory',
                    steps: [
                        "1. It is a network in which machines, sensors and computer systems can communicate with each other.",
                        "2. They can collect information about temperature, pressure, speed and vibration.",
                        "3. Engineers can identify warning signs and repair equipment before a failure occurs, instead of waiting for a breakdown.",
                        "5. Connected systems can send alerts directly to technicians' smartphones."
                    ] }
            ]
        },
        {
            id: 'makedo', code: 'MAKE / DO', titre: 'MAKE or DO?', sous: 'Créer ou faire une action · expressions à connaître · formes des deux verbes',
            sections: [
                S('La règle', 'hammer',
                    T(['Verbe', 'Idée', 'Exemples'], [
                        ['<b>MAKE</b>', '<b>créer, produire, fabriquer</b> quelque chose', 'make a product, make a decision, make a plan, make a mistake, make money'],
                        ['<b>DO</b>', '<b>réaliser une action, une tâche, une activité</b>', 'do homework, do a job, do research, do an exercise, do your best']
                    ]),
                    NOTE('Attention', `Il y a des exceptions : on apprend les expressions <b>en entier</b>, sans traduire mot à mot « faire ».`)),
                S('Les expressions', 'list',
                    T(['MAKE', 'DO'], [
                        ['make a decision', 'do homework'], ['make a mistake', 'do research'], ['make a profit', 'do a job'], ['make a plan', 'do business'], ['make an appointment', 'do an exercise'],
                        ['make a complaint', 'do the shopping'], ['make progress', 'do your best'], ['make a phone call', 'do paperwork'], ['make a suggestion', 'do a task'], ['make an effort', 'do an inspection']
                    ]),
                    P(`À ajouter : <b>make improvements</b> (améliorer), <b>do someone a favour</b> (rendre service).`)),
                S('Conjuguer MAKE et DO', 'repeat',
                    T(['Base', '3e pers. présent', 'Prétérit', 'Participe passé', '-ing'], [
                        ['make', 'makes', 'made', 'made', 'making'],
                        ['do', 'does', 'did', 'done', 'doing']
                    ]),
                    UL([
                        `<b>Made</b>, jamais « maked » : make est irrégulier.`,
                        `Après <b>have / has / haven't</b> → participe passé : <i>has made</i>, <i>haven't done</i> (pas « did »).`,
                        `Présent en -ing (<i>is / am … -ing</i>) → <i>making</i>, <i>doing</i>. Après <b>will</b> ou <b>to</b> → base verbale.`,
                        `Indice de temps : <i>yesterday, last week</i> → prétérit (made, did).`
                    ]))
            ],
            qcm: [
                md("I need to ___ my homework before tomorrow.", 'do', "do homework.", 'Exercise 1'),
                md("Our company ___ electronic components.", 'makes', "Produire : make, 3e personne → makes.", 'Exercise 1'),
                md("We must ___ a decision before Friday.", 'make', "make a decision ; après must, base verbale.", 'Exercise 1'),
                md("The technician ___ an inspection every morning.", 'does', "do an inspection, 3e personne → does.", 'Exercise 1'),
                md("She ___ a lot of mistakes in her first report.", 'makes', "make a mistake.", 'Exercise 1'),
                md("They want to ___ business with foreign companies.", 'do', "do business.", 'Exercise 1'),
                md("We need to ___ some research before starting the project.", 'do', "do research.", 'Exercise 1'),
                md("He always ___ his best at work.", 'does', "do your best, 3e personne → does.", 'Exercise 1'),
                md("The manager ___ a phone call to the client.", 'makes', "make a phone call.", 'Exercise 1'),
                md("Our team has ___ excellent progress this year.", 'made', "make progress ; après has → participe passé made.", 'Exercise 1'),
                md("I have to ___ some paperwork this afternoon.", 'do', "do paperwork.", 'Exercise 1'),
                md("The company ___ a profit last year.", 'made', "make a profit ; last year → prétérit made.", 'Exercise 1'),
                md("We need to ___ a plan for the new project.", 'make', "make a plan.", 'Exercise 1'),
                md("Can you ___ me a favour?", 'do', "do someone a favour.", 'Exercise 1'),
                md("The engineer ___ a lot of effort to solve the problem.", 'made', "make an effort ; récit au passé → made.", 'Exercise 1'),
                md("Last week, our team ___ an important decision.", 'made', "make a decision ; last week → prétérit made.", 'Exercise 2 – Professional situations'),
                md("Tomorrow, I will ___ an inspection of the building.", 'do', "do an inspection ; après will → base verbale.", 'Exercise 2 – Professional situations'),
                md("The company is ___ a lot of money this year.", 'making', "make money ; is + -ing → making.", 'Exercise 2 – Professional situations'),
                md("We haven't ___ enough research yet.", 'done', "do research ; après haven't → participe passé done.", 'Exercise 2 – Professional situations'),
                md("The technician ___ a mistake yesterday.", 'made', "make a mistake ; yesterday → prétérit made.", 'Exercise 2 – Professional situations'),
                md("I am ___ a training course at the moment.", 'doing', "do a training course ; am + -ing → doing.", 'Exercise 2 – Professional situations'),
                md("The manager has ___ an appointment with the supplier.", 'made', "make an appointment ; après has → made (jamais « maked »).", 'Exercise 2 – Professional situations'),
                md("We need to ___ improvements to the production process.", 'make', "make improvements.", 'Exercise 2 – Professional situations'),
                { calc: true, q: "Exercise 3 – Correct the mistakes (ou écris CORRECT) : 1. I need to make my homework. 2. The company does electronic equipment. 4. He did a mistake in the calculation. 5. She made a lot of progress. 6. The technician makes an inspection every day. 7. I have to make some paperwork. 8. They did a decision yesterday.", src: 'Exercise 3',
                    steps: [
                        "1. I need to do my homework.",
                        "2. The company makes electronic equipment.",
                        "4. He made a mistake in the calculation.",
                        "5. CORRECT (make progress).",
                        "6. The technician does an inspection every day.",
                        "7. I have to do some paperwork.",
                        "8. They made a decision yesterday."
                    ] }
            ]
        }
    ];

    // ---------- Vocabulary ----------
    // Mot → traduction (encadré du manuel) ou mot → définition (fiche Airport Chaos), trois intrus pris dans la même liste.
    const associer = (liste, k, consigne, src) => {
        const n = liste.length;
        const autres = [1, Math.floor(n / 2), n - 1].map((d) => liste[(k + d) % n][1]); // trois décalages distincts et non nuls dès 4 mots
        return { q: `${consigne} « ${liste[k][0]} »`, opts: [liste[k][1]].concat(autres), ok: [0], expl: `${liste[k][0]} : ${liste[k][1]}.`, src };
    };
    const EQUIP = [
        ['device', 'appareil, dispositif'], ['software', 'logiciel'], ['hardware', 'matériel informatique'], ['printer', 'imprimante'],
        ['copier', 'photocopieuse'], ['function (n / vb)', 'fonction / fonctionner'], ['feature', 'caractéristique'], ['keyboard', 'clavier'],
        ['laptop', 'ordinateur portable'], ['mouse', 'souris'], ['screen', 'écran'], ['monitor', 'moniteur'], ['voicemail', 'messagerie vocale'],
        ['swipe (vb)', 'faire défiler'], ['click (vb)', 'cliquer'], ['drag and drop (vb)', 'glisser-déposer'], ['plug in (vb)', 'brancher'],
        ['unplug (vb)', 'débrancher'], ['crash (vb)', 'tomber en panne (PC)'], ['share (vb)', 'partager']
    ];
    // [mot, définition, exemple, traduction DeepL]
    const AIRPORT = [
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
    ];
    // Industry 4.0, exercice 1 : [mot, définition, traduction DeepL]
    const INDUS = [
        ['mechanisation', 'introducing automatic devices into a process', 'mécanisation'],
        ['assembly line', 'production process with pre-defined steps for machines and workers', 'chaîne de montage'],
        ['digitisation', 'conversion from analog to digital', 'numérisation'],
        ['manufacturing', 'producing goods', 'fabrication'],
        ['business', 'commercial, industrial, or professional activity', 'entreprise'],
        ['networking', 'connecting objects or people', 'mise en réseau']
    ];
    // Mots de la frise sans définition : [mot, traduction DeepL]
    const FRISE = [
        ['steam power', 'énergie à vapeur'], ['weaving loom', 'métier à tisser'], ['mass production', 'production de masse'],
        ['electrical energy', 'énergie électrique'], ['automation', 'automatisation'], ['computers and electronics', 'informatique et électronique'],
        ['cyber physical systems', 'systèmes cyber-physiques'], ['Internet of Things', 'Internet des objets'], ['networks', 'réseaux']
    ];
    // Unit 6, Technology and working practices, exercice 2 : [mot, définition, traduction DeepL]
    const TERMS = [
        ['asset', 'something owned by a company that may generate cash flow, reduce expenses or improve sales', 'actif'],
        ['embedded', 'firmly fixed inside', 'embarqué'],
        ['routing', 'finding the best path for the data to travel over a network', 'routage'],
        ['unfold', 'gradually develop', 'déploiement'],
        ['wayfinding', 'travelling between two locations using environmental or spatial signs', 'orientation'],
        ['scheduling', 'planning', 'planification'],
        ['rollout', 'making a product or service available for the 1st time', 'mise en service']
    ];
    // Encadrés « Keywords » du manuel (traductions du manuel) : [mot, traduction]
    const KW_IIOT = [
        ['an asset', 'une ressource (ici)'], ['a computing device', 'un appareil informatique'], ['faulty', 'défectueux'], ['to hamper', 'entraver'],
        ['to occur', 'se produire'], ['predictive maintenance', "l'entretien prédictif"], ['a rollout', 'un déploiement']
    ];
    const KW_ADD = [
        ['a blueprint', 'un plan, une épure'], ['forging', 'le forgeage'], ['a layer', 'une couche'], ['materials', 'les matériaux'],
        ['moulding', 'le moulage'], ['a process', 'un procédé'], ['a standard means', 'une méthode standardisée'], ['a tool', 'un outil']
    ];
    const ETAPES = ['Industry 1.0 (1784)', 'Industry 2.0 (1870)', 'Industry 3.0 (1969)', 'Industry 4.0 (today)'];
    const etape = (mot, k, expl) => ({ q: `In the timeline, which stage of industry does « ${mot} » belong to?`, opts: ETAPES.slice(), ok: [k], expl, src: 'Exercise 3 – Match the words with the stage of industry' });
    const paires = (liste, i) => liste.map((l) => [l[0], l[i]]);

    const VOCAB = [
        {
            id: 'equipment', code: 'EQUIPMENT', titre: 'Technology – Equipment', sous: 'Le matériel : appareils, logiciels, périphériques et verbes de l\'informatique',
            sections: [
                S('Les noms', 'monitor',
                    T(['English', 'Français'], EQUIP.slice(0, 13).map(([e, f]) => [`<b>${e}</b>`, f]))),
                S('Les verbes', 'mouse-pointer-click',
                    T(['English', 'Français'], EQUIP.slice(13).map(([e, f]) => [`<b>${e}</b>`, f])),
                    NOTE('À retenir', `<b>function</b> est à la fois un nom (une fonction) et un verbe (fonctionner). <b>Hardware</b> et <b>software</b> sont indénombrables : pas de -s, pas de <i>a</i>. <b>Feature</b> = une caractéristique, une fonctionnalité d'un appareil.`))
            ],
            qcm: EQUIP.map((_, k) => associer(EQUIP, k, 'Traduction de', 'Vocabulaire – Equipment')).concat([
                { q: "What are the main ___ and ___ of this new smartphone?", opts: ['functions … features', 'function … feature', 'devices … hardware', 'screens … software'], ok: [0], src: 'Exercice 1 – Les mots à connaître : Equipment',
                    expl: "functions and features : les fonctions et caractéristiques ; au pluriel (« the main… »)." }
            ])
        },
        {
            id: 'airport', code: 'AIRPORT', titre: 'Airport Chaos', sous: 'Retards, annulations et pannes à l\'aéroport',
            sections: [
                S('Vocabulary : Airport Chaos', 'plane',
                    T(['Word / expression', 'Meaning', 'Example', 'Traduction (DeepL)'], AIRPORT.map(([w, m, ex, fr]) => [`<b>${w}</b>`, m, `<i>${ex}</i>`, fr])),
                    NOTE('Useful expression', `<i>« It was Friday the 13th – what could possibly go wrong? »</i> : phrase ironique, dite après une série d'événements malheureux.`))
            ],
            qcm: AIRPORT.map((_, k) => associer(AIRPORT, k, 'Meaning of', 'Vocabulary – Airport Chaos'))
                .concat(AIRPORT.map((_, k) => associer(paires(AIRPORT, 3), k, 'Traduction de', 'Vocabulary – Airport Chaos (traduction DeepL)')))
                .concat([
                    { q: "My connecting flight leaves in four hours, so I have a long ___.", opts: ['layover', 'backlog', 'outage', 'refund'], ok: [0], src: 'Vocabulary practice',
                        expl: "layover : a stop between two flights." }
                ])
        },
        {
            id: 'connectivity', code: 'CONNECTIVITY', titre: 'Connectivity in industry', sous: 'Le vocabulaire de l\'usine connectée (fiche CAN / COULD)',
            sections: [
                S('Les mots et leur définition', 'wifi',
                    T(['Word', 'Definition', 'Traduction (DeepL)'], DEF.map(([w, d, fr]) => [`<b>${w}</b>`, d, fr])))
            ],
            qcm: DEF.map((_, k) => associer(paires(DEF, 1), k, 'Definition of', 'Vocabulary – connectivity in industry'))
                .concat(DEF.map((_, k) => associer(paires(DEF, 2), k, 'Traduction de', 'Connectivity in industry (traduction DeepL)')))
        },
        {
            id: 'industry', code: 'INDUSTRY 4.0', titre: 'What is Industry 4.0?', sous: 'Les quatre révolutions industrielles · mots et définitions · version',
            sections: [
                S('La frise des révolutions industrielles', 'factory',
                    T(['Étape', 'Ce qu\'elle apporte'], [
                        ['<b>Industry 1.0</b> (1784)', 'mechanisation · steam power · weaving loom'],
                        ['<b>Industry 2.0</b> (1870)', 'assembly line · mass production · electrical energy'],
                        ['<b>Industry 3.0</b> (1969)', 'automation · computers and electronics'],
                        ['<b>Industry 4.0</b> (today)', 'Cyber Physical Systems · Internet of Things · networks']
                    ]),
                    NOTE('Industry 4.0', `<i>It is the extension of the Internet of Things into the industrial world and its processes.</i> (Traduction DeepL : « Il s'agit de l'extension de l'Internet des objets au monde industriel et à ses processus. »)`)),
                S('Mots et définitions', 'book-a',
                    T(['Word', 'Definition', 'Traduction (DeepL)'], INDUS.map(([w, d, fr]) => [`<b>${w}</b>`, d, fr]))),
                S('Les autres mots de la frise', 'languages',
                    T(['Word', 'Traduction (DeepL)'], FRISE.map(([w, fr]) => [`<b>${w}</b>`, fr]))),
                S('Le texte : the evolution of industry', 'file-text',
                    P(`<i>The first industrial revolution brought <b>mechanisation</b>, the second led to the development of the <b>assembly line</b> and mass production, the third brought <b>digitisation</b>. Now, the <b>networking</b> of real and virtual worlds is gradually becoming the Internet of Things (IoT). This is known as the fourth industrial revolution or Industry 4.0, with the enormous potential to decisively transform <b>manufacturing</b> processes and <b>business</b> models.</i>`))
            ],
            qcm: INDUS.map((_, k) => associer(paires(INDUS, 1), k, 'Definition of', 'Exercise 1 – Match the words with their definitions'))
                .concat(INDUS.map((_, k) => associer(paires(INDUS, 2), k, 'Traduction de', 'Industry 4.0 (traduction DeepL)')))
                .concat(FRISE.map((_, k) => associer(FRISE, k, 'Traduction de', 'Industry 4.0 – la frise (traduction DeepL)')))
                .concat([
                    etape('mechanisation', 0, "Industry 1.0 : mechanisation, avec la machine à vapeur et le métier à tisser."),
                    etape('assembly line', 1, "Industry 2.0 : assembly line, avec l'énergie électrique."),
                    etape('mass production', 1, "Industry 2.0 : mass production, grâce à la chaîne de montage."),
                    etape('automation', 2, "Industry 3.0 : automation, avec l'informatique et l'électronique."),
                    etape('Internet of Things', 3, "Industry 4.0 : Internet of Things, avec les systèmes cyber-physiques."),
                    etape('networks', 3, "Industry 4.0 : networks."),
                    { calc: true, q: "Exercise 2 – Fill in the blanks with the words from question 1 : The first industrial revolution brought ___, the second led to the development of the ___ and mass production, the third brought ___. Now, the ___ of real and virtual worlds is gradually becoming the Internet of Things (IoT). This is known as the fourth industrial revolution or Industry 4.0, with the enormous potential to decisively transform ___ processes and ___ models.", src: 'Exercise 2 – Fill in the blanks',
                        steps: ["mechanisation · assembly line · digitisation · networking · manufacturing · business"] },
                    { calc: true, q: "Version : traduis en français le texte de l'exercice 2 (The first industrial revolution brought mechanisation…).", src: 'Version (traduction DeepL)',
                        steps: [
                            "La première révolution industrielle a marqué le début de la mécanisation, la deuxième a conduit au développement de la chaîne de montage et de la production de masse, et la troisième a donné naissance à la numérisation.",
                            "Aujourd'hui, l'interconnexion entre les mondes réel et virtuel prend progressivement la forme de l'Internet des objets (IoT).",
                            "Ce phénomène, connu sous le nom de quatrième révolution industrielle ou Industrie 4.0, recèle un immense potentiel susceptible de transformer de manière décisive les processus de fabrication et les modèles économiques."
                        ] },
                    { calc: true, q: "Version : « It is the extension of the Internet of Things into the industrial world and its processes. »", src: 'Version (traduction DeepL)',
                        steps: ["Il s'agit de l'extension de l'Internet des objets au monde industriel et à ses processus."] }
                ])
        },
        {
            id: 'terms', code: 'WORKING TERMS', titre: 'Technology and working practices', sous: 'Asset, embedded, routing, unfold, wayfinding, scheduling, rollout',
            sections: [
                S('Les mots et leur définition', 'book-a',
                    T(['Term', 'Definition', 'Traduction (DeepL)'], TERMS.map(([w, d, fr]) => [`<b>${w}</b>`, d, fr])),
                    NOTE('Attention', `Hors contexte, DeepL traduit <b>unfold</b> par « déploiement » ; avec la définition du cours (<i>gradually develop</i>), le verbe veut dire « se dérouler, se développer peu à peu ».`))
            ],
            qcm: TERMS.map((_, k) => associer(paires(TERMS, 1), k, 'Definition of', 'Exercise 2 – Match the terms with their definitions'))
                .concat(TERMS.map((_, k) => associer(paires(TERMS, 2), k, 'Traduction de', 'Technology and working practices (traduction DeepL)')))
        },
        {
            id: 'keywords', code: 'KEYWORDS', titre: 'Keywords : IIoT and additive manufacturing', sous: 'Les mots des deux encadrés « Keywords » du manuel, avec leur traduction',
            sections: [
                S('Keywords : the Industrial Internet of Things (IIoT)', 'cpu',
                    T(['Word', 'Traduction (manuel)'], KW_IIOT.map(([w, fr]) => [`<b>${w}</b>`, fr]))),
                S('Keywords : additive manufacturing', 'printer',
                    T(['Word', 'Traduction (manuel)'], KW_ADD.map(([w, fr]) => [`<b>${w}</b>`, fr])),
                    NOTE('Même mot, autre traduction', `Ici le manuel traduit <b>asset</b> par « une ressource », <b>rollout</b> par « un déploiement » et <b>predictive maintenance</b> par « l'entretien prédictif ». Dans les autres chapitres, DeepL donne « actif », « mise en service » et « maintenance prédictive » : le sens dépend du contexte.`))
            ],
            qcm: KW_IIOT.map((_, k) => associer(KW_IIOT, k, 'Traduction de', 'Keywords – IIoT'))
                .concat(KW_ADD.map((_, k) => associer(KW_ADD, k, 'Traduction de', 'Keywords – additive manufacturing')))
        }
    ];

    // Le moteur ne mélange pas les propositions : permutation fixe, selon le texte de la question.
    const hacher = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
    GRAMMAR.concat(VOCAB).forEach(ch => ch.qcm.forEach(q => {
        if (q.calc || !Array.isArray(q.opts)) return;
        let g = hacher(q.q);
        const ordre = q.opts.map((_, i) => i);
        for (let i = ordre.length - 1; i > 0; i--) { g = Math.imul(g ^ (g >>> 15), 2246822507) >>> 0; const j = g % (i + 1); [ordre[i], ordre[j]] = [ordre[j], ordre[i]]; }
        const bons = new Set(q.ok);
        q.opts = ordre.map(i => q.opts[i]);
        q.ok = ordre.map((i, k) => (bons.has(i) ? k : -1)).filter(k => k >= 0);
    }));

    const PARTIES = {
        vocab: { titre: 'Anglais : vocabulary', court: 'Vocabulary', icone: 'languages', sujets: VOCAB,
            intro: `Le vocabulaire vu en cours : le matériel informatique, les problèmes à l'aéroport, l'Industrie 4.0, les termes de « Technology and working practices » et les encadrés « Keywords » du manuel. Les mots qui ont une définition se révisent deux fois (définition, puis traduction), les autres seulement en traduction. Les traductions viennent de DeepL, sauf celles des encadrés du manuel (Equipment et Keywords).` },
        grammar: { titre: 'Anglais : grammar', court: 'Grammar', icone: 'book-open', sujets: GRAMMAR,
            intro: `Les trois fiches de grammaire vues en cours : traduire « permettre », CAN / COULD / WILL BE ABLE TO, MAKE or DO. Les exercices reprennent exactement les phrases des fiches, avec la bonne réponse ; les traductions viennent de DeepL.` }
    };

    RD.enregistrer({
        id: 'ds-2026-12-ang', annee: 'a2', date: new Date(2026, 11, 5), libelle: 'samedi 5 décembre 2026',
        titre: "DS d'anglais", titrePage: "Révision DS : anglais",
        resume: "Examen blanc, vocabulaire (equipment, airport chaos, connectivity, industry 4.0, working practices, keywords), grammaire (permettre, can / could, make or do), exercices du cours corrigés.",
        intro: "Le même jour que le DS de CM. Les QCM se corrigent au clic (Entraînement) ou à la fin (Mode DS), les exercices de réécriture et de traduction montrent la correction.",
        parties: PARTIES, ordre: ['vocab', 'grammar'], filtres: [['tout', 'Tout'], ['vocab', 'Vocabulary'], ['grammar', 'Grammar']],
        onglets: { vocab: 'Vocabulary', grammar: 'Grammar' },
        chap: { vocab: 'equipment', grammar: 'permettre' },
        matiere: () => 'ang',
        formules: [], dsBlancs: []
    });
})();
