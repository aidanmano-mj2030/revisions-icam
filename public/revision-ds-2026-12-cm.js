/*
 * Studicam : contenu de la Révision DS du samedi 5 décembre 2026 (A2, construction mécanique).
 *
 * Chargé par index.html juste après revision-ds.js, qui l'affiche (voir « Ajouter une
 * Révision DS » dans le README). Programme annoncé : tout le CM d'A1, plus le CM d'A2 vu
 * jusqu'ici (engrenages, cinématique d'un point, inertie, torseurs cinétique et dynamique,
 * énergie cinétique). Parties :
 *   - CM A2 : cinématique d'un point, inertie, cinétique et dynamique, engrenages.
 *   - CM A1 : torseurs et liaisons, statique, cinématique graphique, cotation.
 *   - Anciens DS n°2 : DS du 10/12/2022 (roue sur un cercle, transmission) et du 23/11/2024
 *     (mortaiseuse, bras manipulateur), avec leurs questions de cours. Énoncés reformulés,
 *     corrections refaites et vérifiées par calcul symbolique. Aucun nom d'élève.
 *     Ces DS n'avaient pas encore la dynamique : un exercice de treuil la couvre.
 * Notations du cours de M. Pouget (S727 Cinétique). Clés de progression :
 * a2/ds/ds-2026-12-cm/<chapitre> et a2/ds/ds-2026-12-cm/examen-<filtre>.
 */
(function () {
    'use strict';
    const RD = window.StudicamRevisionDS;
    if (!RD) return;
    const { R, P, UL, NOTE, F, T, S } = RD.outils;

    // ==========================================
    // CM A2 : cours
    // ==========================================
    const A2 = [
        {
            id: 'point', code: 'CM A2 · 1', titre: "Cinématique d'un point", sous: 'Dérivation dans un repère mobile, trois méthodes de calcul de la vitesse, accélération, Coriolis',
            sections: [
                S('Dériver un vecteur dans un repère mobile', 'move-3d',
                    F(R`\left.\dfrac{d\vec u}{dt}\right|_{R_0} = \left.\dfrac{d\vec u}{dt}\right|_{R_1} + \vec\Omega_{1/0}\wedge\vec u`, `u vecteur quelconque · R<sub>0</sub> repère fixe · R<sub>1</sub> repère mobile · Ω<sub>1/0</sub> vecteur rotation de R<sub>1</sub> par rapport à R<sub>0</sub>`),
                    UL([
                        `Un vecteur de base de R<sub>1</sub> est fixe dans R<sub>1</sub> : sa dérivée dans R<sub>1</sub> est nulle. Exemple, rotation ψ autour de k<sub>0</sub> : d i<sub>1</sub>/dt|<sub>R0</sub> = ψ' k<sub>0</sub> ∧ i<sub>1</sub> = <b>ψ' j<sub>1</sub></b> et d j<sub>1</sub>/dt|<sub>R0</sub> = <b>−ψ' i<sub>1</sub></b>.`,
                        `<b>Graphe de changement de repère</b> (figure plane) : on dessine la base 1 tournée d'un angle positif par rapport à la base 0, autour du vecteur commun, qui pointe vers soi. Il donne les projections (cos, sin) et le vecteur rotation.`,
                        `Composition des rotations : <b>Ω<sub>2/0</sub> = Ω<sub>2/1</sub> + Ω<sub>1/0</sub></b>.`
                    ])),
                S('Les trois méthodes pour une vitesse', 'gauge',
                    T(['Méthode', 'Équation', 'Quand ?'], [
                        ['<b>Définition</b> (dérivation)', 'V<sub>M,2/0</sub> = d OM / dt |<sub>R0</sub>, avec O fixe dans R<sub>0</sub>', 'on connaît OM en fonction des paramètres'],
                        ['<b>Composition</b> des vitesses', 'V<sub>M,2/0</sub> = V<sub>M,2/1</sub> + V<sub>M,1/0</sub>', 'mouvements emboîtés (bras, vérin)'],
                        ['<b>Distribution</b> (champ des vitesses)', 'V<sub>B,S/R</sub> = V<sub>A,S/R</sub> + Ω<sub>S/R</sub> ∧ AB', 'on connaît la vitesse d\'un autre point du même solide']
                    ]),
                    NOTE('Roulement sans glissement', `En A, point de contact entre S<sub>2</sub> et S<sub>1</sub> : <b>V<sub>A,2/1</sub> = 0</b>. C'est la relation qui lie les paramètres (par exemple θ' à ψ').`)),
                S('Accélération et Coriolis', 'zap',
                    F(R`\vec\Gamma_{M,2/0} = \left.\dfrac{d\vec V_{M,2/0}}{dt}\right|_{R_0}`, `Γ accélération (gamma majuscule) · V vitesse · toujours dériver dans le repère fixe`),
                    F(R`\vec\Gamma_{M,2/0} = \vec\Gamma_{M,2/1} + \vec\Gamma_{M,1/0} + 2\,\vec\Omega_{1/0}\wedge\vec V_{M,2/1}`, `Composition des accélérations · le dernier terme est l'accélération de Coriolis · 2/1 mouvement relatif · 1/0 mouvement d'entraînement`),
                    UL([
                        `Point en rotation autour d'un axe fixe, rayon R : V = R ω (tangente), Γ<sub>t</sub> = R ω' (tangentielle), Γ<sub>n</sub> = R ω² (normale, vers le centre).`,
                        `Dans une accélération développée, les termes de Coriolis se reconnaissent : <b>2 × (dérivée d'un paramètre d'entraînement) × (dérivée d'un paramètre relatif)</b>, par exemple 2 R<sub>2</sub> ψ' θ' cos θ.`
                    ]),
                    T(['Lettre', 'Symbole', 'Utilisation'], [
                        ['Gamma majuscule', 'Γ', 'vecteur accélération'],
                        ['Oméga majuscule', 'Ω', 'vecteur rotation'],
                        ['Oméga minuscule', 'ω', 'vitesse angulaire (composante de rotation, rad/s)']
                    ]))
            ],
            qcm: [
                { q: "La formule de dérivation d'un vecteur u dans un repère mobile s'écrit :", opts: ["du/dt|R0 = du/dt|R1 + Ω1/0 ∧ u", "du/dt|R0 = du/dt|R1 − Ω1/0 ∧ u", "du/dt|R0 = Ω1/0 ∧ u", "du/dt|R0 = du/dt|R1 + u ∧ Ω0/1 ∧ u"], ok: [0], expl: "La dérivée dans R1 est nulle pour un vecteur de base de R1." },
                { q: "Rotation ψ autour de k0 = k1. Que vaut d i1/dt dans R0 ?", opts: ["ψ' j1", "−ψ' j1", "ψ' i1", "0"], ok: [0], expl: "ψ' k1 ∧ i1 = ψ' j1." },
                { q: "Rotation ψ autour de k0 = k1. Que vaut d j1/dt dans R0 ?", opts: ["−ψ' i1", "ψ' i1", "ψ' k1", "0"], ok: [0], expl: "ψ' k1 ∧ j1 = −ψ' i1." },
                { q: "Laquelle est la loi de distribution des vitesses ?", opts: ["VB = VA + Ω ∧ AB", "VB = VA + AB ∧ Ω", "VB = VA + Ω · AB", "VB = VA − Ω ∧ BA"], ok: [0], expl: "Ou VB = VA + BA ∧ Ω (BABAR) : c'est la même chose.", src: 'DS du 23/11/2024' },
                { q: "Composition des vitesses pour un point M de 2, avec 1 intermédiaire :", opts: ["VM,2/0 = VM,2/1 + VM,1/0", "VM,2/0 = VM,2/1 − VM,1/0", "VM,2/0 = VM,1/0", "VM,2/0 = VM,2/1 ∧ VM,1/0"], ok: [0], expl: "Mouvement relatif + mouvement d'entraînement." },
                { q: "La condition de roulement sans glissement de 2 sur 1 au point de contact A s'écrit :", opts: ["VA,2/1 = 0", "VA,2/0 = 0", "Ω2/1 = 0", "ΓA,2/1 = 0"], ok: [0], expl: "Si 1 est fixe, cela donne aussi VA,2/0 = 0.", src: 'DS du 10/12/2022' },
                { q: "Dans la composition des accélérations, le terme de Coriolis vaut :", opts: ["2 Ω1/0 ∧ VM,2/1", "Ω1/0 ∧ VM,2/1", "2 Ω2/1 ∧ VM,1/0", "Ω1/0 ∧ (Ω1/0 ∧ OM)"], ok: [0], expl: "Rotation d'entraînement × vitesse relative, multiplié par 2.", src: 'DS du 10/12/2022 et du 23/11/2024' },
                { q: "Le symbole Γ (gamma majuscule) désigne :", opts: ["le vecteur accélération", "le vecteur rotation", "la vitesse angulaire", "le torseur cinétique"], ok: [0], expl: "Ω : vecteur rotation ; ω : vitesse angulaire.", src: 'DS du 23/11/2024' },
                { q: "Un point à R du centre d'un disque qui tourne à ω constante a une accélération :", opts: ["R ω², dirigée vers le centre", "nulle, puisque ω est constante", "R ω, tangente", "R ω², tangente"], ok: [0], expl: "La direction de la vitesse change : accélération normale R ω²." },
                { calc: true, q: "Un disque de rayon R = 0,2 m tourne autour de son axe fixe à ω = 10 rad/s, avec ω' = 5 rad/s². Vitesse et accélérations d'un point de la périphérie ?",
                    steps: ["Vitesse : V = R ω = 0,2 × 10 = 2 m/s, tangente au cercle.", "Accélération tangentielle : Γt = R ω' = 0,2 × 5 = 1 m/s².", "Accélération normale : Γn = R ω² = 0,2 × 100 = 20 m/s², vers le centre.", "Norme : √(1² + 20²) ≈ 20,02 m/s²."] }
            ]
        },
        {
            id: 'inertie', code: 'CM A2 · 2', titre: "L'inertie", sous: "Centre d'inertie, matrice d'inertie, symétries, Huygens, solides usuels",
            sections: [
                S("Matrice d'inertie", 'box',
                    F(R`I_O(S) = \begin{pmatrix} A & -F & -E \\ -F & B & -D \\ -E & -D & C \end{pmatrix}_{(\vec x, \vec y, \vec z)}`, `A = ∫(y² + z²) dm · B = ∫(x² + z²) dm · C = ∫(x² + y²) dm (moments d'inertie, toujours positifs) · D = ∫yz dm · E = ∫xz dm · F = ∫xy dm (produits d'inertie) · unité kg·m²`),
                    UL([
                        `Plan de symétrie (O, x, y) : les produits qui contiennent z sont nuls, <b>D = E = 0</b>.`,
                        `Axe de révolution (O, z) : <b>A = B</b> et <b>D = E = F = 0</b> (matrice diagonale).`,
                        `La matrice dépend du point et de la base : toujours écrire en indice le point et la base.`
                    ])),
                S('Huygens et solides usuels', 'circle',
                    F(R`I_{\Delta} = I_{G\Delta} + m\,d^2`, `Théorème de Huygens · Δ axe quelconque · GΔ axe parallèle à Δ passant par G (centre d'inertie) · m masse · d distance entre les deux axes`),
                    T(['Solide', "Moment d'inertie"], [
                        ['Cylindre plein (ou disque), autour de son axe', '½ m R²'],
                        ['Cylindre creux mince, autour de son axe', 'm R²'],
                        ['Tige de longueur L, autour d\'un axe en son milieu', 'm L² / 12'],
                        ['Tige de longueur L, autour d\'un axe à son extrémité', 'm L² / 3 (Huygens : m L²/12 + m (L/2)²)'],
                        ['Sphère pleine, autour d\'un diamètre', '2/5 m R²']
                    ]),
                    NOTE('Méthode', `Solide composé : calculer chaque morceau à son propre centre, le ramener au point voulu par Huygens, puis additionner (soustraire pour un trou).`))
            ],
            qcm: [
                { q: "Le moment d'inertie A autour de l'axe (O, x) vaut :", opts: ["∫(y² + z²) dm", "∫(x² + y²) dm", "∫x² dm", "∫xy dm"], ok: [0], expl: "Distance au carré à l'axe x." },
                { q: "Un solide a le plan (O, x, y) pour plan de symétrie. Quels produits d'inertie sont nuls ?", opts: ["D et E", "F seulement", "D, E et F", "Aucun"], ok: [0], expl: "D = ∫yz dm et E = ∫xz dm contiennent z." },
                { q: "Un solide de révolution d'axe (O, z) a une matrice en O :", opts: ["diagonale, avec A = B", "diagonale, avec A = B = C", "pleine", "diagonale, avec B = C"], ok: [0], expl: "D = E = F = 0 et A = B." },
                { q: "Moment d'inertie d'un disque plein autour de son axe ?", opts: ["½ m R²", "m R²", "¼ m R²", "2/5 m R²"], ok: [0], expl: "m R² pour un anneau mince." },
                { q: "Moment d'inertie d'une tige autour d'un axe perpendiculaire passant par une extrémité ?", opts: ["m L² / 3", "m L² / 12", "m L² / 2", "m L²"], ok: [0], expl: "Huygens : m L²/12 + m (L/2)² = m L²/3." },
                { q: "Le théorème de Huygens s'écrit :", opts: ["IΔ = IGΔ + m d²", "IΔ = IGΔ − m d²", "IΔ = IGΔ + m d", "IΔ = m d²"], ok: [0], expl: "L'inertie est minimale autour d'un axe qui passe par G." },
                { calc: true, q: "Disque plein de masse 2 kg et de rayon 0,1 m. Moment d'inertie autour d'un axe parallèle à son axe, à 0,3 m de son centre ?",
                    steps: ["Autour de son axe : I_G = ½ m R² = ½ × 2 × 0,01 = 0,01 kg·m².", "Huygens : I = I_G + m d² = 0,01 + 2 × 0,09 = 0,01 + 0,18.", "I = 0,19 kg·m² : l'essentiel vient du décalage."] }
            ]
        },
        {
            id: 'cinetique', code: 'CM A2 · 3', titre: 'Cinétique et dynamique', sous: 'Torseur cinétique, torseur dynamique, énergie cinétique, Koenig, PFD',
            sections: [
                S('Torseur cinétique', 'rotate-3d',
                    F(R`\{\mathcal{C}_{S/R}\} = \left\{\begin{matrix} \vec R_c = m\,\vec V_{G,S/R} \\ \vec\sigma_{A,S/R} = m\,\vec{AG}\wedge\vec V_{A,S/R} + I_A(S)\cdot\vec\Omega_{S/R} \end{matrix}\right\}_A`, `R<sub>c</sub> résultante cinétique (quantité de mouvement, kg·m/s) · σ<sub>A</sub> moment cinétique en A (kg·m²/s) · G centre d'inertie · I<sub>A</sub>(S) matrice d'inertie en A · Ω vecteur rotation`),
                    UL([
                        `<b>A fixe</b> dans R ou <b>A = G</b> : σ<sub>A</sub> = I<sub>A</sub>(S) · Ω<sub>S/R</sub>.`,
                        `Changement de point (BABAR) : σ<sub>B</sub> = σ<sub>A</sub> + BA ∧ m V<sub>G</sub>.`
                    ])),
                S('Torseur dynamique', 'activity',
                    F(R`\{\mathcal{D}_{S/R}\} = \left\{\begin{matrix} \vec R_d = m\,\vec\Gamma_{G,S/R} \\ \vec\delta_{A,S/R} = \left.\dfrac{d\vec\sigma_{A,S/R}}{dt}\right|_R + m\,\vec V_{A/R}\wedge\vec V_{G,S/R} \end{matrix}\right\}_A`, `R<sub>d</sub> résultante dynamique (kg·m/s² = N) · δ<sub>A</sub> moment dynamique en A (N·m) · V<sub>A/R</sub> vitesse du point A lui-même`),
                    UL([
                        `<b>A fixe</b> ou <b>A = G</b> : δ<sub>A</sub> = dσ<sub>A</sub>/dt (le second terme s'annule).`,
                        `<b>PFD</b> : {actions extérieures sur S} = {D<sub>S/R</sub>} en un même point. Résultante : ΣF = m Γ<sub>G</sub>. Moment : ΣM<sub>A</sub> = δ<sub>A</sub>.`,
                        `Rotation autour d'un axe fixe Δ (principal d'inertie) : ΣM<sub>Δ</sub> = J<sub>Δ</sub> ω'.`
                    ])),
                S('Énergie cinétique et Koenig', 'battery-charging',
                    F(R`T_{S/R} = \tfrac12\,\{\mathcal{C}_{S/R}\}\otimes\{\mathcal{V}_{S/R}\} = \tfrac12\left(m\,\vec V_{G}\cdot\vec V_{A} + \vec\sigma_{A}\cdot\vec\Omega\right)`, `T énergie cinétique (J), scalaire positif, indépendant du point A · comoment du torseur cinétique et du torseur cinématique`),
                    T(['Mouvement', 'Énergie cinétique'], [
                        ['Translation', 'T = ½ m V²'],
                        ['Rotation autour d\'un axe fixe Δ', 'T = ½ J<sub>Δ</sub> ω²'],
                        ['Quelconque (Koenig)', 'T = ½ m V<sub>G</sub>² + ½ Ω · I<sub>G</sub> · Ω']
                    ]),
                    UL([
                        `<b>Koenig</b> : mouvement = déplacement de G (masse concentrée en G) + mouvement propre autour de G. Vrai pour σ, δ et T.`,
                        `<b>Théorème de l'énergie cinétique</b> : dT/dt = somme des puissances (extérieures et intérieures). Puissance d'un couple : C ω ; d'une force : F · V.`,
                        `Ensemble de solides : additionner les T. <b>Masse équivalente</b> ramenée à la charge : m<sub>éq</sub> = m + J/r² pour un tambour de rayon r.`
                    ]))
            ],
            qcm: [
                { q: "La résultante cinétique d'un solide vaut :", opts: ["m VG", "m ΓG", "I · Ω", "½ m VG²"], ok: [0], expl: "C'est la quantité de mouvement ; m ΓG est la résultante dynamique." },
                { q: "Quand a-t-on simplement σA = IA(S) · Ω ?", opts: ["Si A est fixe dans R ou si A = G", "Toujours", "Seulement si Ω est constant", "Jamais"], ok: [0], expl: "Sinon il faut ajouter m AG ∧ VA." },
                { q: "Unité de l'énergie cinétique ?", opts: ["J (kg·m²/s²)", "N·m·s", "kg·m/s", "W"], ok: [0], expl: "N·m·s est l'unité du moment cinétique." },
                { q: "Énergie cinétique d'un solide en rotation autour d'un axe fixe Δ :", opts: ["½ JΔ ω²", "JΔ ω", "½ m V²", "JΔ ω'"], ok: [0], expl: "JΔ ω est le moment cinétique, JΔ ω' le moment dynamique." },
                { q: "Le théorème de Koenig pour l'énergie cinétique :", opts: ["T = ½ m VG² + énergie du mouvement autour de G", "T = ½ m VG² seulement", "T = ½ Ω · IO · Ω seulement", "T = m VG · Ω"], ok: [0], expl: "Translation de G + rotation propre autour de G." },
                { q: "Moment dynamique en un point A fixe :", opts: ["δA = dσA/dt", "δA = σA", "δA = m VA ∧ VG", "δA = 0"], ok: [0], expl: "Le terme m VA ∧ VG est nul quand VA = 0." },
                { q: "Le principe fondamental de la dynamique s'écrit :", opts: ["{actions extérieures} = {torseur dynamique}", "{actions extérieures} = {0}", "{actions extérieures} = {torseur cinétique}", "{torseur dynamique} = {torseur cinématique}"], ok: [0], expl: "En statique, le torseur dynamique est nul : on retrouve le PFS." },
                { q: "Une tige tourne autour d'une extrémité fixe à ω. Son énergie cinétique vaut :", opts: ["m L² ω² / 6", "m L² ω² / 24", "m L² ω² / 2", "m L² ω² / 3"], ok: [0], expl: "½ × (m L²/3) × ω² ; par Koenig : ½ m (Lω/2)² + ½ (m L²/12) ω², même résultat." },
                { calc: true, q: "Disque plein homogène : m = 4 kg, R = 0,25 m, en rotation à 600 tr/min autour de son axe fixe. Moment d'inertie, moment cinétique, énergie cinétique ?",
                    steps: ["J = ½ m R² = ½ × 4 × 0,0625 = 0,125 kg·m².", "ω = 600 × π / 30 = 20π ≈ 62,8 rad/s.", "Moment cinétique sur l'axe : σ = J ω ≈ 0,125 × 62,8 ≈ 7,85 N·m·s.", "T = ½ J ω² = ½ × 0,125 × (20π)² = 25 π² ≈ 247 J."] }
            ]
        },
        {
            id: 'engrenages', code: 'CM A2 · 4', titre: 'Engrenages et trains', sous: 'Module, rapport de transmission, trains simples, roue intermédiaire, trains épicycloïdaux',
            sections: [
                S('Engrenage et train simple', 'cog',
                    UL([
                        `Diamètre primitif <b>d = m Z</b> (m module en mm, Z nombre de dents). Entraxe a = m (Z<sub>1</sub> + Z<sub>2</sub>) / 2. Hauteur de dent h = 2,25 m (saillie m, creux 1,25 m).`,
                        `Roue et vis sans fin : r = Z<sub>vis</sub> (nombre de filets) / Z<sub>roue</sub>. Poulies-courroie : r = d<sub>menante</sub> / d<sub>menée</sub>.`,
                        `<b>Roue intermédiaire</b> (à la fois menée et menante) : elle se simplifie dans le rapport, mais elle <b>change le sens</b> de rotation.`
                    ]),
                    F(R`r = \dfrac{N_s}{N_e} = (-1)^n\,\dfrac{\prod Z_{\text{menantes}}}{\prod Z_{\text{menées}}}`, `r rapport de transmission · N<sub>s</sub>, N<sub>e</sub> vitesses de sortie et d'entrée · n nombre de contacts extérieurs · |r| < 1 : réducteur ; |r| > 1 : multiplicateur`),
                    F(R`r_{\text{global}} = r_1 \times r_2 \times r_3 \qquad C_s = \dfrac{P}{\omega_s} \qquad \omega = \dfrac{\pi N}{30}`, `Rapport global = produit des rapports · C couple (N·m) · P puissance (W) · ω en rad/s · N en tr/min`)),
                S('Train épicycloïdal', 'orbit',
                    F(R`\lambda = \dfrac{\omega_{s} - \omega_{PS}}{\omega_{e} - \omega_{PS}} = (-1)^n\,\dfrac{\prod Z_{\text{menantes}}}{\prod Z_{\text{menées}}}`, `Formule de Willis · λ raison du train (rapport vu du porte-satellite) · ω<sub>PS</sub> vitesse du porte-satellite · e et s : les deux planétaires`),
                    UL([
                        `Reconnaître un train épicycloïdal : un satellite dont l'axe tourne (porté par le porte-satellite).`,
                        `Train simple planétaire 1, satellite 2, couronne 3 : <b>λ = −Z<sub>1</sub>/Z<sub>3</sub></b> et Z<sub>3</sub> = Z<sub>1</sub> + 2 Z<sub>2</sub>.`,
                        `Trois montages possibles : on bloque l'un des trois (planétaire, couronne ou porte-satellite), un autre est l'entrée, le dernier la sortie.`
                    ]))
            ],
            qcm: [
                { q: "Diamètre primitif d'une roue de 40 dents, module 2 :", opts: ["80 mm", "20 mm", "42 mm", "160 mm"], ok: [0], expl: "d = m Z." },
                { q: "Hauteur d'une dent de module 1 :", opts: ["2,25 mm", "1 mm", "1,25 mm", "3,14 mm"], ok: [0], expl: "Saillie 1 × m + creux 1,25 × m.", src: 'DS du 05/10/2024' },
                { q: "Rapport d'un engrenage roue et vis sans fin : vis à 2 filets, roue de 50 dents ?", opts: ["1/25", "25", "2/52", "1/50"], ok: [0], expl: "r = 2/50.", src: 'DS du 10/12/2022' },
                { q: "Une roue intermédiaire (menée puis menante) :", opts: ["ne change pas |r| mais inverse le sens", "change |r|", "ne change rien", "double le rapport"], ok: [0], expl: "Son nombre de dents apparaît en haut et en bas." },
                { q: "Un rapport global de 1/200 signifie que la chaîne est :", opts: ["un réducteur", "un multiplicateur", "ni l'un ni l'autre", "impossible"], ok: [0], expl: "La sortie tourne 200 fois moins vite que l'entrée.", src: 'DS du 10/12/2022' },
                { q: "Couple de sortie d'une chaîne de rendement 1, P = 1500 W, ω = 1,83 rad/s ?", opts: ["≈ 820 N·m", "≈ 2750 N·m", "≈ 1,2 N·m", "≈ 82 N·m"], ok: [0], expl: "C = P/ω = 1500/1,833 ≈ 818 N·m.", src: 'DS du 10/12/2022' },
                { q: "La formule de Willis exprime la raison λ…", opts: ["vue depuis le porte-satellite", "vue depuis le bâti", "seulement couronne bloquée", "en tenant compte du rendement"], ok: [0], expl: "On retire ωPS à toutes les vitesses." },
                { calc: true, q: "Train épicycloïdal : planétaire Z1 = 20, satellite Z2 = 30, couronne Z3 = 80 fixe. Entrée sur le planétaire, sortie sur le porte-satellite. Rapport ?",
                    steps: ["Vérification : Z3 = Z1 + 2 Z2 = 20 + 60 = 80.", "Raison : λ = (ω3 − ωPS)/(ω1 − ωPS) = −Z1/Z3 = −1/4 (un contact extérieur, un intérieur).", "Couronne fixe, ω3 = 0 : −ωPS = −¼ (ω1 − ωPS), soit 4 ωPS = ω1 − ωPS.", "ωPS / ω1 = 1/5 : réducteur, même sens de rotation."] }
            ]
        }
    ];

    // ==========================================
    // CM A1 : rappels
    // ==========================================
    const A1 = [
        {
            id: 'torseurs', code: 'CM A1 · 1', titre: 'Torseurs et liaisons', sous: 'Changement de point, torseurs statique et cinématique, liaisons usuelles',
            sections: [
                S('Torseurs', 'move',
                    F(R`\vec M_B = \vec M_A + \vec{BA}\wedge\vec R`, `Changement de point (BABAR) · R résultante · M<sub>A</sub>, M<sub>B</sub> moments en A et en B · même formule pour les vitesses : V<sub>B</sub> = V<sub>A</sub> + BA ∧ Ω`),
                    UL([
                        `Torseur <b>statique</b> {R ; M<sub>A</sub>} : actions mécaniques. Torseur <b>cinématique</b> {Ω ; V<sub>A</sub>} : mouvement.`,
                        `Glisseur : moment nul en un point (une force). Couple : résultante nulle.`,
                        `Une liaison laisse des degrés de liberté (mouvements) et transmet des efforts dans les directions bloquées : <b>ddl + inconnues statiques = 6</b>.`
                    ]),
                    T(['Liaison', 'ddl', 'Mouvements permis'], [
                        ['Pivot d\'axe x', '1', 'rotation x'],
                        ['Glissière d\'axe x', '1', 'translation x'],
                        ['Hélicoïdale d\'axe x', '1', 'rotation et translation x liées par le pas'],
                        ['Pivot glissant d\'axe x', '2', 'rotation et translation x'],
                        ['Rotule (sphérique)', '3', 'trois rotations'],
                        ['Appui plan de normale z', '3', 'translations x, y et rotation z'],
                        ['Linéaire annulaire', '4', 'trois rotations et translation suivant l\'axe'],
                        ['Linéaire rectiligne', '4', 'deux translations, deux rotations'],
                        ['Ponctuelle', '5', 'tout sauf la translation suivant la normale']
                    ]))
            ],
            qcm: [
                { q: "Changement de point d'un moment :", opts: ["MB = MA + BA ∧ R", "MB = MA + AB ∧ R", "MB = MA + R ∧ BA", "MB = MA"], ok: [0], expl: "Moyen mnémotechnique : BABAR." },
                { q: "Combien de degrés de liberté a une liaison pivot glissant ?", opts: ["2", "1", "3", "4"], ok: [0], expl: "Rotation et translation suivant l'axe." },
                { q: "Une rotule transmet :", opts: ["une force passant par son centre, aucun moment", "un moment seulement", "une force et un moment quelconques", "rien"], ok: [0], expl: "3 rotations libres : 3 inconnues de force." },
                { q: "Le torseur cinématique d'un solide a pour résultante :", opts: ["le vecteur rotation Ω", "la vitesse d'un point", "la force", "l'accélération"], ok: [0], expl: "Son moment en A est la vitesse VA." },
                { q: "Torseur dont la résultante est nulle :", opts: ["un couple", "un glisseur", "un torseur nul", "un torseur cinématique"], ok: [0], expl: "Son moment est le même en tout point." },
                { calc: true, q: "En A, R = −100 j (N) et MA = 0. AB = 0,2 i (m). Moment en B ?",
                    steps: ["MB = MA + BA ∧ R, avec BA = −0,2 i.", "(−0,2 i) ∧ (−100 j) = 20 (i ∧ j) = 20 k.", "MB = 20 k N·m : un glisseur en A n'a plus un moment nul ailleurs."] }
            ]
        },
        {
            id: 'statique', code: 'CM A1 · 2', titre: 'Statique', sous: 'PFS, solide à deux et trois forces, frottement',
            sections: [
                S('Principe fondamental de la statique', 'scale',
                    UL([
                        `Isoler un solide (ou un ensemble), faire le bilan des actions extérieures, écrire <b>ΣF = 0</b> et <b>ΣM<sub>A</sub> = 0</b> au point qui supprime le plus d'inconnues.`,
                        `<b>Deux forces</b> : même support, même norme, sens opposés. <b>Trois forces</b> non parallèles : concourantes et dynamique des forces fermée (graphique).`,
                        `Frottement (Coulomb) : à la limite du glissement, T = f N, et la force est sur le cône de frottement d'angle φ, avec <b>tan φ = f</b>.`,
                        `Vérin : F = p × S (p en Pa, S en m²) ; 1 bar = 10⁵ Pa.`
                    ]),
                    NOTE('Ordre conseillé', `Commencer par les solides soumis à deux forces : ils donnent des directions. Puis le solide à trois forces.`))
            ],
            qcm: [
                { q: "Un solide soumis à deux forces est en équilibre si :", opts: ["elles ont même support, même norme et des sens opposés", "elles sont perpendiculaires", "elles sont parallèles et de même sens", "elles sont concourantes"], ok: [0], expl: "C'est le cas des bielles et des vérins sans masse." },
                { q: "Trois forces non parallèles en équilibre sont :", opts: ["concourantes", "parallèles", "de même norme", "toujours perpendiculaires"], ok: [0], expl: "Et leur dynamique des forces est un triangle fermé." },
                { q: "À la limite du glissement, avec un coefficient f :", opts: ["T = f N", "N = f T", "T = 0", "T = N"], ok: [0], expl: "tan φ = f." },
                { q: "Effort d'un vérin de section 10 cm² sous 8 bar :", opts: ["800 N", "80 N", "8000 N", "8 N"], ok: [0], expl: "8 × 10⁵ Pa × 10 × 10⁻⁴ m² = 800 N." },
                { calc: true, q: "Poutre de 2 m sur deux appuis A et B, charge de 600 N à 0,5 m de A. Réactions ?",
                    steps: ["Moments en A : RB × 2 − 600 × 0,5 = 0, donc RB = 150 N.", "Résultante : RA + RB = 600, donc RA = 450 N.", "La charge est plus près de A : A en prend plus."] }
            ]
        },
        {
            id: 'graphique', code: 'CM A1 · 3', titre: 'Cinématique graphique', sous: 'Équiprojectivité, CIR, composition des vitesses',
            sections: [
                S('Les trois outils', 'pen-tool',
                    UL([
                        `<b>Équiprojectivité</b> : pour deux points A et B d'un même solide, V<sub>A</sub> et V<sub>B</sub> ont la même projection sur la droite (AB).`,
                        `<b>CIR</b> I<sub>S/0</sub> : intersection des perpendiculaires aux vitesses de deux points. Alors V<sub>M</sub> = ω × IM, perpendiculaire à IM : les normes sont proportionnelles aux distances à I (triangle des vitesses).`,
                        `<b>Composition</b> : V<sub>B,2/0</sub> = V<sub>B,2/1</sub> + V<sub>B,1/0</sub>, utile pour un vérin (V<sub>B,2/1</sub> le long de la tige).`,
                        `Le CIR d'un solide en rotation autour d'un axe fixe est sur l'axe ; celui d'une pièce en translation est à l'infini.`
                    ]),
                    NOTE('Rédaction', `Tracés en couleur, échelle annoncée (par exemple 1 cm = 5 cm/s), norme lue sur la figure et reconvertie avec l'échelle.`))
            ],
            qcm: [
                { q: "Le principe d'équiprojectivité dit que, pour A et B d'un même solide :", opts: ["VA · AB = VB · AB", "VA = VB", "VA ∧ AB = VB ∧ AB", "‖VA‖ = ‖VB‖"], ok: [0], expl: "Mêmes projections sur la droite (AB)." },
                { q: "Le CIR se trouve :", opts: ["à l'intersection des perpendiculaires aux vitesses", "à l'intersection des supports des vitesses", "toujours au centre de gravité", "toujours sur le bâti"], ok: [0], expl: "Chaque vitesse est perpendiculaire au rayon IM.", src: 'DS du 23/11/2024' },
                { q: "Avec le CIR I, la norme de VM vaut :", opts: ["ω × IM", "ω / IM", "ω × IM²", "IM / ω"], ok: [0], expl: "Comme pour une rotation autour de I à cet instant." },
                { q: "Pour un vérin entre 1 et 2, la vitesse V(B,2/1) est :", opts: ["portée par l'axe du vérin", "perpendiculaire à l'axe du vérin", "nulle", "dirigée vers le CIR"], ok: [0], expl: "La tige coulisse dans le corps." },
                { calc: true, q: "Mortaiseuse (DS du 23/11/2024) : le levier 3, de longueur O3O2 = 50 mm, tourne à 100 tr/min. Calculer V(O2, 3/0) en prenant 30/π ≈ 10, puis sa longueur sur la figure à l'échelle 1 cm = 5 cm/s.",
                    steps: ["ω = π N / 30 = 100 / (30/π) ≈ 100 / 10 = 10 rad/s.", "V = ω × O3O2 = 10 × 0,05 = 0,5 m/s = 50 cm/s, perpendiculaire à O3O2.", "Longueur tracée : 50 / 5 = 10 cm.", "Ensuite : V(O1, 1/0) par équiprojectivité entre O2 et O1 (même solide 2), puis I20 à l'intersection des perpendiculaires à V(O2) et V(O1), et V(K, 2/0) = ω × I20K. La copie notée 18/20 lisait environ 82,5 cm/s sur sa figure."] }
            ]
        },
        {
            id: 'cotation', code: 'CM A1 · 4', titre: 'Cotation et ajustements', sous: 'IT, jeu, serrage, chaînes de cotes',
            sections: [
                S('À savoir', 'ruler',
                    UL([
                        `<b>IT</b> = cote maxi − cote mini. Majuscule (H7) : alésage ; minuscule (e6) : arbre.`,
                        `<b>Jeu maxi</b> = alésage maxi − arbre mini ; <b>jeu mini</b> = alésage mini − arbre maxi. Jeu mini négatif : serrage. Les deux de signes différents : ajustement incertain.`,
                        `Chaîne de cotes : partir d'une surface du jeu, passer par les surfaces de contact, revenir à l'autre surface ; une seule cote par pièce.`
                    ]))
            ],
            qcm: [
                { q: "Dans Ø12 H7 e6, la lettre e (minuscule) concerne :", opts: ["l'arbre", "l'alésage", "la rugosité", "la tolérance géométrique"], ok: [0], expl: "Majuscule : alésage." },
                { q: "Le jeu maxi vaut :", opts: ["alésage maxi − arbre mini", "alésage mini − arbre maxi", "arbre maxi − alésage mini", "IT alésage + IT arbre"], ok: [0], expl: "Le jeu mini vaut alésage mini − arbre maxi." },
                { q: "Dans une chaîne de cotes, chaque pièce apporte :", opts: ["une seule cote", "deux cotes", "toutes ses cotes", "aucune cote"], ok: [0], expl: "La cote entre ses deux surfaces de contact de la chaîne." },
                { calc: true, q: "Ø12 H7 (0 ; +18 µm) et e6 (−43 ; −32 µm). Jeux mini et maxi ?",
                    steps: ["Jeu maxi = alésage maxi − arbre mini = 18 − (−43) = 61 µm.", "Jeu mini = alésage mini − arbre maxi = 0 − (−32) = 32 µm.", "Les deux sont positifs : ajustement avec jeu (glissant)."] }
            ]
        }
    ];

    // ==========================================
    // Anciens DS n°2
    // ==========================================
    const ANNALES = [
        {
            id: 'roue', code: '10/12/2022', titre: 'Roue qui roule sur un cercle', sous: 'DS du 10/12/2022, exercice 1 (10 points) et questions de cours',
            sections: [
                S('Énoncé reformulé', 'file-text',
                    UL([
                        `R<sub>0</sub> (O, i<sub>0</sub>, j<sub>0</sub>, k<sub>0</sub>) fixe, k<sub>0</sub> vertical ascendant. Un cercle (C<sub>1</sub>) de rayon R<sub>1</sub> est dans le plan horizontal.`,
                        `Une roue (S<sub>2</sub>) de rayon R<sub>2</sub> et de centre O<sub>2</sub> roule sans glisser en A sur (C<sub>1</sub>) en restant verticale. Son axe coupe l'axe (O, k<sub>0</sub>) en B.`,
                        `L'essieu (S<sub>1</sub>) porte la base 1 : k<sub>1</sub> = k<sub>0</sub>, i<sub>1</sub> axe de l'essieu, ψ = (i<sub>0</sub>, i<sub>1</sub>). La roue porte la base 2 : i<sub>2</sub> = i<sub>1</sub>, θ = (k<sub>1</sub>, k<sub>2</sub>). OB = R<sub>2</sub> k<sub>0</sub>, BO<sub>2</sub> = R<sub>1</sub> i<sub>1</sub>, O<sub>2</sub>M = R<sub>2</sub> k<sub>2</sub>.`,
                        `Questions de cours du même DS : formule de dérivation dans un repère mobile, loi de distribution des vitesses, vitesse et accélérations d'un point en rotation (voir CM A2 · 1).`
                    ]))
            ],
            qcm: [
                { q: "Vecteurs rotation de ce mécanisme :", opts: ["Ω1/0 = ψ' k0 et Ω2/1 = θ' i1", "Ω1/0 = ψ' i1 et Ω2/1 = θ' k0", "Ω1/0 = θ' k0 et Ω2/1 = ψ' i1", "Ω1/0 = ψ' j1 et Ω2/1 = θ' j2"], ok: [0], expl: "Chaque rotation se fait autour du vecteur commun aux deux bases.", src: 'DS du 10/12/2022' },
                { q: "Vitesse de O2 par rapport à R0 :", opts: ["R1 ψ' j1", "R1 ψ' i1", "R2 θ' j1", "0"], ok: [0], expl: "O2 décrit un cercle de rayon R1 autour de l'axe (O, k0).", src: 'DS du 10/12/2022' },
                { calc: true, q: "Questions 1 à 5 : dérivées de i1 et j1, V(O2/R0) par la définition, V(A∈2/R0) par la distribution, puis relation entre θ' et ψ' par le roulement sans glissement.",
                    steps: ["Graphes : base 1 tournée de ψ autour de k0 = k1 ; base 2 tournée de θ autour de i1 = i2. Ω1/0 = ψ' k0, Ω2/1 = θ' i1, donc Ω2/0 = ψ' k1 + θ' i1.", "d i1/dt|R0 = ψ' k1 ∧ i1 = ψ' j1 ; d j1/dt|R0 = ψ' k1 ∧ j1 = −ψ' i1.", "OO2 = R2 k0 + R1 i1, donc V(O2/R0) = d OO2/dt|R0 = R1 ψ' j1.", "Distribution, avec O2A = −R2 k1 : V(A,2/0) = V(O2) + Ω2/0 ∧ O2A = R1 ψ' j1 + (ψ' k1 + θ' i1) ∧ (−R2 k1) = (R1 ψ' + R2 θ') j1.", "Roulement sans glissement sur le cercle fixe : V(A,2/0) = 0, donc θ' = −(R1/R2) ψ'. Le signe dépend du sens choisi pour θ : avec θ orienté autour de i1 comme sur la figure, il est négatif."] },
                { calc: true, q: "Questions 6 à 9 : dérivées de j2 et k2, vitesse puis accélération de M, et terme de Coriolis.",
                    steps: ["j2 = cos θ j1 + sin θ k1 et k2 = −sin θ j1 + cos θ k1.", "d j2/dt|R0 = Ω2/0 ∧ j2 = −ψ' cos θ i1 + θ' k2 ; d k2/dt|R0 = Ω2/0 ∧ k2 = ψ' sin θ i1 − θ' j2.", "V(M/R0) = V(O2/R0) + R2 d k2/dt = R1 ψ' j1 + R2 ψ' sin θ i1 − R2 θ' j2.", "Γ(M/R0) = R1 ψ'' j1 − R1 ψ'² i1 + R2 (ψ'' sin θ + 2 ψ' θ' cos θ) i1 + R2 ψ'² sin θ j1 − R2 θ'' j2 − R2 θ'² k2.", "Coriolis : 2 Ω1/0 ∧ V(M,2/1) = 2 ψ' k1 ∧ (−R2 θ' j2) = 2 R2 ψ' θ' cos θ i1. C'est le seul terme en produit ψ' θ'.", "Ces expressions ont été vérifiées par calcul symbolique."] }
            ]
        },
        {
            id: 'transmission', code: '10/12/2022', titre: 'Transmission moteur, vis sans fin, train, poulies', sous: 'DS du 10/12/2022, exercice 2 (7 points)',
            sections: [
                S('Énoncé reformulé', 'file-text',
                    UL([
                        `Moteur : P = 1500 W, N<sub>M</sub> = 3500 tr/min. Rendement de la chaîne égal à 1.`,
                        `A : vis sans fin 1 (Z<sub>1</sub> = 2 filets) et roue 2 (Z<sub>2</sub> = 50). B : train parallèle 3, 4, 5, 6, 7 (Z<sub>3</sub> = 35, Z<sub>4</sub> = 60, Z<sub>5</sub> = 30, Z<sub>6</sub> = 35, Z<sub>7</sub> = 50) ; d'après le schéma, 3 mène 4, 5 (sur l'arbre de 4) mène 6, et 6 mène 7. C : poulies Ø8 = 35 mm et Ø9 = 70 mm.`,
                        `L'énoncé impose r<sub>9/1</sub> = 1/200 à partir de la question 8.`
                    ]))
            ],
            qcm: [
                { q: "Roues menantes du train B ?", opts: ["3, 5 et 6", "3, 4 et 5", "4, 6 et 7", "3 et 7"], ok: [0], expl: "Menées : 4, 6 et 7 ; la roue 6 est menée puis menante.", src: 'DS du 10/12/2022' },
                { q: "r9/8 des poulies (Ø8 = 35 mm menante, Ø9 = 70 mm menée) ?", opts: ["1/2", "2", "35", "1/35"], ok: [0], expl: "r = d menante / d menée.", src: 'DS du 10/12/2022' },
                { calc: true, q: "Rapports r2/1, r7/3, r9/8 et r9/1. Réducteur ou multiplicateur ?",
                    steps: ["r2/1 = Z1/Z2 = 2/50 = 1/25 = 0,04.", "r7/3 = (−1)³ × (Z3 · Z5 · Z6)/(Z4 · Z6 · Z7) = −(35 × 30 × 35)/(60 × 35 × 50) = −0,35. Z6 se simplifie : 6 est une roue intermédiaire, qui ne change que le sens.", "r9/8 = Ø8/Ø9 = 35/70 = 0,5.", "r9/1 = r2/1 × r7/3 × r9/8 = 0,04 × (−0,35) × 0,5 = −0,007 = −7/1000.", "|r9/1| < 1 : c'est un réducteur. (La copie notée 7/7 trouvait les mêmes valeurs.)"] },
                { calc: true, q: "Avec r9/1 = 1/200 imposé : N9, ω9, vitesse de la courroie et couple C9.",
                    steps: ["N9 = r9/1 × NM = 3500 / 200 = 17,5 tr/min.", "ω9 = π N9 / 30 = 17,5 π / 30 = 7π/12 ≈ 1,83 rad/s.", "V = ω9 × Ø9/2 = 1,833 × 0,035 ≈ 0,064 m/s.", "Rendement 1 : P9 = P = 1500 W, donc C9 = P / ω9 = 1500 / 1,833 ≈ 818 N·m."] }
            ]
        },
        {
            id: 'bras', code: '23/11/2024', titre: 'Bras manipulateur', sous: 'DS du 23/11/2024, cinématique analytique (9 points) et questions de cours (3 points)',
            sections: [
                S('Énoncé reformulé', 'file-text',
                    UL([
                        `Le socle S<sub>1</sub> tourne par rapport au bâti S<sub>0</sub> autour de z<sub>0</sub> = z<sub>1</sub> : θ = (x<sub>0</sub>, x<sub>1</sub>) = (y<sub>0</sub>, y<sub>1</sub>).`,
                        `Le bras S<sub>2</sub> tourne par rapport à S<sub>1</sub> autour de x<sub>1</sub> = x<sub>2</sub> : φ = (y<sub>1</sub>, y<sub>2</sub>) = (z<sub>1</sub>, z<sub>2</sub>).`,
                        `La pince S<sub>3</sub> translate par rapport à S<sub>2</sub> suivant z<sub>2</sub>. AB = a y<sub>1</sub> (a constante), BC = λ(t) z<sub>2</sub>, A sur l'axe de rotation (A, z<sub>0</sub>).`,
                        `Questions de cours du même DS : les trois méthodes de calcul d'une vitesse (nom et équation), et le tableau Γ, Ω, ω (voir CM A2 · 1).`
                    ]))
            ],
            qcm: [
                { q: "Vecteurs rotation du bras manipulateur :", opts: ["Ω1/0 = θ' z0, Ω2/1 = φ' x1, Ω3/2 = 0", "Ω1/0 = θ' x1, Ω2/1 = φ' z0, Ω3/2 = λ' z2", "Ω1/0 = θ' z0, Ω2/1 = φ' z2, Ω3/2 = 0", "Ω1/0 = 0, Ω2/1 = φ' x1, Ω3/2 = λ' z2"], ok: [0], expl: "Une translation n'a pas de vecteur rotation.", src: 'DS du 23/11/2024' },
                { q: "Trajectoire de C dans le mouvement 3/2 :", opts: ["une droite de direction z2 passant par B", "un cercle de centre B", "un cercle d'axe (A, z0)", "une hélice"], ok: [0], expl: "La pince coulisse dans le bras.", src: 'DS du 23/11/2024' },
                { calc: true, q: "Trajectoires de C et vitesses V(C,3/2), V(C,2/1), V(C,1/0) et V(C,3/0).",
                    steps: ["Trajectoires : T(C,3/2) droite (B, z2) ; T(C,2/1) cercle de centre B et de rayon BC, dans le plan (B, y1, z1) ; T(C,1/0) cercle d'axe (A, z0), dans un plan horizontal.", "V(C,3/2) = λ' z2 (translation).", "V(C,2/1) = V(B,2/1) + Ω2/1 ∧ BC = φ' x1 ∧ λ z2 = −λ φ' y2, car x2 ∧ z2 = −y2 et V(B,2/1) = 0.", "V(C,1/0) = θ' z0 ∧ AC avec AC = a y1 + λ z2 : z0 ∧ y1 = −x1 et z1 ∧ z2 = sin φ x1, donc V(C,1/0) = θ' (λ sin φ − a) x1.", "Composition : V(C,3/0) = λ' z2 − λ φ' y2 + θ' (λ sin φ − a) x1 (vérifié par calcul symbolique)."] },
                { calc: true, q: "Question 5 : sans calculer l'accélération, comment repérer les termes de Coriolis ?",
                    steps: ["Composition des accélérations avec 3/2 comme mouvement relatif et 2/0 comme entraînement : Γ(C,3/0) = Γ(C,3/2) + Γ(C,2/0) + 2 Ω2/0 ∧ V(C,3/2).", "Coriolis = 2 (θ' z0 + φ' x1) ∧ λ' z2 = 2 λ' (θ' sin φ x1 − φ' y2).", "Dans l'accélération développée, ce sont les termes en 2 λ' θ' et 2 λ' φ' : produit de la vitesse relative de la pince par une vitesse de rotation d'entraînement."] }
            ]
        },
        {
            id: 'treuil', code: 'Nouveau', titre: 'Dynamique : treuil de levage', sous: 'Exercice de type DS sur la partie nouvelle cette année (énergie cinétique, PFD)',
            sections: [
                S('Pourquoi cet exercice', 'info',
                    P(`Les DS n°2 de 2022 et 2024 s'arrêtaient à la cinématique. Cette année, le cours est allé jusqu'aux torseurs cinétique et dynamique et à l'énergie cinétique : cet exercice, écrit par nous, couvre ce morceau sur le modèle des épreuves de transmission de puissance (DS d'EST du 14/12/2024).`),
                    UL([
                        `Un moteur entraîne un tambour de rayon r = 0,1 m et de moment d'inertie J = 0,05 kg·m² autour de son axe fixe.`,
                        `Un câble enroulé sur le tambour soulève une charge de masse m = 50 kg. On prend g = 9,81 m/s² et on néglige les frottements et la masse du câble.`
                    ]))
            ],
            qcm: [
                { q: "Vitesse angulaire du tambour quand la charge monte à 0,5 m/s ?", opts: ["5 rad/s", "0,05 rad/s", "50 rad/s", "0,5 rad/s"], ok: [0], expl: "ω = v / r = 0,5 / 0,1." },
                { q: "Masse équivalente de l'ensemble, ramenée à la charge ?", opts: ["55 kg", "50,05 kg", "50,5 kg", "100 kg"], ok: [0], expl: "m + J/r² = 50 + 0,05/0,01 = 55 kg." },
                { calc: true, q: "Énergie cinétique de l'ensemble quand la charge monte à 0,5 m/s ?",
                    steps: ["Charge en translation : ½ m v² = ½ × 50 × 0,25 = 6,25 J.", "Tambour en rotation : ω = v/r = 5 rad/s, ½ J ω² = ½ × 0,05 × 25 = 0,625 J.", "T = 6,25 + 0,625 = 6,875 J, soit ½ × m_éq × v² avec m_éq = 55 kg."] },
                { calc: true, q: "Couple moteur nécessaire pour faire monter la charge avec une accélération de 0,5 m/s² ?",
                    steps: ["Théorème de l'énergie cinétique : dT/dt = puissance du moteur − puissance du poids, soit m_éq v a = C ω − m g v.", "Avec ω = v / r : C = r (m_éq a + m g).", "C = 0,1 × (55 × 0,5 + 50 × 9,81) = 0,1 × (27,5 + 490,5) = 51,8 N·m.", "Par le PFD : charge seule, tension T = m (g + a) = 515 N ; tambour, C − T r = J ω' avec ω' = a/r = 5 rad/s², C = 51,5 + 0,25 = 51,75 ≈ 51,8 N·m. Même résultat."] }
            ]
        }
    ];

    // Le moteur ne mélange pas les propositions : on les permute une fois pour toutes, selon le
    // texte de la question, pour que la bonne réponse ne soit pas toujours la première.
    const hacher = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
    [A2, A1, ANNALES].forEach(liste => liste.forEach(ch => ch.qcm.forEach(q => {
        if (q.calc || !Array.isArray(q.opts)) return;
        let g = hacher(q.q);
        const ordre = q.opts.map((_, i) => i);
        for (let i = ordre.length - 1; i > 0; i--) { g = Math.imul(g ^ (g >>> 15), 2246822507) >>> 0; const j = g % (i + 1); [ordre[i], ordre[j]] = [ordre[j], ordre[i]]; }
        const bons = new Set(q.ok);
        q.opts = ordre.map(i => q.opts[i]);
        q.ok = ordre.map((i, k) => (bons.has(i) ? k : -1)).filter(k => k >= 0);
    })));

    // ==========================================
    // Formules à savoir refaire
    // ==========================================
    const FORMULES = [
        { titre: "Cinématique d'un point", items: [
            [R`\left.\dfrac{d\vec u}{dt}\right|_{R_0} = \left.\dfrac{d\vec u}{dt}\right|_{R_1} + \vec\Omega_{1/0}\wedge\vec u`, `Dérivation dans un repère mobile · Ω<sub>1/0</sub> rotation de R<sub>1</sub> par rapport à R<sub>0</sub>`],
            [R`\vec V_{B,S/R} = \vec V_{A,S/R} + \vec\Omega_{S/R}\wedge\vec{AB}`, `Distribution des vitesses · A et B deux points du solide S`],
            [R`\vec V_{M,2/0} = \vec V_{M,2/1} + \vec V_{M,1/0} \qquad \vec\Omega_{2/0} = \vec\Omega_{2/1} + \vec\Omega_{1/0}`, `Composition des vitesses et des rotations`],
            [R`\vec\Gamma_{M,2/0} = \vec\Gamma_{M,2/1} + \vec\Gamma_{M,1/0} + 2\,\vec\Omega_{1/0}\wedge\vec V_{M,2/1}`, `Composition des accélérations · dernier terme : Coriolis`]
        ] },
        { titre: 'Inertie', items: [
            [R`I_{\Delta} = I_{G\Delta} + m\,d^2`, `Huygens · d distance entre Δ et l'axe parallèle passant par G`],
            [R`\tfrac12 m R^2 \quad\cdot\quad \tfrac{1}{12} m L^2 \quad\cdot\quad \tfrac13 m L^2`, `Disque autour de son axe · tige en son milieu · tige en son extrémité`]
        ] },
        { titre: 'Cinétique et dynamique', items: [
            [R`\vec R_c = m\,\vec V_G \qquad \vec\sigma_A = m\,\vec{AG}\wedge\vec V_A + I_A\cdot\vec\Omega`, `Torseur cinétique · σ<sub>A</sub> = I<sub>A</sub> · Ω si A fixe ou A = G`],
            [R`\vec R_d = m\,\vec\Gamma_G \qquad \vec\delta_A = \dfrac{d\vec\sigma_A}{dt} + m\,\vec V_A\wedge\vec V_G`, `Torseur dynamique · δ<sub>A</sub> = dσ<sub>A</sub>/dt si A fixe ou A = G`],
            [R`T = \tfrac12 m V^2 \qquad T = \tfrac12 J_\Delta\,\omega^2 \qquad T = \tfrac12 m V_G^2 + \tfrac12\,\vec\Omega\cdot I_G\cdot\vec\Omega`, `Énergie cinétique : translation · rotation autour d'un axe fixe · cas général (Koenig)`],
            [R`\dfrac{dT}{dt} = \sum P \qquad P = C\,\omega = \vec F\cdot\vec V`, `Théorème de l'énergie cinétique · P puissance (W)`]
        ] },
        { titre: 'Transmission', items: [
            [R`r = \dfrac{N_s}{N_e} = (-1)^n \dfrac{\prod Z_{\text{menantes}}}{\prod Z_{\text{menées}}} \qquad d = m\,Z`, `n nombre de contacts extérieurs · m module · Z nombre de dents`],
            [R`\lambda = \dfrac{\omega_s - \omega_{PS}}{\omega_e - \omega_{PS}}`, `Willis · PS porte-satellite`],
            [R`\omega = \dfrac{\pi N}{30} \qquad C = \dfrac{P}{\omega}`, `ω en rad/s · N en tr/min · C couple (N·m) · P puissance (W)`]
        ] }
    ];

    const PARTIES = {
        cours: { titre: 'CM A2 : cours', court: 'Cours A2', icone: 'cog', sujets: A2,
            intro: `Ce qu'on a vu cette année : engrenages, cinématique d'un point, inertie, puis torseurs cinétique et dynamique et énergie cinétique. Les leçons complètes sont dans la matière CM de 2ème année.` },
        rappels: { titre: 'CM A1 : rappels', court: 'Rappels A1', icone: 'history', sujets: A1,
            intro: `Tout le CM d'A1 est au programme : torseurs et liaisons, statique, cinématique graphique, cotation. Ici, l'essentiel et les pièges ; le détail est dans les leçons de 1ère année.` },
        annales: { titre: 'Anciens DS n°2', court: 'Anciens DS', icone: 'archive', sujets: ANNALES,
            intro: `Les DS n°2 du 10/12/2022 et du 23/11/2024 : cinématique analytique, transmission, cinématique graphique, avec questions de cours. Énoncés reformulés, corrections refaites et vérifiées par calcul. Ces DS ne couvraient pas encore la dynamique : le treuil la travaille sur le même modèle. Ce qui est tombé est un bon indice, pas une promesse.` }
    };
    const ORDRE_PARTIES = ['cours', 'rappels', 'annales'];
    const FILTRES = [['tout', 'Tout'], ['cours', 'Cours A2'], ['rappels', 'Rappels A1'], ['annales', 'Anciens DS']];

    RD.enregistrer({
        id: 'ds-2026-12-cm', annee: 'a2', date: new Date(2026, 11, 5), libelle: 'samedi 5 décembre 2026',
        titre: 'DS de construction mécanique', titrePage: 'Révision DS : construction mécanique',
        resume: "Examen blanc, cours d'A2 et rappels d'A1, anciens DS n°2 corrigés, formules.",
        intro: "Tout le CM d'A1, plus l'A2 jusqu'aux torseurs cinétique et dynamique et à l'énergie cinétique. Les QCM se corrigent au clic (Entraînement) ou à la fin (Mode DS), les exercices montrent leur correction étape par étape. Au DS : calculatrice et documents interdits les années précédentes.",
        parties: PARTIES, ordre: ORDRE_PARTIES, filtres: FILTRES,
        onglets: { cours: 'Cours A2', rappels: 'Rappels A1', annales: 'Anciens DS' },
        chap: { cours: 'point', rappels: 'torseurs', annales: 'roue' },
        matiere: () => 'cm',
        formules: FORMULES, dsBlancs: []
    });
})();
