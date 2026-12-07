/*
 * Studicam : Révision des partiels de 1ère année, du mardi 15 au vendredi 18 décembre 2026.
 *
 * Six matières, une partie chacune : maths, physique, CE, CM, OI, AII. Particularité : l'épreuve de
 * CE de l'an dernier portait en fait sur le dessin technique vu en EST (signalé dans la partie CE).
 *
 * Programme (choisi par Baptiste) :
 *   maths : chapitres 1, 2, 3, 4, 5 et 7 · physique : 1 à 5 · CE : 1 et 2 · CM : 1 à 6 (tous)
 *   OI : 1 à 9 (tous) · AII : 1, 2, 4 et 6.
 * Chaque chapitre reprend la leçon du site (LECONS, mêmes sections que l'onglet Leçon) et, quand
 * le chapitre a des exercices, des QCM et exercices corrigés tirés de ses générateurs (EXOS[...].types),
 * avec un hasard fixé par chapitre : les mêmes questions à chaque visite. Physique 1 à 4 : les
 * chapitres de la Révision DS de physique A1 (window.StudicamPhysA1). Chapitres sans exercices sur
 * le site (CM 1, physique 5, OI 1, 3, 4, 5) : QCM écrits ici à partir de la leçon.
 * Sections et questions sont calculées à la première ouverture du chapitre (pas au chargement).
 *
 * Ids de chapitre = ids des leçons (uniques) : clés de progression a1/ds/ds-2026-12-a1-partiels/<id>,
 * déclarées dans DS_CHAPITRES (src/regles.js). Dernier chapitre de maths et de physique : le partiel de décembre 2025, corrigé (ids maths-partiel-2025, phys-partiel-2025).
 */
(function () {
    'use strict';
    const RD = window.StudicamRevisionDS;
    if (!RD) return;
    const { R, P, UL, OL, NOTE, T, S } = RD.outils;
    const LEC = () => (typeof LECONS !== 'undefined' ? LECONS : {});
    const EXO = () => (typeof EXOS !== 'undefined' ? EXOS : {});

    // ---------- hasard fixé (mêmes questions à chaque visite) ----------
    function graine(texte) { let h = 2166136261; for (let i = 0; i < texte.length; i++) { h ^= texte.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
    function avecHasardFixe(cle, f) {
        let a = graine(cle) || 1;
        const original = Math.random;
        Math.random = () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
        try { return f(); } finally { Math.random = original; }
    }
    // « <p>…</p> » des exercices du site → texte sur une ligne pour une question de QCM
    const aplatir = (html) => String(html || '').replace(/<p[^>]*>/g, '').replace(/<\/p>\s*/g, '<br>').replace(/(<br>\s*)+$/, '');

    // ---------- QCM et exercices tirés des exercices du site ----------
    function recolter(exo, cle) {
        const e = EXO()[exo];
        if (!e || !e.types) return [];
        return avecHasardFixe(cle, () => {
            const qcm = [], calc = [], vus = new Set();
            for (const [t, f] of Object.entries(e.types)) {
                const lib = (e.libelles && e.libelles[t]) || e.libelle || '';
                let premier;
                try { premier = f(); } catch (err) { continue; }
                if (!premier || !premier.champs || premier.extra || premier.grille || premier.serie) continue;
                const estQcm = premier.champs.length === 1 && premier.champs[0].kind === 'choix';
                if (estQcm) {
                    let pris = 0;
                    for (let i = 0; i < 40 && pris < 6 && qcm.length < 16; i++) {
                        let q;
                        try { q = i ? f() : premier; } catch (err) { break; }
                        const c = q && q.champs && q.champs[0];
                        if (!c || c.kind !== 'choix' || vus.has(q.enonce)) continue;
                        vus.add(q.enonce);
                        const ok = c.options.findIndex(o => o[0] === c.sol);
                        if (ok < 0) continue;
                        qcm.push({ q: aplatir(q.enonce), opts: c.options.map(o => o[1]), ok: [ok], expl: aplatir(q.correction).replace(/^Réponse : <strong[^>]*>[^<]*<\/strong>\.\s*/, ''), src: lib });
                        pris++;
                    }
                } else if (calc.length < 5 && premier.champs.every(c => c.kind === 'num' || c.kind === undefined || c.kind === 'choix' || c.kind === 'select')) {
                    calc.push({ calc: true, q: aplatir(premier.enonce), steps: [aplatir(premier.correction)], src: lib });
                }
            }
            return qcm.concat(calc);
        });
    }

    // Chapitre tiré d'une leçon du site. extra : QCM écrits ici ; exo : exercices à reprendre.
    // fiche PDF de la leçon (public/fiches/<id>.pdf), si elle existe (FICHES_REVISION d'index.html)
    const ficheDe = (lecon) => (typeof FICHES_REVISION !== 'undefined' && FICHES_REVISION.has(lecon) ? `fiches/${lecon}.pdf` : '');
    function chapitre(code, lecon, opts = {}) {
        const s = { id: lecon, code, titre: opts.titre || (LEC()[lecon] ? LEC()[lecon].titre : lecon), sous: opts.sous || '', fiche: ficheDe(opts.fiche || lecon) };
        let sections = null, qcm = null;
        Object.defineProperty(s, 'sections', { enumerable: true, get: () => {
            if (!sections) {
                const L = LEC()[lecon];
                sections = (opts.sections || []).concat(L ? L.sections() : opts.sections ? [] : [S('Leçon', 'book-open', P(`La leçon de ce chapitre est sur le site, dans sa matière de 1ère année.`))]);
            }
            return sections;
        } });
        Object.defineProperty(s, 'qcm', { enumerable: true, get: () => {
            if (!qcm) qcm = (opts.qcm || []).concat(opts.exo ? recolter(opts.exo, `partiels/${lecon}`) : []);
            return qcm;
        } });
        return s;
    }
    // QCM écrit ici : bonne réponse donnée en premier, propositions mélangées une fois pour toutes (selon le texte)
    const q = (texte, opts, ok, expl) => avecHasardFixe(texte, () => {
        const ordre = opts.map((_, i) => i);
        for (let i = ordre.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ordre[i], ordre[j]] = [ordre[j], ordre[i]]; }
        return { q: texte, opts: ordre.map(i => opts[i]), ok: [ordre.indexOf(ok)], expl: expl || '', src: 'Cours' };
    });

    // ==========================================
    // QCM écrits ici (chapitres sans exercices sur le site)
    // ==========================================
    // ----- Maths (les exercices de maths du site demandent des réponses chiffrées : QCM écrits ici) -----
    const QCM_CALCULS = [
        q(R`Combien vaut $5!$ ?`, [R`$120$`, R`$25$`, R`$60$`, R`$720$`], 0, R`$5! = 5 \times 4 \times 3 \times 2 \times 1 = 120$.`),
        q(R`Combien vaut $0!$ ?`, [R`$1$`, R`$0$`, R`$-1$`, "n'existe pas"], 0, "Par convention, 0! = 1."),
        q(R`Combien vaut $\dbinom{5}{2}$ ?`, [R`$10$`, R`$20$`, R`$5$`, R`$25$`], 0, R`$\dbinom{5}{2} = \dfrac{5!}{2!\,3!} = 10$.`),
        q(R`Quelle égalité est vraie pour $0 \leq p \leq n$ ?`, [R`$\dbinom{n}{p} = \dbinom{n}{n-p}$`, R`$\dbinom{n}{p} = \dbinom{p}{n}$`, R`$\dbinom{n}{p} = n \times p$`, R`$\dbinom{n}{0} = 0$`], 0, ""),
        q(R`$\displaystyle\sum_{k=1}^{n} k$ vaut…`, [R`$\dfrac{n(n+1)}{2}$`, R`$n^2$`, R`$\dfrac{n(n-1)}{2}$`, R`$2^n$`], 0, ""),
        q(R`$1 + 2 + \dots + 10$ vaut…`, [R`$55$`, R`$45$`, R`$50$`, R`$100$`], 0, R`$\dfrac{10 \times 11}{2} = 55$.`),
        q(R`Somme télescopique : $\displaystyle\sum_{k=1}^{n} (u_{k+1} - u_k)$ vaut…`, [R`$u_{n+1} - u_1$`, R`$u_n - u_1$`, R`$n\,(u_{n+1} - u_1)$`, R`$0$`], 0, "Tous les termes intermédiaires s'annulent deux à deux."),
        q(R`$(a+b)^3$ vaut…`, [R`$a^3 + 3a^2b + 3ab^2 + b^3$`, R`$a^3 + b^3$`, R`$a^3 + 3ab + b^3$`, R`$a^3 + 2a^2b + 2ab^2 + b^3$`], 0, "Binôme de Newton : coefficients 1, 3, 3, 1 (triangle de Pascal)."),
        q(R`Coefficient de $x^2$ dans $(1+x)^4$ ?`, [R`$6$`, R`$4$`, R`$2$`, R`$12$`], 0, R`$\dbinom{4}{2} = 6$.`),
        q(R`$\displaystyle\sum_{k=0}^{n} \dbinom{n}{k}$ vaut…`, [R`$2^n$`, R`$n!$`, R`$n^2$`, R`$1$`], 0, R`Binôme avec $a = b = 1$ : $(1+1)^n = 2^n$.`)
    ];
    const QCM_POLYNOMES = [
        q(R`Le degré de $P \times Q$ vaut…`, [R`$\deg P + \deg Q$`, R`$\deg P \times \deg Q$`, R`$\max(\deg P, \deg Q)$`, R`$\deg P - \deg Q$`], 0, ""),
        q(R`$a$ est racine de $P$ si et seulement si…`, [R`$P$ se factorise par $(x - a)$`, R`$P$ se factorise par $(x + a)$`, R`$P(0) = a$`, R`$P'(a) = 0$`], 0, ""),
        q(R`Le discriminant de $ax^2 + bx + c$ vaut…`, [R`$b^2 - 4ac$`, R`$b^2 + 4ac$`, R`$4ac - b^2$`, R`$b - 4ac$`], 0, ""),
        q(R`Si $\Delta < 0$, le trinôme $ax^2 + bx + c$…`, ["n'a pas de racine réelle", "a deux racines réelles", "a une racine double", "est nul"], 0, ""),
        q(R`Les racines de $x^2 - 5x + 6$ sont…`, [R`$2$ et $3$`, R`$-2$ et $-3$`, R`$1$ et $6$`, R`$-1$ et $6$`], 0, R`$\Delta = 25 - 24 = 1$, $x = \dfrac{5 \pm 1}{2}$.`),
        q(R`Pour $ax^2 + bx + c$ de racines $x_1$, $x_2$ : $x_1 + x_2 = $…`, [R`$-\dfrac{b}{a}$`, R`$\dfrac{b}{a}$`, R`$\dfrac{c}{a}$`, R`$-\dfrac{c}{a}$`], 0, R`Et $x_1 x_2 = \dfrac{c}{a}$.`),
        q(R`Un polynôme de degré $n$ (non nul) a au plus…`, [R`$n$ racines`, R`$n - 1$ racines`, R`$2n$ racines`, "une infinité de racines"], 0, ""),
        q(R`$x^3 - 1$ se factorise en…`, [R`$(x - 1)(x^2 + x + 1)$`, R`$(x - 1)^3$`, R`$(x + 1)(x^2 - x + 1)$`, R`$(x - 1)(x^2 - x + 1)$`], 0, R`$1$ est racine évidente, puis division euclidienne.`),
        q(R`En dehors de ses racines, le trinôme $ax^2 + bx + c$ est du signe de…`, [R`$a$`, R`$-a$`, R`$c$`, R`$b$`], 0, "Il est du signe de a à l'extérieur des racines, du signe contraire entre elles.")
    ];
    const QCM_TRIGO = [
        q(R`Pour tout réel $x$, $\cos^2 x + \sin^2 x = $…`, [R`$1$`, R`$0$`, R`$2$`, R`$\cos 2x$`], 0, ""),
        q(R`$\cos\dfrac{\pi}{3}$ vaut…`, [R`$\dfrac{1}{2}$`, R`$\dfrac{\sqrt{3}}{2}$`, R`$\dfrac{\sqrt{2}}{2}$`, R`$0$`], 0, ""),
        q(R`$\sin\dfrac{\pi}{6}$ vaut…`, [R`$\dfrac{1}{2}$`, R`$\dfrac{\sqrt{3}}{2}$`, R`$1$`, R`$\dfrac{\sqrt{2}}{2}$`], 0, ""),
        q(R`$\cos(a + b) = $…`, [R`$\cos a \cos b - \sin a \sin b$`, R`$\cos a \cos b + \sin a \sin b$`, R`$\cos a + \cos b$`, R`$\sin a \cos b + \cos a \sin b$`], 0, ""),
        q(R`$\sin 2a = $…`, [R`$2 \sin a \cos a$`, R`$2 \sin a$`, R`$\sin^2 a - \cos^2 a$`, R`$\cos^2 a - \sin^2 a$`], 0, ""),
        q(R`$\cos 2a = $…`, [R`$2\cos^2 a - 1$`, R`$2\cos a$`, R`$1 + 2\sin^2 a$`, R`$2 \sin a \cos a$`], 0, R`Aussi $\cos^2 a - \sin^2 a$ et $1 - 2\sin^2 a$.`),
        q(R`$\cos(\pi - x) = $…`, [R`$-\cos x$`, R`$\cos x$`, R`$\sin x$`, R`$-\sin x$`], 0, R`Et $\sin(\pi - x) = \sin x$.`),
        q(R`Les solutions de $\cos x = \cos a$ sont…`, [R`$x = a + 2k\pi$ ou $x = -a + 2k\pi$`, R`$x = a + 2k\pi$ ou $x = \pi - a + 2k\pi$`, R`$x = a + k\pi$`, R`$x = a$ seulement`], 0, R`Pour $\sin x = \sin a$ : $x = a + 2k\pi$ ou $x = \pi - a + 2k\pi$.`),
        q(R`$\tan\dfrac{\pi}{4}$ vaut…`, [R`$1$`, R`$0$`, R`$\sqrt{3}$`, R`$\dfrac{\sqrt{2}}{2}$`], 0, ""),
        q(R`$\pi$ radians correspondent à…`, [R`$180°$`, R`$360°$`, R`$90°$`, R`$3{,}14°$`], 0, "")
    ];
    const QCM_LIMITES = [
        q(R`$\displaystyle\lim_{x \to +\infty} \dfrac{1}{x} = $…`, [R`$0$`, R`$+\infty$`, R`$1$`, "n'existe pas"], 0, ""),
        q(R`$\displaystyle\lim_{x \to -\infty} e^x = $…`, [R`$0$`, R`$-\infty$`, R`$1$`, R`$+\infty$`], 0, ""),
        q(R`$\displaystyle\lim_{x \to 0^+} \ln x = $…`, [R`$-\infty$`, R`$0$`, R`$1$`, R`$+\infty$`], 0, ""),
        q("Laquelle n'est PAS une forme indéterminée ?", [R`$\dfrac{1}{\infty}$`, R`$\infty - \infty$`, R`$0 \times \infty$`, R`$\dfrac{0}{0}$`], 0, R`$\dfrac{1}{\infty}$ tend vers $0$ : ce n'est pas indéterminé.`),
        q(R`$\displaystyle\lim_{x \to +\infty} \dfrac{2x^2 + 1}{x^2 - 3} = $…`, [R`$2$`, R`$+\infty$`, R`$0$`, R`$-\dfrac{1}{3}$`], 0, "Rapport des termes de plus haut degré : 2x²/x² = 2."),
        q(R`Si $\displaystyle\lim_{x \to a} f(x) = \pm\infty$, la courbe a…`, [R`une asymptote verticale d'équation $x = a$`, R`une asymptote horizontale $y = a$`, "une tangente horizontale", "un point d'inflexion"], 0, ""),
        q(R`Si $\displaystyle\lim_{x \to +\infty} f(x) = \ell$, la courbe a…`, [R`une asymptote horizontale d'équation $y = \ell$`, R`une asymptote verticale $x = \ell$`, "une asymptote oblique", "aucune asymptote"], 0, ""),
        q(R`Si $g \leq f \leq h$ et que $g$ et $h$ tendent vers la même limite $\ell$…`, [R`$f$ tend aussi vers $\ell$ (théorème des gendarmes)`, R`$f$ tend vers $0$`, R`$f$ n'a pas de limite`, R`$f$ tend vers $2\ell$`], 0, ""),
        q(R`Théorème des valeurs intermédiaires : si $f$ est continue sur $[a\,;b]$ et $k$ entre $f(a)$ et $f(b)$…`, [R`il existe $c$ dans $[a\,;b]$ tel que $f(c) = k$`, R`$f$ est croissante`, R`$f(k) = 0$`, R`$f$ est dérivable`], 0, "Si f est en plus strictement monotone, c est unique."),
        q(R`$\displaystyle\lim_{x \to 0} \dfrac{\sin x}{x} = $…`, [R`$1$`, R`$0$`, R`$+\infty$`, "n'existe pas"], 0, "")
    ];
    const QCM_DERIVATION = [
        q(R`L'équation de la tangente à la courbe de $f$ en $a$ est…`, [R`$y = f'(a)(x - a) + f(a)$`, R`$y = f(a)(x - a) + f'(a)$`, R`$y = f'(a)\,x$`, R`$y = f'(x)(x - a)$`], 0, ""),
        q(R`La dérivée de $x^n$ est…`, [R`$n\,x^{n-1}$`, R`$x^{n-1}$`, R`$n\,x^n$`, R`$\dfrac{x^{n+1}}{n+1}$`], 0, ""),
        q(R`$(uv)' = $…`, [R`$u'v + uv'$`, R`$u'v'$`, R`$u'v - uv'$`, R`$\dfrac{u'}{v'}$`], 0, ""),
        q(R`$\left(\dfrac{u}{v}\right)' = $…`, [R`$\dfrac{u'v - uv'}{v^2}$`, R`$\dfrac{u'v + uv'}{v^2}$`, R`$\dfrac{u'}{v'}$`, R`$\dfrac{uv' - u'v}{v^2}$`], 0, ""),
        q(R`La dérivée de $e^{u(x)}$ est…`, [R`$u'(x)\,e^{u(x)}$`, R`$e^{u(x)}$`, R`$u(x)\,e^{u(x)-1}$`, R`$e^{u'(x)}$`], 0, ""),
        q(R`La dérivée de $\ln x$ (pour $x > 0$) est…`, [R`$\dfrac{1}{x}$`, R`$\ln x$`, R`$e^x$`, R`$x \ln x$`], 0, ""),
        q(R`La dérivée de $\sqrt{x}$ (pour $x > 0$) est…`, [R`$\dfrac{1}{2\sqrt{x}}$`, R`$\dfrac{1}{\sqrt{x}}$`, R`$2\sqrt{x}$`, R`$\dfrac{\sqrt{x}}{2}$`], 0, ""),
        q(R`La dérivée de $\cos x$ est…`, [R`$-\sin x$`, R`$\sin x$`, R`$-\cos x$`, R`$\tan x$`], 0, R`Et la dérivée de $\sin x$ est $\cos x$.`),
        q(R`Si $f' > 0$ sur un intervalle, alors $f$ y est…`, ["strictement croissante", "strictement décroissante", "constante", "convexe"], 0, ""),
        q(R`Si $f'' \geq 0$ sur un intervalle, alors $f$ y est…`, ["convexe", "concave", "décroissante", "constante"], 0, "La courbe est au-dessus de ses tangentes ; un changement de signe de f'' donne un point d'inflexion.")
    ];
    const QCM_COMPLEXES = [
        q(R`$i^2 = $…`, [R`$-1$`, R`$1$`, R`$i$`, R`$-i$`], 0, ""),
        q(R`Le module de $3 + 4i$ vaut…`, [R`$5$`, R`$7$`, R`$25$`, R`$\sqrt{7}$`], 0, R`$\sqrt{3^2 + 4^2} = 5$.`),
        q(R`Le conjugué de $a + ib$ est…`, [R`$a - ib$`, R`$-a + ib$`, R`$-a - ib$`, R`$b + ia$`], 0, ""),
        q(R`$z\,\bar{z} = $…`, [R`$|z|^2$`, R`$0$`, R`$2\,\mathrm{Re}(z)$`, R`$|z|$`], 0, ""),
        q(R`$e^{i\theta} = $…`, [R`$\cos\theta + i\sin\theta$`, R`$\cos\theta - i\sin\theta$`, R`$\sin\theta + i\cos\theta$`, R`$e^{\theta}$`], 0, "C'est la formule d'Euler."),
        q(R`Un argument de $i$ est…`, [R`$\dfrac{\pi}{2}$`, R`$0$`, R`$\pi$`, R`$-\dfrac{\pi}{2}$`], 0, ""),
        q(R`La forme exponentielle de $1 + i$ est…`, [R`$\sqrt{2}\,e^{i\pi/4}$`, R`$2\,e^{i\pi/4}$`, R`$\sqrt{2}\,e^{i\pi/2}$`, R`$e^{i\pi/4}$`], 0, R`$|1 + i| = \sqrt{2}$ et $\arg(1 + i) = \dfrac{\pi}{4}$.`),
        q(R`Formule de Moivre : $(\cos\theta + i\sin\theta)^n = $…`, [R`$\cos(n\theta) + i\sin(n\theta)$`, R`$\cos^n\theta + i\sin^n\theta$`, R`$n\cos\theta + in\sin\theta$`, R`$\cos(\theta^n) + i\sin(\theta^n)$`], 0, ""),
        q(R`$\cos\theta = $…`, [R`$\dfrac{e^{i\theta} + e^{-i\theta}}{2}$`, R`$\dfrac{e^{i\theta} - e^{-i\theta}}{2i}$`, R`$\dfrac{e^{i\theta} - e^{-i\theta}}{2}$`, R`$e^{i\theta}$`], 0, R`Et $\sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}$.`),
        q(R`Pour un produit $z_1 z_2$…`, ["les modules se multiplient et les arguments s'ajoutent", "les modules s'ajoutent et les arguments se multiplient", "les modules et les arguments s'ajoutent", "les modules et les arguments se multiplient"], 0, "")
    ];
    const QCM_REGIME = [
        q("En notation complexe, dériver une grandeur sinusoïdale revient à…", ["multiplier par jω", "diviser par jω", "multiplier par ω", "prendre la partie réelle"], 0, "Intégrer revient à diviser par jω."),
        q("L'impédance complexe d'une bobine d'inductance L vaut…", ["jLω", "1/(jLω)", "L/ω", "R + L"], 0, ""),
        q("L'impédance complexe d'un condensateur de capacité C vaut…", ["1/(jCω)", "jCω", "C/ω", "jω/C"], 0, ""),
        q("Pour une bobine idéale, la tension u est…", ["en avance de π/2 sur le courant", "en retard de π/2 sur le courant", "en phase avec le courant", "en opposition de phase"], 0, "arg Z_L = +π/2."),
        q("À basse fréquence, un condensateur se comporte comme…", ["un interrupteur ouvert", "un fil", "une résistance nulle", "une bobine"], 0, "|Z_C| = 1/(Cω) devient très grand ; à haute fréquence, il se comporte comme un fil."),
        q("Deux impédances en série : l'impédance équivalente vaut…", ["Z₁ + Z₂", "Z₁Z₂/(Z₁+Z₂)", "1/Z₁ + 1/Z₂", "Z₁ − Z₂"], 0, "En parallèle, ce sont les inverses qui s'ajoutent."),
        q("La puissance active en régime sinusoïdal vaut…", ["P = U_eff I_eff cos φ", "P = U_eff I_eff sin φ", "P = U_eff I_eff", "P = U_m I_m"], 0, "Q = U_eff I_eff sin φ (var), S = U_eff I_eff (VA)."),
        q("Le triangle des puissances donne…", ["S² = P² + Q²", "S = P + Q", "P² = S² + Q²", "Q = P·S"], 0, "Et cos φ = P/S, le facteur de puissance."),
        q("Quels dipôles consomment de la puissance active ?", ["Seulement les résistances", "Les bobines", "Les condensateurs", "Tous les dipôles"], 0, "L et C échangent de l'énergie avec la source : P = 0 et Q ≠ 0."),
        q("Circuit RC série, tension prise aux bornes de C : U_C = E / …", ["√(1 + (RCω)²)", "(1 + RCω)", "√(R² + C²)", "RCω"], 0, "U_C = E / (1 + jRCω), donc module E/√(1 + (RCω)²) et phase −arctan(RCω)."),
        { calc: true, q: "Un dipôle est alimenté sous U_eff = 230 V, I_eff = 5 A, avec cos φ = 0,8 (φ > 0). Calcule S, P et Q.", src: 'Cours',
            steps: ["S = U_eff I_eff = 230 × 5 = 1 150 VA.", "P = S cos φ = 1 150 × 0,8 = 920 W.", "sin φ = √(1 − 0,8²) = 0,6, donc Q = S sin φ = 690 var (et on vérifie S² = P² + Q²)."] }
    ];
    const QCM_COURANTS = [
        q("Qui est à l'origine de l'organisation scientifique du travail (OST) ?", ["Frederick W. Taylor", "Henry Ford", "Taiichi Ohno", "Kiichiro Toyoda"], 0, ""),
        q("« The one best way », chez Taylor, c'est…", ["la méthode de fabrication optimale", "le travail à la chaîne", "le juste-à-temps", "l'amélioration continue"], 0, ""),
        q("La division verticale du travail (Taylor) sépare…", ["ceux qui conçoivent (ingénieurs) de ceux qui exécutent (ouvriers)", "les tâches en gestes simples chronométrés", "les ateliers par produit", "les équipes de jour et de nuit"], 0, "La division horizontale découpe la production en tâches simples et répétitives."),
        q("Qu'ajoute le fordisme au taylorisme ?", ["Le travail à la chaîne, la standardisation et des salaires élevés", "Le juste-à-temps", "Les cercles de qualité", "La polyvalence des ouvriers"], 0, ""),
        q("Pourquoi Ford verse-t-il des salaires élevés ?", ["Pour motiver, fidéliser, et pour que les ouvriers achètent les voitures", "Parce que la loi l'impose", "Pour réduire la production", "Pour remplacer le travail à la chaîne"], 0, ""),
        q("Le toyotisme vise surtout…", ["les délais, la qualité et les coûts, avec peu de stocks", "la production de masse standardisée", "le salaire au rendement", "la division verticale du travail"], 0, ""),
        q("Lequel n'est PAS un des 5 zéros ?", ["Zéro salarié", "Zéro stock", "Zéro défaut", "Zéro panne"], 0, "Les 5 zéros : stock, délai, défaut, panne, papier."),
        q("Le kaizen, c'est…", ["l'amélioration continue", "le travail à la chaîne", "le stock de sécurité", "le chronométrage des tâches"], 0, ""),
        q("Zéro panne s'obtient par…", ["l'autonomisation des machines et la maintenance", "l'informatisation", "le flux tendu", "le salaire au rendement"], 0, "Zéro papier ← informatisation ; zéro stock ← flux tendu."),
        q("Une limite du taylorisme et du fordisme est…", ["des systèmes figés, incapables de répondre à une demande différenciée", "une productivité trop faible", "des coûts de production trop élevés", "l'absence de bureau des méthodes"], 0, "")
    ];
    const QCM_VALEUR = [
        q("La valeur, en analyse de la valeur, vaut…", ["Qualité de la fonction / Coût de la fonction", "Coût / Qualité", "Prix de vente − coût", "Qualité × coût"], 0, ""),
        q("La démarche d'analyse de la valeur est…", ["fonctionnelle, économique et pluridisciplinaire", "uniquement économique", "réalisée par une seule personne", "centrée sur les pièces"], 0, ""),
        q("En analyse de la valeur, un produit est vu comme…", ["un assemblage de fonctions", "un assemblage de pièces", "une liste de matériaux", "une nomenclature"], 0, ""),
        q("Combien de phases compte la démarche d'analyse de la valeur ?", ["7", "5", "3", "10"], 0, "Orienter, rechercher l'information, analyser fonctionnellement, rechercher les solutions, étudier et évaluer, bilan prévisionnel, suivre la réalisation."),
        q("Qui organise et conduit l'action d'analyse de la valeur ?", ["L'animateur", "Le décideur", "Le client", "Le fournisseur"], 0, "Le décideur représente la direction et prend les décisions."),
        q("La première phase consiste à…", ["orienter l'action (enjeu, cahier des charges fonctionnel, budget, groupe)", "suivre la réalisation", "faire le bilan prévisionnel", "rechercher des solutions"], 0, ""),
        q("Une économie de 0,23 € par pièce sur 120 000 pièces par an représente…", ["27 600 € par an", "2 760 € par an", "276 000 € par an", "0,97 € par an"], 0, "0,23 × 120 000 = 27 600 €."),
        q("Laquelle est une erreur à éviter ?", ["Confondre baisse de coût et création de valeur", "Cibler ce qui pèse sur les coûts", "Suivre les effets après la mise en œuvre", "Travailler en groupe"], 0, "Une solution moins chère peut dégrader le service rendu."),
        q("Quel défaut se voit le moins facilement ?", ["La sur-qualité", "La sous-qualité", "Une panne", "Un retard"], 0, "La sous-qualité se voit vite, la sur-qualité beaucoup moins.")
    ];
    const QCM_USINAGE = [
        q("L'usinage est une mise en forme par…", ["enlèvement de matière", "moulage", "forgeage", "ajout de matière"], 0, ""),
        q("En tournage, le mouvement de coupe est…", ["la rotation de la pièce", "la rotation de l'outil", "la translation de la pièce", "la translation de l'outil"], 0, "L'avance est la translation de l'outil."),
        q("En fraisage, le mouvement de coupe est…", ["la rotation de la fraise", "la rotation de la pièce", "la translation de la fraise", "le serrage dans l'étau"], 0, "L'avance est le déplacement de la pièce."),
        q("Une pièce tournée comporte surtout des formes…", ["de révolution", "planes", "quelconques", "en étoile"], 0, ""),
        q("Sur une machine-outil, l'axe Z est…", ["suivant l'axe de la broche, positif quand l'outil s'éloigne de la pièce", "horizontal, vers l'opérateur", "vertical, vers le bas", "l'axe de rotation de la table"], 0, "A, B, C sont les rotations autour de X, Y, Z."),
        q("L'intérêt d'un usinage 4 ou 5 axes est…", ["d'atteindre plus de surfaces sans démonter la pièce", "de réduire la vitesse de coupe", "de supprimer la MIP/MAP", "de n'utiliser qu'un outil"], 0, ""),
        q("Quelle opération donne un trou de grande précision (qualité 6-7) ?", ["L'alésage (alésoir)", "Le perçage (foret)", "Le pointage", "Le centrage"], 0, "Le perçage donne une qualité moyenne (IT 10-11)."),
        q("Le pointage sert à…", ["faire une empreinte conique pour guider le foret", "réaliser un filetage", "finir un trou", "faire un trou de centre"], 0, ""),
        q("L'UGV, c'est…", ["l'usinage à grande vitesse, sur commande numérique", "un type de fraise", "un tour conventionnel", "un montage d'usinage"], 0, "Conditions de coupe jusqu'à 10 fois plus élevées qu'en usinage conventionnel.")
    ];
    const QCM_SURFACES = [
        q("Quel outil réalise un filetage à l'intérieur d'un trou ?", ["Un taraud", "Un alésoir", "Un foret à pointer", "Une fraise à surfacer"], 0, ""),
        q("Quel outil sert à finir un trou en qualité H7 ou H8 ?", ["Un alésoir", "Un foret", "Un taraud", "Une fraise 2 tailles"], 0, "Un foret donne une tolérance H13."),
        q("En tournage, l'ébauche consiste à…", ["enlever un maximum de matière en un minimum de temps", "obtenir le meilleur état de surface", "couper la pièce en deux", "faire un filetage"], 0, ""),
        q("En fraisage, une rainure est formée de…", ["trois plans, le fond perpendiculaire aux deux autres", "deux plans perpendiculaires", "un seul plan", "une forme creuse quelconque"], 0, "Deux plans perpendiculaires : un épaulement."),
        q("Le lamage (chambrage) sert à…", ["noyer la tête d'une vis", "calibrer un trou", "réaliser un filetage", "usiner un plan"], 0, ""),
        q("En tournage, le dressage donne…", ["un plan perpendiculaire à l'axe de la pièce", "une surface de même axe que la pièce", "une gorge", "un filetage"], 0, "Le chariotage donne une surface de même axe que la pièce."),
        q("En tournage, un épaulement s'obtient par…", ["un chariotage et un dressage", "un perçage", "un tronçonnage", "un profilage seul"], 0, ""),
        q("Pour le tronçonnage et les gorges, on prend…", ["50 % des valeurs de coupe habituelles", "le double des valeurs habituelles", "les mêmes valeurs qu'en finition", "une vitesse nulle"], 0, ""),
        q("La fraise à surfacer usine…", ["un plan perpendiculaire à son axe de rotation", "un trou", "un filetage", "une gorge"], 0, "")
    ];
    const QCM_PROJET = [
        q("Un projet se caractérise par…", ["des objectifs identifiés, un début et une fin, une équipe et des actions coordonnées", "une production en continu sans date de fin", "une seule personne qui réalise tout", "l'absence de budget"], 0, ""),
        q("Les brevets et le savoir-faire sont des ressources…", ["intangibles", "tangibles", "financières", "matérielles"], 0, "Ressources tangibles : humaines, financières, matérielles, temps."),
        q("Un jalon, c'est…", ["une étape prévue à l'avance avec revue de projet et comparaison réel / prévu", "une tâche fictive", "la tâche la plus longue", "le dernier jour du projet"], 0, ""),
        q("Pour tracer un Gantt, on classe d'abord les tâches…", ["par rangs, à partir du tableau des antécédents", "par ordre alphabétique", "de la plus longue à la plus courte", "par coût"], 0, "Des tâches parallèles ont le même rang."),
        q("Un jalonnement au plus tôt…", ["démarre les tâches dès que possible et garde une marge pour les imprévus", "démarre les tâches le plus tard possible", "supprime toutes les marges", "réduit les stocks au minimum"], 0, "Au plus tard : stocks minimaux mais aucune marge pour les imprévus."),
        q("Dans un réseau PERT, les tâches sont représentées par…", ["des flèches", "des cercles", "des rectangles", "des pointillés uniquement"], 0, "Les étapes sont des cercles (date au plus tôt, date au plus tard, numéro)."),
        q("Une tâche fictive dans un PERT…", ["a une durée nulle et traduit une relation d'antériorité", "dure toujours 1 jour", "est une tâche oubliée", "n'a pas d'antécédent"], 0, "Elle se dessine en pointillés."),
        q("Le chemin critique est formé…", ["des tâches sans marge : un retard sur l'une retarde tout le projet", "des tâches les plus courtes", "des tâches fictives", "des tâches qui ont le plus de marge"], 0, ""),
        q("Tâches C (4 h, sans antécédent), A (2 h, après C), D (6 h, après C), B (3 h, après A, C, D). Durée du projet ?", ["13 h", "15 h", "9 h", "11 h"], 0, "C (4 h) puis D (6 h), puis B (3 h) : 4 + 6 + 3 = 13 h ; A a 4 h de marge.")
    ];
    const QCM_GRAFCET = [
        q("Le GRAFCET décrit le comportement…", ["de la partie commande d'un automatisme séquentiel", "de la partie opérative seulement", "d'un circuit combinatoire", "d'un moteur électrique"], 0, ""),
        q("Le GRAFCET de niveau 2 précise…", ["les noms des capteurs, des actionneurs et des variables de l'automate", "seulement les actions et les conditions", "le prix des composants", "le schéma électrique"], 0, "Le niveau 1 décrit le fonctionnement sans choix technologique."),
        q("Comment se dessine l'étape initiale ?", ["Par un double carré", "Par un cercle", "Par un trait épais", "Par un losange"], 0, ""),
        q("La réceptivité, c'est…", ["la condition à remplir pour franchir une transition", "l'ordre envoyé à un actionneur", "le numéro d'une étape", "l'étape de repos"], 0, ""),
        q("Une transition est validée quand…", ["toutes les étapes immédiatement précédentes sont actives", "sa réceptivité est vraie", "l'étape suivante est active", "l'automate démarre"], 0, "Elle est franchie quand elle est validée ET que sa réceptivité est vraie."),
        q("Le franchissement d'une transition…", ["active les étapes suivantes et désactive les étapes précédentes", "désactive toutes les étapes", "active seulement l'étape initiale", "ne change rien"], 0, ""),
        q("Au démarrage, quelles étapes sont actives ?", ["Seulement les étapes initiales", "Toutes les étapes", "Aucune étape", "La dernière étape"], 0, ""),
        q("Le sens normal d'évolution d'un GRAFCET est…", ["de haut en bas (une flèche est nécessaire dans l'autre sens)", "de bas en haut", "de gauche à droite", "au choix"], 0, ""),
        q("Une action associée à une étape s'exécute…", ["tant que l'étape est active", "seulement au démarrage", "quand la réceptivité est fausse", "toujours"], 0, "")
    ];
    const QCM_COMBINATOIRE = [
        q("Dans un système combinatoire, la sortie dépend…", ["uniquement de la combinaison des entrées à l'instant considéré", "aussi de l'état précédent", "du temps écoulé", "de la tension d'alimentation"], 0, "Un système séquentiel a une mémoire (bascules)."),
        q("En algèbre de Boole, 1 + 1 vaut…", ["1", "2", "0", "10"], 0, ""),
        q("a + ā vaut…", ["1", "0", "a", "ā"], 0, "Et a · ā = 0."),
        q("a + a·b se simplifie en…", ["a", "b", "a·b", "1"], 0, "C'est l'absorption."),
        q("a + ā·b se simplifie en…", ["a + b", "a·b", "a", "ā + b"], 0, ""),
        q("Selon De Morgan, le complément de (a + b) vaut…", ["ā · b̄", "ā + b̄", "a · b", "a + b"], 0, "Et le complément de (a · b) vaut ā + b̄."),
        q("Combien de combinaisons pour une table de vérité à 4 entrées ?", ["16", "8", "4", "32"], 0, "2⁴ = 16."),
        q("Dans la forme canonique, on écrit un produit pour chaque ligne où…", ["F = 1, chaque variable étant complémentée si elle vaut 0", "F = 0", "toutes les entrées valent 1", "a = 1"], 0, ""),
        q("Le tableau de Karnaugh sert à…", ["simplifier une fonction logique", "convertir en binaire", "dessiner un GRAFCET", "calculer une tension"], 0, "On regroupe les cases à 1 par paquets de 1, 2, 4, 8…")
    ];
    const QCM_PORTES = [
        q("La porte ET (AND) donne 1…", ["uniquement si toutes les entrées valent 1", "si au moins une entrée vaut 1", "si les entrées sont différentes", "si toutes les entrées valent 0"], 0, ""),
        q("La porte OU (OR) donne 1…", ["si au moins une entrée vaut 1", "uniquement si toutes les entrées valent 1", "si les entrées sont identiques", "jamais"], 0, ""),
        q("La porte NON-ET (NAND) donne 0…", ["uniquement si toutes les entrées valent 1", "si au moins une entrée vaut 0", "si les entrées sont différentes", "toujours"], 0, ""),
        q("La porte NON-OU (NOR) donne 1…", ["uniquement si toutes les entrées valent 0", "si au moins une entrée vaut 1", "si les entrées sont différentes", "toujours"], 0, ""),
        q("Le OU exclusif (XOR) donne 1…", ["si les deux entrées sont différentes", "si les deux entrées sont identiques", "si les deux entrées valent 1", "si les deux entrées valent 0"], 0, "a ⊕ b = a·b̄ + ā·b."),
        q("Sur un symbole de porte, un petit cercle indique…", ["une inversion", "une masse", "une entrée inutilisée", "une horloge"], 0, ""),
        q("Quelles portes sont dites universelles ?", ["NAND et NOR", "ET et OU", "XOR et XNOR", "OUI et NON"], 0, "Toute fonction logique se réalise avec seulement des NAND, ou seulement des NOR."),
        q("Avec une seule porte NAND, entrées reliées ensemble, on obtient…", ["une porte NON", "une porte ET", "une porte OU", "une porte XOR"], 0, "ā = (a · a) complémenté."),
        q("Le symbole européen d'une porte logique (norme CEI) est…", ["un rectangle contenant un symbole", "une forme propre à chaque porte", "un cercle", "un triangle"], 0, "La forme propre à chaque porte est le symbole américain (ANSI).")
    ];
    const LIAISONS = [
        ['Encastrement', '0', '0 translation, 0 rotation'],
        ['Pivot', '1', '1 rotation'],
        ['Glissière', '1', '1 translation'],
        ['Hélicoïdale', '1', 'rotation et translation liées (pas de la vis)'],
        ['Pivot glissant', '2', '1 rotation + 1 translation de même axe'],
        ['Appui plan', '3', '2 translations + 1 rotation'],
        ['Rotule (sphérique)', '3', '3 rotations'],
        ['Linéaire annulaire (sphère-cylindre)', '4', '1 translation + 3 rotations'],
        ['Linéaire rectiligne', '4', '2 translations + 2 rotations'],
        ['Ponctuelle (sphère-plan)', '5', '2 translations + 3 rotations']
    ];
    const QCM_LIAISONS = [
        q("Combien de degrés de liberté laisse une liaison pivot ?", ["1 (une rotation)", "0", "2", "3"], 0, ""),
        q("Une liaison glissière autorise…", ["une seule translation", "une seule rotation", "une rotation et une translation de même axe", "trois rotations"], 0, ""),
        q("Une liaison pivot glissant autorise…", ["une rotation et une translation de même axe", "une seule rotation", "deux translations", "aucun mouvement"], 0, ""),
        q("Une liaison rotule (sphérique) autorise…", ["trois rotations", "trois translations", "une rotation", "deux rotations et une translation"], 0, ""),
        q("Une liaison appui plan laisse…", ["2 translations et 1 rotation", "3 rotations", "1 translation", "0 degré de liberté"], 0, ""),
        q("Une liaison encastrement laisse…", ["0 degré de liberté", "1 degré de liberté", "6 degrés de liberté", "3 degrés de liberté"], 0, ""),
        q("Dans une liaison hélicoïdale, la rotation et la translation sont…", ["liées par le pas", "indépendantes", "impossibles", "perpendiculaires"], 0, ""),
        q("Une liaison ponctuelle (sphère-plan) laisse…", ["5 degrés de liberté", "1 degré de liberté", "3 degrés de liberté", "0 degré de liberté"], 0, ""),
        q("Un solide libre dans l'espace a…", ["6 degrés de liberté (3 translations, 3 rotations)", "3 degrés de liberté", "4 degrés de liberté", "12 degrés de liberté"], 0, "Une liaison supprime une partie de ces 6 mouvements possibles.")
    ];

    // ==========================================
    // Les parties
    // ==========================================
    const physA1 = (window.StudicamPhysA1 && window.StudicamPhysA1.cours) || [];
    // copie du chapitre de la Révision DS de physique A1, avec la fiche de la leçon correspondante
    const physDe = (id) => { const s = physA1.find(x => x.id === id); return s ? Object.assign({}, s, { fiche: ficheDe('ph1-' + id) }) : null; };
    const PHYS = ['grandeurs', 'dipoles', 'theoremes', 'sinus'].map(physDe).filter(Boolean)
        .concat([chapitre('CH5', 'ph1-regime', { sous: 'Notation complexe, impédances, circuit RC, puissances', qcm: QCM_REGIME })]);

    const MATHS = [
        chapitre('CH1', 'm1-calculs', { qcm: QCM_CALCULS, exo: 'm1-calculs', sous: 'Factorielle, combinaisons, sommes, binôme de Newton' }),
        chapitre('CH2', 'm1-polynomes', { qcm: QCM_POLYNOMES, exo: 'm1-polynomes', sous: 'Racines, factorisation, second degré, degré 3' }),
        chapitre('CH3', 'm1-trigo', { qcm: QCM_TRIGO, exo: 'm1-trigo', sous: 'Cercle trigonométrique, formules, équations' }),
        chapitre('CH4', 'm1-limites', { qcm: QCM_LIMITES, exo: 'm1-limites', sous: 'Asymptotes, formes indéterminées, gendarmes, TVI' }),
        chapitre('CH5', 'm1-derivation', { qcm: QCM_DERIVATION, exo: 'm1-derivation', sous: 'Tangente, dérivées, variations, convexité' }),
        chapitre('CH7', 'm1-complexes', { qcm: QCM_COMPLEXES, exo: 'm1-complexes', sous: 'Formes algébrique, trigonométrique, exponentielle' })
    ];
    const CE = [
        chapitre('CH1', 'ce1-production', { exo: 'ce1-production', sous: 'Centrales, réseau, transport, dangers du courant' }),
        chapitre('CH2', 'ce1-schemas', { exo: 'ce1-schemas', sous: 'Normes, repérage, appareillage, installations domestiques' })
    ];
    const CM = [
        chapitre('CH1', 'cm1-liaisons', { titre: 'Liaisons et torseurs associés', sous: 'Liaisons cinématiques, degrés de liberté, torseurs', qcm: QCM_LIAISONS,
            sections: [S('Les liaisons usuelles', 'link',
                P(`Une liaison entre deux solides supprime une partie des 6 mouvements possibles (3 translations, 3 rotations). Les mouvements qui restent sont les <b>degrés de liberté</b>.`),
                T(['Liaison', 'Degrés de liberté', 'Mouvements possibles'], LIAISONS),
                NOTE('Le chapitre complet', `Les schémas 2D/3D et les torseurs cinématiques et statiques de chaque liaison sont dans le chapitre 1 de CM de 1ère année (Liaisons et torseurs associés).`))] }),
        chapitre('CH2', 'cm1-torseurs', { exo: 'cm1-torseurs', sous: 'Résultante, moment, changement de point, glisseur, couple' }),
        chapitre('CH3', 'cm1-vecteurs', { exo: 'cm1-vecteurs', sous: 'Produit scalaire, produit vectoriel, base orthonormée directe' }),
        chapitre('CH4', 'cm1-cotation', { exo: 'cm1-cotation', sous: 'Écarts, IT, jeu et serrage, ajustements ISO' }),
        chapitre('CH5', 'cm1-cinematique', { exo: 'cm1-cinematique', sous: 'Translation, rotation, composition des vitesses, équiprojectivité, CIR' }),
        chapitre('CH6', 'cm1-statique', { exo: 'cm1-statique', sous: 'Actions mécaniques, isolement, PFS, méthodes analytique et graphique' })
    ];
    const OI = [
        chapitre('CH1', 'oi1-courants', { qcm: QCM_COURANTS, sous: 'Taylorisme, fordisme, toyotisme, 5 zéros' }),
        chapitre('CH2', 'oi1-projet', { qcm: QCM_PROJET, exo: 'oi1-projet', sous: 'Gantt, PERT, marges, chemin critique' }),
        chapitre('CH3', 'oi1-valeur', { qcm: QCM_VALEUR, sous: 'Valeur, 7 phases, exemple chiffré' }),
        chapitre('CH4', 'oi1-usinage', { qcm: QCM_USINAGE, sous: 'Tournage, fraisage, axes machine, opérations axiales, UGV' }),
        chapitre('CH5', 'oi1-surfaces', { qcm: QCM_SURFACES, sous: 'Outils et opérations de fraisage et de tournage' }),
        chapitre('CH6', 'oi1-mipmap', { exo: 'oi1-mipmap', sous: 'Mise et maintien en position, 3-2-1' }),
        chapitre('CH7', 'oi1-contrat', { exo: 'oi1-contrat', sous: 'BE, BM, APEF, gamme, contrat de phase' }),
        chapitre('CH8', 'oi1-coupe', { exo: 'oi1-coupe', sous: 'Vc, N, f, Vf' }),
        chapitre('CH9', 'oi1-production', { exo: 'oi1-production', sous: 'Capacité, cadence, stocks, Wilson' })
    ];
    const AII = [
        chapitre('CH1', 'aii-grafcet', { qcm: QCM_GRAFCET, sous: 'Étapes, transitions, réceptivités, actions, règles' }),
        chapitre('CH2', 'aii-combinatoire', { qcm: QCM_COMBINATOIRE, sous: 'Boole, tables de vérité, Karnaugh' }),
        chapitre('CH4', 'aii-portes', { qcm: QCM_PORTES, sous: 'Portes logiques, symboles, tables de vérité' }),
        chapitre('CH6', 'aii-pneu', { exo: 'aii-pneu', sous: 'Vérins, distributeurs, schémas' })
    ];
    // ==========================================
    // Partiels de décembre 2025 (sujets de l'an dernier) : énoncés complets, correction cachée
    // (bouton « Voir la correction », balise <details>), recalculée quand la copie était fausse
    // ==========================================
    const CORR = (...blocs) => `<details class="group rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-4 py-3">`
        + `<summary class="cursor-pointer select-none text-sm font-bold text-emerald-400 list-none flex items-center gap-2">`
        + `<span class="group-open:hidden">▶ Voir la correction</span><span class="hidden group-open:inline">▼ Cacher la correction</span></summary>`
        + `<div class="mt-3 space-y-3">${blocs.join('')}</div></details>`;
    const QUESTIONS = (items) => `<ol class="list-decimal pl-5 space-y-1.5 text-slate-200 text-sm leading-relaxed">${items.map(i => `<li>${i}</li>`).join('')}</ol>`;
    const SCHEMA = (svg, legende) => `<figure class="bg-slate-950/60 rounded-xl border border-slate-800 p-3 text-slate-300">${svg}`
        + (legende ? `<figcaption class="text-xs text-slate-400 text-center mt-1">${legende}</figcaption>` : '') + `</figure>`;
    const FLECHE = (id) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>`;
    const svgOuvre = (vb, max) => `<svg viewBox="${vb}" class="w-full mx-auto" style="max-width:${max}px" fill="none" stroke="currentColor" stroke-width="1.6" font-size="11" font-family="sans-serif">`;
    const txt = (x, y, t, ancre) => `<text x="${x}" y="${y}" fill="currentColor" stroke="none" text-anchor="${ancre || 'middle'}">${t}</text>`;
    const resV = (x, y1, y2) => `<path d="M${x},${y1} V${(y1 + y2) / 2 - 20}"/><rect x="${x - 7}" y="${(y1 + y2) / 2 - 20}" width="14" height="40"/><path d="M${x},${(y1 + y2) / 2 + 20} V${y2}"/>`;
    const resH = (x1, x2, y) => `<path d="M${x1},${y} H${(x1 + x2) / 2 - 22}"/><rect x="${(x1 + x2) / 2 - 22}" y="${y - 7}" width="44" height="14"/><path d="M${(x1 + x2) / 2 + 22},${y} H${x2}"/>`;
    const point = (x, y) => `<circle cx="${x}" cy="${y}" r="2.8" fill="currentColor"/>`;

    const SVG_EX3 = svgOuvre('0 0 340 175', 380) + FLECHE('fl3')
        + resV(70, 15, 60) + resV(70, 60, 110) + resV(70, 110, 160)
        + txt(88, 42, 'R₁', 'start') + txt(88, 90, 'R₂', 'start') + txt(88, 140, 'R₃', 'start')
        + `<path d="M30,160 V15" marker-end="url(#fl3)"/>` + txt(20, 92, 'u') + `<path d="M115,60 V18" marker-end="url(#fl3)"/>` + txt(128, 42, 'u₁')
        + resV(230, 15, 65) + `<path d="M230,65 H200 M230,65 H260"/>` + resV(200, 65, 135) + resV(260, 65, 135) + `<path d="M200,135 H260 M230,135 V160"/>` + point(230, 65) + point(230, 135)
        + txt(248, 44, "R'₁", 'start') + txt(188, 104, "R'₂", 'end') + txt(272, 104, "R'₃", 'start')
        + `<path d="M165,160 V15" marker-end="url(#fl3)"/>` + txt(155, 92, 'v') + `<path d="M310,135 V68" marker-end="url(#fl3)"/>` + txt(323, 104, 'v₃')
        + `</svg>`;
    const SVG_EX4 = svgOuvre('-70 0 520 215', 520) + FLECHE('fl4')
        + `<path d="M40,30 V90"/><circle cx="40" cy="105" r="15"/><path d="M40,120 V180"/><path d="M40,116 V96" marker-end="url(#fl4)"/>` + txt(15, 110, 'E = 30 V', 'end')
        + `<path d="M40,30 H260"/>` + resH(260, 380, 30) + txt(320, 18, 'R₄ = 40 Ω') + point(260, 30) + txt(260, 20, 'C')
        + resV(130, 30, 180) + txt(142, 110, 'R₁ = 20 Ω', 'start')
        + resV(260, 30, 180) + txt(272, 110, 'R₃ = 60 Ω', 'start')
        + resV(380, 30, 180) + txt(392, 110, 'R₅ = 20 Ω', 'start')
        + `<path d="M40,180 H130"/>` + resH(130, 260, 180) + `<path d="M260,180 H380"/>` + point(130, 180) + point(260, 180)
        + txt(128, 200, 'A (masse)', 'end') + txt(268, 200, 'B', 'start') + txt(195, 205, 'R₂ = 100 Ω')
        + `</svg>`;
    const SVG_EX6 = svgOuvre('0 0 360 120', 380) + FLECHE('fl6')
        + `<path d="M30,95 H345" marker-end="url(#fl6)"/><path d="M30,95 V10" marker-end="url(#fl6)"/>` + txt(352, 99, 't', 'start') + txt(22, 30, 'V', 'end') + txt(22, 99, '0', 'end') + txt(10, 60, 'u(t)', 'start')
        + `<path d="M30,30 H118 V95 H140 V30 H228 V95 H250 V30 H338" stroke-width="2"/>`
        + txt(118, 110, 'αT') + txt(140, 110, 'T')
        + `</svg>`;
    const SVG_EX7 = svgOuvre('0 0 340 125', 380) + FLECHE('fl7')
        + `<path d="M10,55 H45" marker-end="url(#fl7)"/>` + txt(25, 45, 'i') + resH(45, 125, 55) + txt(85, 40, 'R')
        + `<path d="M125,55 H150 M150,25 V85"/>` + point(150, 55)
        + `<path d="M150,25 H190 c4,-12 12,-12 16,0 c4,-12 12,-12 16,0 c4,-12 12,-12 16,0 H280"/>` + txt(214, 12, 'L')
        + `<path d="M150,85 H210 M210,73 V97 M220,73 V97 M220,85 H280"/>` + txt(215, 112, 'C')
        + `<path d="M280,25 V85 M280,55 H330"/>` + point(280, 55)
        + `<path d="M330,118 H12" marker-end="url(#fl7)" stroke-dasharray="0"/>` + txt(170, 113, 'u')
        + `</svg>`;

    const PHYS_2025 = {
        id: 'phys-partiel-2025', code: 'P25', titre: 'Partiel de physique de décembre 2025', sous: 'Le sujet de l\'an dernier en entier (2 h, documents interdits, calculatrice autorisée), correction à dévoiler',
        sections: [
            S('Consignes', 'file-text',
                P(`Durée 2 h (2 h 40 avec tiers-temps). Documents interdits, calculatrice autorisée. Le devoir se fait entièrement sur le sujet ; la clarté des raisonnements et la rédaction comptent. Le barème (sur 20) est indicatif.`),
                NOTE('Comment s\'en servir', `Fais chaque exercice au brouillon, puis ouvre la correction. Les corrections sont refaites entièrement : là où la copie que nous avons s'était trompée, c'est la bonne réponse qui est donnée.`)),
            S('Exercice 1 (1 point) : relations des dipôles', 'zap',
                P(`Indiquer, dans chacun des cas suivants, la relation entre les grandeurs demandées.`),
                QUESTIONS([
                    `Générateur (E, r) entre les bornes P (+) et N (−). Le courant I arrive par la gauche sur la borne P ; la flèche de U pointe vers P. <b>Relation entre U et I ?</b>`,
                    `Condensateur de charge q. Le courant i arrive sur l'armature de gauche ; la flèche de u pointe vers la gauche, en sens inverse de i. <b>Relation entre u et q ?</b>`,
                    `Même condensateur, mais la flèche de u pointe vers la droite, dans le même sens que i. <b>Relation entre i et u ?</b>`,
                    `Bobine d'inductance L. Le courant i(t) entre par le haut de la bobine ; la flèche de u(t) va du bas vers le haut. <b>Relation entre u et i ?</b>`
                ]),
                CORR(
                    T(['Cas', 'Convention', 'Relation'], [
                        ['Générateur', 'U et I en sens opposés : récepteur', '<b>U = E + r·I</b>'],
                        ['Condensateur, u opposée à i', 'récepteur', '<b>q = C·u</b>'],
                        ['Condensateur, u dans le sens de i', 'générateur', '<b>i = −C du/dt</b>'],
                        ['Bobine', 'récepteur', '<b>u = L di/dt</b>']
                    ]),
                    UL([
                        `Générateur : U = V<sub>P</sub> − V<sub>N</sub> = E − r × (courant qui <i>sort</i> par P). Ici I <i>entre</i> par P, donc le courant qui sort vaut −I et <b>U = E + r·I</b>. On écrit U = E − r·I quand I sort par la borne + (flèches de U et I dans le même sens).`,
                        `Condensateur : en convention récepteur, q = C·u et i = dq/dt = C du/dt. Une flèche retournée ajoute un signe −.`,
                        `Bobine : u = L·i est faux (erreur de la copie) : la bobine réagit aux <b>variations</b> du courant.`
                    ]))),
            S('Exercice 2 (1,5 point) : tableau R, L, C', 'table',
                P(`Compléter le tableau ci-dessous (u fléchée en convention récepteur par rapport à i).`),
                T(['', 'Résistance', 'Inductance', 'Capacité'], [
                    ['Déphasage de la tension par rapport à l\'intensité (rad)', '', '', ''],
                    ['Impédance complexe (Ω)', '', '', ''],
                    ['Admittance complexe (S)', '', '', '']
                ]),
                CORR(T(['', 'Résistance', 'Inductance', 'Capacité'], [
                    ['Déphasage', '0', '+π/2', '−π/2'],
                    ['Impédance', 'Z<sub>R</sub> = R', 'Z<sub>L</sub> = jLω', 'Z<sub>C</sub> = 1/(jCω) = −j/(Cω)'],
                    ['Admittance', 'Y<sub>R</sub> = 1/R', 'Y<sub>L</sub> = 1/(jLω) = −j/(Lω)', 'Y<sub>C</sub> = jCω']
                ]))),
            S('Exercice 3 (2 points) : diviseurs de tension', 'git-fork',
                SCHEMA(SVG_EX3, `À gauche : R₁, R₂, R₃ en série sous u. À droite : R'₁ en série avec R'₂ // R'₃, sous v.`),
                P(`Exprimer u₁ en fonction de u, R₁, R₂ et R₃, puis v₃ en fonction de v, R'₁, R'₂ et R'₃.`),
                CORR(UL([
                    `R₁, R₂, R₃ sont en série (même courant) : diviseur de tension, <b>u₁ = u·R₁ / (R₁ + R₂ + R₃)</b>.`,
                    `R'₂ et R'₃ sont en parallèle : R<sub>p</sub> = R'₂R'₃ / (R'₂ + R'₃). R<sub>p</sub> est en série avec R'₁, donc v₃ = v·R<sub>p</sub> / (R'₁ + R<sub>p</sub>).`,
                    `En multipliant haut et bas par (R'₂ + R'₃) : <b>v₃ = v·R'₂R'₃ / (R'₁R'₂ + R'₁R'₃ + R'₂R'₃)</b>. (La copie n'avait pas traité v₃.)`
                ]))),
            S('Exercice 4 (4 points) : Thévenin et Norton', 'circuit-board',
                SCHEMA(SVG_EX4, `E = 30 V, R₁ = 20 Ω, R₂ = 100 Ω, R₃ = 60 Ω, R₄ = 40 Ω, R₅ = 20 Ω. Courants notés sur le sujet : I₀ (sortant de E), I₁ (R₁), Iₓ (vers C), I₃ (R₃), I₄ (R₄ et R₅), I₂ (R₂).`),
                QUESTIONS([
                    `Déterminer le générateur de Thévenin équivalent vu de A et B par la résistance R₂.`,
                    `En déduire le générateur de Norton équivalent.`,
                    `Quel courant I₂ traverse la résistance R₂ ?`,
                    `Quelle est l'énergie reçue par la résistance R₂ si le circuit fonctionne 5 h ?`
                ]),
                CORR(
                    OL([
                        `<b>R<sub>th</sub></b> : on retire R₂ et on éteint E (remplacée par un fil). Le rail du haut est alors relié à A : R₁ est court-circuitée. Entre B et A : R₃ // (R₄ + R₅) = 60 // 60 = <b>30 Ω</b>.<br><b>E<sub>th</sub></b> : sans R₂, la branche C → B est un cul-de-sac : aucun courant dans R₃, R₄, R₅, donc aucune chute de tension. V<sub>B</sub> = V<sub>C</sub> = 30 V et V<sub>A</sub> = 0 : <b>E<sub>th</sub> = V<sub>B</sub> − V<sub>A</sub> = 30 V</b>, borne + du côté de B.`,
                        `<b>Norton</b> : I<sub>N</sub> = E<sub>th</sub> / R<sub>th</sub> = 30 / 30 = <b>1 A</b>, en parallèle avec R<sub>N</sub> = R<sub>th</sub> = <b>30 Ω</b>.`,
                        `<b>I₂</b> = E<sub>th</sub> / (R<sub>th</sub> + R₂) = 30 / 130 ≈ <b>0,231 A</b>, de B vers A dans R₂. Vérification par Norton : I₂ = I<sub>N</sub> × R<sub>N</sub>/(R<sub>N</sub> + R₂) = 1 × 30/130, pareil.`,
                        `P₂ = R₂·I₂² = 100 × 0,231² ≈ 5,33 W ; 5 h = 18 000 s ; <b>W = P₂·Δt ≈ 95 900 J ≈ 95,9 kJ</b> (≈ 26,6 Wh).`
                    ]),
                    NOTE('L\'erreur à ne pas faire', `La copie a trouvé E<sub>th</sub> = 0 V en regardant seulement A. Il faut le potentiel des <b>deux</b> bornes : B est relié au + du générateur par des résistances où il ne passe aucun courant, donc il est à 30 V. Avec E<sub>th</sub> = 0, toutes les questions suivantes tombaient à 0.`))),
            S('Exercice 5 (4,5 points) : tension sinusoïdale', 'activity',
                P(`On considère une tension u(t) sinusoïdale alternative de fréquence 50 Hz et d'amplitude 3 V. La phase à l'origine des dates est prise égale à 0.`),
                QUESTIONS([
                    `Donner l'expression mathématique de cette tension, puis son expression complexe.`,
                    `Tracer sa représentation temporelle. Réglages de l'oscilloscope : sensibilité horizontale 2 ms/div, sensibilité verticale 1 V/div.`,
                    `Que vaut sa valeur moyenne U<sub>moy</sub> ? Et sa valeur efficace U<sub>eff</sub> ? Donner alors l'expression de sa valeur efficace complexe.`,
                    `On ajoute à cette tension une composante continue de 2 V. Pourrait-on afficher correctement cette tension à l'oscilloscope avec les réglages précédents ? Justifier.`
                ]),
                CORR(OL([
                    `ω = 2πf = 100π rad/s : <b>u(t) = 3 cos(100πt)</b>. Expression complexe : <b>u = 3 e<sup>j100πt</sup></b> (amplitude complexe 3 e<sup>j0</sup> = 3).`,
                    `T = 1/f = 20 ms, soit 20 / 2 = <b>10 divisions</b> pour une période. Amplitude : 3 V / 1 V/div = <b>3 divisions</b> au-dessus et au-dessous de l'axe. La courbe part de son maximum (+3 div) à t = 0, car c'est un cosinus de phase nulle.`,
                    `U<sub>moy</sub> = <b>0</b> (autant d'aire au-dessus qu'au-dessous). U<sub>eff</sub> = 3/√2 ≈ <b>2,12 V</b>. Valeur efficace complexe : <b>U<sub>eff</sub> = (3/√2)·e<sup>j0</sup> ≈ 2,12</b> (phase nulle).`,
                    `u varie alors de 2 − 3 = −1 V à 2 + 3 = +5 V. L'écran a 8 divisions verticales, soit ±4 V à 1 V/div trace centrée : le sommet à 5 V <b>sort de l'écran</b>. Réponse : non (il faudrait 2 V/div, ou décaler la trace d'une division vers le bas).`
                ]))),
            S('Exercice 6 (2 points) : signal rectangulaire', 'square',
                SCHEMA(SVG_EX6, `u(t) vaut V de 0 à αT, puis 0 de αT à T. Données : V = 10 V, α = 0,8, T = 16 ms.`),
                QUESTIONS([
                    `Établir l'expression de la valeur moyenne de u(t) en fonction de V et de α. Calculer sa valeur numérique.`,
                    `Déterminer l'expression de la valeur efficace de u(t). Calculer sa valeur numérique.`
                ]),
                CORR(OL([
                    `U<sub>moy</sub> = (1/T)∫₀<sup>T</sup> u dt = (1/T)(V·αT + 0) = <b>αV = 0,8 × 10 = 8 V</b>.`,
                    `U<sub>eff</sub>² = (1/T)∫₀<sup>T</sup> u² dt = (1/T)·V²·αT = αV², donc <b>U<sub>eff</sub> = V√α = 10√0,8 ≈ 8,94 V</b>. Erreur de la copie : prendre √(U<sub>moy</sub>²) = 8 V. La valeur efficace se calcule avec la moyenne de <b>u²</b>, pas avec le carré de la moyenne.`
                ]))),
            S('Exercice 7 (5 points) : circuit R, L, C en régime sinusoïdal', 'waves',
                SCHEMA(SVG_EX7, `R en série avec L et C montés en parallèle. f = 100 Hz, R = 10 Ω, L = 10 mH, C = 100 µF.`),
                QUESTIONS([
                    `Déterminer l'expression de l'impédance complexe équivalente du circuit.`,
                    `En déduire l'expression puis la valeur numérique de l'impédance Z<sub>eq</sub> correspondante.`,
                    `I<sub>eff</sub> = 0,1 A. Déterminer la valeur de U<sub>eff</sub>, valeur efficace de u.`,
                    `Déterminer le déphasage φ<sub>u/i</sub> entre la tension et l'intensité.`,
                    `À quelle condition portant sur f la tension u et l'intensité sont-elles en phase ?`
                ]),
                CORR(OL([
                    `Z<sub>L</sub> = jLω, Z<sub>C</sub> = 1/(jCω). En parallèle : Z<sub>LC</sub> = Z<sub>L</sub>Z<sub>C</sub>/(Z<sub>L</sub> + Z<sub>C</sub>) = (L/C) / (jLω + 1/(jCω)). On multiplie haut et bas par jCω : <b>Z<sub>LC</sub> = jLω / (1 − LCω²)</b>, puis <b>Z<sub>eq</sub> = R + jLω / (1 − LCω²)</b>.`,
                    `Z<sub>eq</sub> = |Z<sub>eq</sub>| = √(R² + (Lω/(1 − LCω²))²). AN : ω = 2π × 100 ≈ 628,3 rad/s, Lω ≈ 6,283 Ω, LCω² = 10⁻² × 10⁻⁴ × 628,3² ≈ 0,395, donc Lω/(1 − LCω²) ≈ 6,283 / 0,605 ≈ 10,38 Ω. <b>Z<sub>eq</sub> ≈ √(10² + 10,38²) ≈ 14,4 Ω</b>.`,
                    `<b>U<sub>eff</sub> = Z<sub>eq</sub>·I<sub>eff</sub> ≈ 14,4 × 0,1 ≈ 1,44 V</b> (il fallait aller jusqu'à la valeur numérique).`,
                    `φ<sub>u/i</sub> = arg(Z<sub>eq</sub>) = arctan(10,38 / 10) ≈ <b>46° ≈ 0,80 rad</b>. φ > 0 : u est en avance sur i (circuit inductif).`,
                    `En phase ⇔ Z<sub>eq</sub> réel ⇔ Lω/(1 − LCω²) = 0, ce qui n'arrive pour aucune fréquence finie non nulle. La fréquence remarquable est f₀ = 1/(2π√(LC)) ≈ <b>159 Hz</b> : là, le bloc LC parallèle a une impédance infinie et le courant s'annule. Sous f₀ le circuit est inductif (u en avance), au-dessus il est capacitif (u en retard).`
                ])))
        ],
        qcm: [
            { q: "Générateur (E, r), U et I fléchés dans le même sens. Relation ?", opts: ["U = E − r·I", "U = E + r·I", "U = r·I", "I = E·r"], ok: [0], expl: "Convention générateur : la chute de tension dans r se retranche.", src: 'Partiel 2025, ex. 1' },
            { q: "Bobine d'inductance L en convention récepteur. Relation ?", opts: ["u = L di/dt", "u = L·i", "i = L du/dt", "u = −L·i"], ok: [0], expl: "La bobine réagit aux variations du courant.", src: 'Partiel 2025, ex. 1' },
            { q: "Condensateur : u fléchée dans le même sens que i (convention générateur). Relation ?", opts: ["i = −C du/dt", "i = C du/dt", "u = C·i", "q = C·i"], ok: [0], expl: "Une flèche retournée ajoute un signe −.", src: 'Partiel 2025, ex. 1' },
            { q: "Admittance complexe d'une bobine :", opts: ["−j/(Lω)", "jLω", "jCω", "1/L"], ok: [0], expl: "Y = 1/(jLω) = −j/(Lω).", src: 'Partiel 2025, ex. 2' },
            { q: "R₁ = 20 Ω court-circuitée, R₃ = 60 Ω en parallèle sur R₄ + R₅ = 60 Ω. R_th ?", opts: ["30 Ω", "120 Ω", "60 Ω", "80 Ω"], ok: [0], expl: "60 // 60 = 30 Ω.", src: 'Partiel 2025, ex. 4' },
            { q: "E_th = 30 V, R_th = 30 Ω, charge R₂ = 100 Ω. Courant dans R₂ ?", opts: ["≈ 0,23 A", "1 A", "0,3 A", "0 A"], ok: [0], expl: "30 / (30 + 100).", src: 'Partiel 2025, ex. 4' },
            { q: "Générateur de Norton équivalent à E_th = 30 V, R_th = 30 Ω :", opts: ["I_N = 1 A en parallèle sur 30 Ω", "I_N = 1 A en série avec 30 Ω", "I_N = 900 A", "I_N = 0 A"], ok: [0], expl: "I_N = E_th / R_th, même résistance, placée en parallèle.", src: 'Partiel 2025, ex. 4' },
            { q: "Sinusoïde d'amplitude 3 V : valeur efficace ?", opts: ["≈ 2,12 V", "3 V", "1,5 V", "≈ 4,24 V"], ok: [0], expl: "3/√2.", src: 'Partiel 2025, ex. 5' },
            { q: "Rectangle V = 10 V, α = 0,8. Valeur efficace ?", opts: ["≈ 8,94 V", "8 V", "10 V", "6,4 V"], ok: [0], expl: "V√α ; 8 V est la valeur moyenne.", src: 'Partiel 2025, ex. 6' },
            { q: "L = 10 mH en parallèle sur C = 100 µF, à f = 100 Hz. Le bloc LC est…", opts: ["inductif (≈ +j10,4 Ω)", "capacitif (≈ −j10,4 Ω)", "résistif", "un circuit ouvert"], ok: [0], expl: "jLω/(1 − LCω²) avec LCω² ≈ 0,39 < 1 : f est sous f₀ ≈ 159 Hz.", src: 'Partiel 2025, ex. 7' }
        ].concat([
            { calc: true, q: "Partiel 2025, ex. 4 : E = 30 V, R₁ = 20 Ω, R₃ = 60 Ω, R₄ = 40 Ω, R₅ = 20 Ω, R₂ = 100 Ω entre A (masse) et B (montage du sujet en bref). Thévenin et Norton vus par R₂, courant I₂ et énergie reçue par R₂ en 5 heures.",
                steps: ["R_th : E éteinte (fil), R₁ est court-circuitée ; entre A et B : R₃ // (R₄ + R₅) = 60 // 60 = 30 Ω.", "E_th : sans R₂, aucun courant dans R₃, R₄, R₅, donc V_B = 30 V et V_A = 0 : E_th = 30 V.", "Norton : I_N = 30/30 = 1 A, R_N = 30 Ω en parallèle.", "I₂ = 30/(30 + 100) ≈ 0,231 A.", "P₂ = 100 × 0,231² ≈ 5,33 W ; 5 h = 18 000 s ; W ≈ 95,9 kJ."] },
            { calc: true, q: "Partiel 2025, ex. 6 : signal rectangulaire qui vaut V = 10 V pendant αT puis 0, avec α = 0,8 et T = 16 ms. Valeurs moyenne et efficace.",
                steps: ["U_moy = (1/T)∫u dt = (1/T)·V·αT = αV = 8 V.", "U_eff² = (1/T)∫u² dt = (1/T)·V²·αT = αV².", "U_eff = V√α = 10√0,8 ≈ 8,94 V.", "T n'intervient pas dans le résultat."] },
            { calc: true, q: "Partiel 2025, ex. 7 : R = 10 Ω en série avec L = 10 mH // C = 100 µF, f = 100 Hz, I_eff = 0,1 A. Impédance, U_eff, déphasage u/i.",
                steps: ["ω = 2π × 100 ≈ 628 rad/s ; Lω ≈ 6,28 Ω ; LCω² ≈ 0,395.", "Z_LC = jLω/(1 − LCω²) ≈ j6,28/0,605 ≈ j10,38 Ω.", "Z_eq ≈ 10 + j10,38 Ω, |Z_eq| = √(10² + 10,38²) ≈ 14,4 Ω.", "U_eff = 14,4 × 0,1 ≈ 1,44 V.", "φ = arctan(10,38/10) ≈ 46° : u en avance sur i."] },
            { calc: true, q: "Partiel 2025, ex. 3 : exprimer v₃ aux bornes de R'₃, quand R'₁ est en série avec R'₂ // R'₃ sous la tension v. Application : R'₁ = 1 kΩ, R'₂ = R'₃ = 2 kΩ, v = 12 V.",
                steps: ["R_p = R'₂R'₃/(R'₂ + R'₃).", "Diviseur de tension : v₃ = v·R_p/(R'₁ + R_p) = v·R'₂R'₃/(R'₁R'₂ + R'₁R'₃ + R'₂R'₃).", "AN : R_p = 1 kΩ, v₃ = 12 × 1/2 = 6 V."] }
        ])
    };

    const MATHS_2025 = {
        id: 'maths-partiel-2025', code: 'P25', titre: 'Partiel de maths de décembre 2025', sous: 'Le sujet de l\'an dernier en entier : complexes, suites, limites, trigonométrie, fonction rationnelle ; correction à dévoiler',
        sections: [
            S('Consignes', 'file-text',
                P(`Le détail et la qualité du français des réponses comptent. Toutes les réponses doivent être justifiées par des calculs.`),
                NOTE('Comment s\'en servir', `Fais chaque exercice au brouillon, puis ouvre la correction. Les corrections sont refaites entièrement : là où la copie que nous avons s'était trompée, c'est la bonne réponse qui est donnée.`)),
            S('Exercice 1, partie A : un polynôme complexe', 'sigma',
                P(R`On considère le polynôme $P$ de la variable complexe $z$ défini par : $$P(z) = z^3 + (14 - i\sqrt2)z^2 + (74 - 14i\sqrt2)z - 74i\sqrt2$$`),
                QUESTIONS([
                    R`Déterminer le nombre réel $y$ tel que $iy$ soit solution de l'équation $P(z) = 0$.`,
                    R`Trouver deux nombres réels $a$ et $b$ tels que, pour tout nombre complexe $z$, on ait $P(z) = (z - i\sqrt2)(z^2 + az + b)$.`,
                    R`Résoudre dans l'ensemble $\mathbb{C}$ des nombres complexes l'équation $P(z) = 0$.`
                ]),
                CORR(OL([
                    R`On remplace $z$ par $iy$ : $(iy)^2 = -y^2$, $(iy)^3 = -iy^3$. $P(iy) = -iy^3 - (14 - i\sqrt2)y^2 + (74 - 14i\sqrt2)iy - 74i\sqrt2$. Partie réelle : $-14y^2 + 14\sqrt2\,y = 14y(\sqrt2 - y)$ ; partie imaginaire : $-y^3 + \sqrt2\,y^2 + 74y - 74\sqrt2 = (\sqrt2 - y)(y^2 + 74)$. Les deux s'annulent pour $y = \sqrt2$ : <b>$y = \sqrt2$</b>, et $i\sqrt2$ est racine.`,
                    R`On développe : $(z - i\sqrt2)(z^2 + az + b) = z^3 + (a - i\sqrt2)z^2 + (b - ai\sqrt2)z - bi\sqrt2$. On identifie : $a - i\sqrt2 = 14 - i\sqrt2$ donne $a = 14$ ; $-bi\sqrt2 = -74i\sqrt2$ donne $b = 74$ ; contrôle : $b - ai\sqrt2 = 74 - 14i\sqrt2$. <b>$a = 14$, $b = 74$</b>.`,
                    R`$P(z) = 0 \iff z = i\sqrt2$ ou $z^2 + 14z + 74 = 0$. $\Delta = 14^2 - 4 \times 74 = -100 = (10i)^2$, d'où $z = \frac{-14 \pm 10i}{2} = -7 \pm 5i$. <b>$S = \{i\sqrt2 \,;\, -7 + 5i \,;\, -7 - 5i\}$</b>.`
                ]))),
            S('Exercice 1, partie B : géométrie avec les complexes', 'triangle',
                P(R`On considère les points $A$, $B$ et $D$ d'affixes respectives $z_A = -2 - 2i$, $z_B = 2$ et $z_D = -2 + 2i$.`),
                QUESTIONS([
                    R`Déterminer pour chacun d'eux la forme exponentielle de leur affixe.`,
                    R`Calculer l'affixe $z_C$ du point $C$ tel que $ABCD$ soit un parallélogramme.`
                ]),
                P(R`Soit $E$ le point d'affixe $z_E = (z_C - z_B)e^{-i\pi/2} + z_B$ et $F$ le point d'affixe $z_F = (z_C - z_D)e^{i\pi/2} + z_D$.`),
                `<ol start="3" class="list-decimal pl-5 space-y-1.5 text-slate-200 text-sm leading-relaxed">`
                + [R`Calculer les affixes des points $E$ et $F$ sous forme algébrique.`, R`Calculer $\dfrac{z_F - z_A}{z_E - z_A}$.`, R`En déduire la nature du triangle $AEF$.`].map(t => `<li>${t}</li>`).join('') + `</ol>`,
                CORR(OL([
                    R`$|z_A| = \sqrt{4 + 4} = 2\sqrt2$, $\cos\theta = -\frac{\sqrt2}{2}$, $\sin\theta = -\frac{\sqrt2}{2}$ : <b>$z_A = 2\sqrt2\,e^{-3i\pi/4}$</b>. <b>$z_B = 2e^{i0}$</b>. <b>$z_D = 2\sqrt2\,e^{3i\pi/4}$</b> (conjugué de $z_A$).`,
                    R`$ABCD$ parallélogramme $\iff \vec{AB} = \vec{DC} \iff z_B - z_A = z_C - z_D$, donc $z_C = z_B - z_A + z_D = 2 + 2 + 2i - 2 + 2i$ : <b>$z_C = 2 + 4i$</b>.`,
                    R`$e^{-i\pi/2} = -i$ : $z_E = (2 + 4i - 2)(-i) + 2 = 4i \times (-i) + 2$, <b>$z_E = 6$</b>. $e^{i\pi/2} = i$ : $z_F = (2 + 4i + 2 - 2i)\,i - 2 + 2i = (4 + 2i)i - 2 + 2i = 4i - 2 - 2 + 2i$, <b>$z_F = -4 + 6i$</b>.`,
                    R`$z_F - z_A = -2 + 8i$ et $z_E - z_A = 8 + 2i$. $\dfrac{-2 + 8i}{8 + 2i} = \dfrac{(-2 + 8i)(8 - 2i)}{8^2 + 2^2} = \dfrac{-16 + 4i + 64i + 16}{68} = \dfrac{68i}{68}$ : <b>le quotient vaut $i$</b>.`,
                    R`$\left|\frac{z_F - z_A}{z_E - z_A}\right| = |i| = 1$ donc $AF = AE$ ; $\arg(i) = \frac{\pi}{2}$ donc $(\vec{AE}, \vec{AF}) = \frac{\pi}{2}$. <b>$AEF$ est rectangle isocèle en $A$</b>.`
                ]))),
            S('Exercice 2 : abonnés d\'une salle de sport', 'trending-up',
                P(`Le service commercial d'une société possédant plusieurs salles de sport dans une grande ville a constaté que l'évolution du nombre d'abonnés était la suivante :`),
                UL([`chaque année, la société accueille 400 nouveaux abonnés ;`, `chaque année, 40 % des abonnements de l'année précédente ne sont pas renouvelés.`]),
                P(R`En 2020, cette société comptait 1 500 abonnés. On considère la suite $(a_n)$ définie par $a_{n+1} = 0{,}6a_n + 400$ et $a_0 = 1500$.`),
                QUESTIONS([
                    R`Justifier que la suite $(a_n)$ modélise le nombre d'abonnés pour l'année $2020 + n$.`,
                    R`On considère la suite $(v_n)$ définie par $v_n = a_n - 1000$. (a) Montrer que $(v_n)$ est une suite géométrique dont on précisera la raison et le premier terme. (b) Déterminer l'expression de $v_n$ en fonction de $n$. (c) En déduire que $a_n = 500 \times 0{,}6^n + 1000$.`,
                    R`En 2020, le prix d'un abonnement annuel dans une salle de cette société était de 400 €. (a) Quelle a été la recette de cette société en 2020 ? Chaque année, le prix de cet abonnement augmente de 5 %. On note $P_n$ le prix de l'abonnement annuel pour l'année $2020 + n$. (b) Indiquer la nature de la suite $(P_n)$ en justifiant. En déduire l'expression de $P_n$ en fonction de $n$. (c) Déterminer, pour l'année $2020 + n$, une expression explicite de la recette totale annuelle $R_n$ réalisée par la société pour l'ensemble de ses salles. (d) Déterminer à l'aide de la calculatrice l'année où, pour la première fois, la recette dépassera celle obtenue en 2020.`
                ]),
                CORR(OL([
                    R`Si 40 % des abonnements ne sont pas renouvelés, 60 % le sont : il reste $0{,}6a_n$ anciens abonnés, auxquels s'ajoutent 400 nouveaux. Donc $a_{n+1} = 0{,}6a_n + 400$, avec $a_0 = 1500$ (année 2020).`,
                    R`(a) $v_{n+1} = a_{n+1} - 1000 = 0{,}6a_n + 400 - 1000 = 0{,}6a_n - 600 = 0{,}6(a_n - 1000) = 0{,}6\,v_n$ : <b>géométrique de raison $q = 0{,}6$</b>, de premier terme $v_0 = 1500 - 1000 = 500$. (b) <b>$v_n = 500 \times 0{,}6^n$</b>. (c) $a_n = v_n + 1000 = 500 \times 0{,}6^n + 1000$.`,
                    R`(a) $R_0 = 1500 \times 400 = $ <b>600 000 €</b>. (b) Augmenter de 5 %, c'est multiplier par 1,05 : $P_{n+1} = 1{,}05\,P_n$, <b>suite géométrique de raison 1,05</b> et de premier terme $P_0 = 400$, donc <b>$P_n = 400 \times 1{,}05^n$</b>. (c) Recette = nombre d'abonnés × prix : $R_n = a_n P_n = 400 \times 1{,}05^n \times (500 \times 0{,}6^n + 1000)$, soit <b>$R_n = 200\,000 \times 0{,}63^n + 400\,000 \times 1{,}05^n$</b> (car $0{,}6 \times 1{,}05 = 0{,}63$). (d) À la calculatrice : $R_1 = 546\,000$, $R_3 \approx 513\,059$ (minimum), $R_8 \approx 595\,945$, $R_9 \approx 623\,658$. La recette dépasse 600 000 € pour la première fois pour $n = 9$ : <b>en 2029</b>.`
                ]),
                NOTE('L\'erreur de la copie', R`Écrire $R_n = 200\,000 \times 1{,}05^n \times 0{,}6^n + 1000$ : le $1000$ doit aussi être multiplié par le prix, ce qui donne $400\,000 \times 1{,}05^n$.`))),
            S('Exercice 3 : continuité d\'une fonction définie par morceaux', 'git-commit-horizontal',
                P(R`On considère la fonction $f$ définie sur $\mathbb{R}$ par : $$f(x) = \begin{cases} x\sin\left(\dfrac{1}{x}\right) & \text{si } x < 0 \\ 0 & \text{si } x = 0 \\ \dfrac{x + 1}{e^x - 1} & \text{si } x > 0 \end{cases}$$`),
                QUESTIONS([R`Étudier les limites de $f$ en 0 à gauche et à droite.`, R`La fonction $f$ est-elle continue en 0 ?`]),
                CORR(OL([
                    R`<b>À gauche</b> : pour $x < 0$, $-1 \le \sin(1/x) \le 1$, donc $|f(x)| \le |x|$, c'est-à-dire $x \le f(x) \le -x$. Comme $x \to 0$ et $-x \to 0$, le théorème des gendarmes donne <b>$\lim_{x \to 0^-} f(x) = 0$</b>. <b>À droite</b> : $x + 1 \to 1$ et $e^x - 1 \to 0$ en restant positif ($e^x > 1$ pour $x > 0$), donc <b>$\lim_{x \to 0^+} f(x) = +\infty$</b>.`,
                    R`La limite à gauche vaut $0 = f(0)$ : $f$ est continue à gauche en 0. Mais la limite à droite est infinie : <b>$f$ n'est pas continue en 0</b>.`
                ]))),
            S('Exercice 4 : étude d\'une fonction trigonométrique', 'waves',
                P(R`On considère la fonction $f$ définie sur $[-\pi \,;\, \pi]$ par $f(x) = 4 - 3\cos(x) + \sqrt3\sin(x)$.`),
                QUESTIONS([R`Justifier que $f$ est dérivable.`, R`Calculer $f'(x)$.`, R`Montrer que $f'(x) = \sqrt{12}\cos\left(x - \frac{\pi}{3}\right)$.`, R`Étudier le signe de $f'$ sur $[-\pi \,;\, \pi]$.`, R`En déduire les variations de $f$ sur $[-\pi \,;\, \pi]$.`]),
                CORR(OL([
                    R`$f$ est une somme de fonctions dérivables sur $\mathbb{R}$ (une constante, $\cos$ et $\sin$ multipliées par des réels), donc dérivable sur $[-\pi \,;\, \pi]$.`,
                    R`$(\cos)' = -\sin$ et $(\sin)' = \cos$ : <b>$f'(x) = 3\sin x + \sqrt3\cos x$</b>.`,
                    R`$\sqrt{12}\cos\left(x - \frac{\pi}{3}\right) = \sqrt{12}\left(\cos x\cos\frac{\pi}{3} + \sin x\sin\frac{\pi}{3}\right) = \frac{\sqrt{12}}{2}\cos x + \frac{\sqrt{12}\sqrt3}{2}\sin x = \sqrt3\cos x + 3\sin x = f'(x)$, car $\frac{\sqrt{12}}{2} = \frac{2\sqrt3}{2} = \sqrt3$ et $\frac{\sqrt{36}}{2} = 3$.`,
                    R`Pour $x \in [-\pi \,;\, \pi]$, $x - \frac{\pi}{3} \in \left[-\frac{4\pi}{3} \,;\, \frac{2\pi}{3}\right]$. Sur cet intervalle, $\cos \ge 0$ exactement sur $\left[-\frac{\pi}{2} \,;\, \frac{\pi}{2}\right]$, c'est-à-dire pour $x \in \left[-\frac{\pi}{6} \,;\, \frac{5\pi}{6}\right]$. Donc <b>$f' < 0$ sur $\left[-\pi \,;\, -\frac{\pi}{6}\right[$, $f' > 0$ sur $\left]-\frac{\pi}{6} \,;\, \frac{5\pi}{6}\right[$, $f' < 0$ sur $\left]\frac{5\pi}{6} \,;\, \pi\right]$</b>.`,
                    R`$f(-\pi) = 4 + 3 + 0 = 7$ ; $f\left(-\frac{\pi}{6}\right) = 4 - \frac{3\sqrt3}{2} - \frac{\sqrt3}{2} = 4 - 2\sqrt3 \approx 0{,}54$ ; $f\left(\frac{5\pi}{6}\right) = 4 + \frac{3\sqrt3}{2} + \frac{\sqrt3}{2} = 4 + 2\sqrt3 \approx 7{,}46$ ; $f(\pi) = 7$. <b>$f$ décroît de 7 à $4 - 2\sqrt3$ sur $\left[-\pi \,;\, -\frac{\pi}{6}\right]$, croît jusqu'à $4 + 2\sqrt3$ sur $\left[-\frac{\pi}{6} \,;\, \frac{5\pi}{6}\right]$, puis décroît jusqu'à 7 sur $\left[\frac{5\pi}{6} \,;\, \pi\right]$</b>.`
                ]))),
            S('Exercice 5 : fonction rationnelle et asymptotes', 'spline',
                P(R`Soit $P$ défini par $P(x) = \dfrac{-4x^2 + 20x - 24}{x + 3}$.`),
                QUESTIONS([
                    R`Déterminer l'ensemble de définition de $P$, noté $\mathcal{D}_P$.`,
                    R`Déterminer les limites aux bornes de l'ensemble de définition $\mathcal{D}_P$.`,
                    R`En déduire les éventuelles asymptotes parallèles aux axes.`,
                    R`Calculer la dérivée de $P$ sur $\mathcal{D}_P$.`,
                    R`En déduire les variations de $P$ sur $\mathcal{D}_P$.`,
                    R`Démontrer que la droite $\Delta$ d'équation $y = -4x + 32$ est asymptote à $\mathcal{C}_f$ en $+\infty$.`,
                    R`Étudier la position de $\mathcal{C}_f$ par rapport à $\Delta$ en $+\infty$.`
                ]),
                CORR(OL([
                    R`Il faut $x + 3 \neq 0$ : <b>$\mathcal{D}_P = \mathbb{R} \setminus \{-3\} = \,]-\infty \,;\, -3[\, \cup \,]-3 \,;\, +\infty[$</b>.`,
                    R`En $\pm\infty$, on garde les termes de plus haut degré : $P(x) \sim \frac{-4x^2}{x} = -4x$, donc <b>$\lim_{-\infty} P = +\infty$ et $\lim_{+\infty} P = -\infty$</b>. En $-3$ : le numérateur tend vers $-4 \times 9 - 60 - 24 = -120$ ; le dénominateur tend vers $0^-$ à gauche et $0^+$ à droite. Donc <b>$\lim_{x \to -3^-} P(x) = +\infty$ et $\lim_{x \to -3^+} P(x) = -\infty$</b>.`,
                    R`Les limites infinies en $-3$ donnent l'<b>asymptote verticale $x = -3$</b>. Les limites en $\pm\infty$ sont infinies : <b>pas d'asymptote horizontale</b>.`,
                    R`$P = \frac{u}{v}$ avec $u = -4x^2 + 20x - 24$, $u' = -8x + 20$, $v = x + 3$, $v' = 1$. $P'(x) = \frac{(-8x + 20)(x + 3) - (-4x^2 + 20x - 24)}{(x + 3)^2} = \frac{-8x^2 - 4x + 60 + 4x^2 - 20x + 24}{(x + 3)^2}$, soit <b>$P'(x) = \frac{-4x^2 - 24x + 84}{(x + 3)^2} = \frac{-4(x^2 + 6x - 21)}{(x + 3)^2}$</b>.`,
                    R`Le signe de $P'$ est celui de $-4(x^2 + 6x - 21)$. $\Delta = 36 + 84 = 120$, racines $x_{1,2} = \frac{-6 \pm 2\sqrt{30}}{2} = -3 \pm \sqrt{30}$ ($\approx -8{,}48$ et $\approx 2{,}48$). $P' < 0$ à l'extérieur des racines, $P' > 0$ entre elles. <b>$P$ décroît sur $]-\infty \,;\, -3 - \sqrt{30}]$, croît sur $[-3 - \sqrt{30} \,;\, -3[$ et sur $]-3 \,;\, -3 + \sqrt{30}]$, décroît sur $[-3 + \sqrt{30} \,;\, +\infty[$</b>. Minimum local $P(-3 - \sqrt{30}) = 44 + 8\sqrt{30} \approx 87{,}8$ ; maximum local $P(-3 + \sqrt{30}) = 44 - 8\sqrt{30} \approx 0{,}18$.`,
                    R`Division euclidienne : $-4x^2 + 20x - 24 = (x + 3)(-4x + 32) - 120$, donc $P(x) = -4x + 32 - \frac{120}{x + 3}$. Ainsi $P(x) - (-4x + 32) = -\frac{120}{x + 3} \xrightarrow[x \to +\infty]{} 0$ : <b>$\Delta$ est asymptote oblique en $+\infty$</b>.`,
                    R`Pour $x > -3$, $x + 3 > 0$ donc $-\frac{120}{x + 3} < 0$ : <b>$\mathcal{C}_f$ est en dessous de $\Delta$</b> en $+\infty$.`
                ])))
        ],
        qcm: [
            q(R`$P(z) = (z - i\sqrt2)(z^2 + 14z + 74)$. Racines de $z^2 + 14z + 74$ ?`, [R`$-7 \pm 5i$`, R`$7 \pm 5i$`, R`$-7 \pm 10i$`, R`$-14 \pm 10i$`], 0, R`$\Delta = -100$, $z = \frac{-14 \pm 10i}{2}$.`),
            q(R`Forme exponentielle de $-2 - 2i$ :`, [R`$2\sqrt2\,e^{-3i\pi/4}$`, R`$2\sqrt2\,e^{3i\pi/4}$`, R`$2e^{-i\pi/4}$`, R`$8\,e^{-3i\pi/4}$`], 0, R`Module $\sqrt8$, point dans le 3e quadrant.`),
            q(R`$ABCD$ est un parallélogramme. $z_C = $…`, [R`$z_B - z_A + z_D$`, R`$z_A + z_B + z_D$`, R`$z_A - z_B + z_D$`, R`$\frac{z_A + z_B}{2}$`], 0, R`$\vec{AB} = \vec{DC}$.`),
            q(R`$\frac{z_F - z_A}{z_E - z_A} = i$. Le triangle $AEF$ est…`, [`rectangle isocèle en A`, `équilatéral`, `rectangle en E`, `isocèle en E`], 0, R`Module 1 : $AE = AF$ ; argument $\frac{\pi}{2}$ : angle droit en $A$.`),
            q(R`$a_{n+1} = 0{,}6a_n + 400$. La suite $a_n - 1000$ est…`, [R`géométrique de raison $0{,}6$`, R`arithmétique de raison $400$`, R`géométrique de raison $400$`, `constante`], 0, R`$1000$ est le point fixe : $\ell = 0{,}6\ell + 400$.`),
            q(R`Un prix augmente de 5 % par an. La suite des prix est…`, [R`géométrique de raison $1{,}05$`, R`géométrique de raison $0{,}05$`, R`arithmétique de raison $5$`, R`arithmétique de raison $1{,}05$`], 0, ""),
            q(R`$\lim_{x \to 0^-} x\sin(1/x) = $…`, [R`$0$`, R`$1$`, `n'existe pas`, R`$+\infty$`], 0, R`Gendarmes : $|x\sin(1/x)| \le |x|$.`),
            q(R`$\lim_{x \to 0^+} \frac{x+1}{e^x - 1} = $…`, [R`$+\infty$`, R`$1$`, R`$0$`, R`$-\infty$`], 0, R`$1$ divisé par $0^+$.`),
            q(R`$3\sin x + \sqrt3\cos x = $…`, [R`$\sqrt{12}\cos(x - \frac{\pi}{3})$`, R`$\sqrt{12}\cos(x + \frac{\pi}{3})$`, R`$\sqrt{12}\sin(x - \frac{\pi}{3})$`, R`$3\cos(x - \frac{\pi}{6})$`], 0, R`Développer $\cos(x - \frac{\pi}{3})$.`),
            q(R`Asymptote oblique de $\frac{-4x^2 + 20x - 24}{x + 3}$ en $+\infty$ :`, [R`$y = -4x + 32$`, R`$y = -4x + 20$`, R`$y = -4x - 8$`, R`$y = 4x + 32$`], 0, R`Division euclidienne : reste $-120$.`)
        ].concat([
            { calc: true, q: R`Partiel 2025, ex. 1A : $P(z) = z^3 + (14 - i\sqrt2)z^2 + (74 - 14i\sqrt2)z - 74i\sqrt2$. Trouver la racine imaginaire pure, factoriser et résoudre $P(z) = 0$ dans $\mathbb{C}$.`,
                steps: [R`On cherche $z = iy$ ; on vérifie que $y = \sqrt2$ convient : $P(i\sqrt2) = 0$.`, R`$(z - i\sqrt2)(z^2 + az + b) = z^3 + (a - i\sqrt2)z^2 + (b - ai\sqrt2)z - bi\sqrt2$.`, R`Identification : $a = 14$, $b = 74$.`, R`$z^2 + 14z + 74$ : $\Delta = -100$, $z = -7 \pm 5i$.`, R`$S = \{i\sqrt2 ; -7 + 5i ; -7 - 5i\}$.`] },
            { calc: true, q: R`Partiel 2025, ex. 1B : $z_A = -2 - 2i$, $z_B = 2$, $z_D = -2 + 2i$. Calculer $z_C$ ($ABCD$ parallélogramme), $z_E = (z_C - z_B)e^{-i\pi/2} + z_B$, $z_F = (z_C - z_D)e^{i\pi/2} + z_D$, puis la nature de $AEF$.`,
                steps: [R`$z_C = z_B - z_A + z_D = 2 + 4i$.`, R`$e^{-i\pi/2} = -i$ : $z_E = 4i \times (-i) + 2 = 6$.`, R`$e^{i\pi/2} = i$ : $z_F = (4 + 2i)i - 2 + 2i = -4 + 6i$.`, R`$\frac{z_F - z_A}{z_E - z_A} = \frac{-2 + 8i}{8 + 2i} = i$.`, R`Module 1 et argument $\frac{\pi}{2}$ : $AEF$ rectangle isocèle en $A$.`] },
            { calc: true, q: R`Partiel 2025, ex. 2 : $a_{n+1} = 0{,}6a_n + 400$, $a_0 = 1500$, prix $P_n = 400 \times 1{,}05^n$. Exprimer $a_n$ puis la recette $R_n$, et trouver l'année où la recette dépasse pour la première fois celle de 2020.`,
                steps: [R`$v_n = a_n - 1000$ : $v_{n+1} = 0{,}6v_n$, $v_0 = 500$, donc $a_n = 500 \times 0{,}6^n + 1000$.`, R`$R_0 = 1500 \times 400 = 600\,000$ €.`, R`$R_n = a_n P_n = 200\,000 \times 0{,}63^n + 400\,000 \times 1{,}05^n$.`, R`Calculatrice : $R_8 \approx 595\,945$, $R_9 \approx 623\,658$.`, R`Première fois au-dessus : $n = 9$, soit 2029.`] },
            { calc: true, q: R`Partiel 2025, ex. 4 : $f(x) = 4 - 3\cos x + \sqrt3\sin x$ sur $[-\pi ; \pi]$. Calculer $f'$, l'écrire $\sqrt{12}\cos(x - \frac{\pi}{3})$ et donner les variations de $f$.`,
                steps: [R`$f'(x) = 3\sin x + \sqrt3\cos x$.`, R`$\sqrt{12}\cos(x - \frac{\pi}{3}) = \sqrt3\cos x + 3\sin x$.`, R`$f' \ge 0 \iff x - \frac{\pi}{3} \in [-\frac{\pi}{2} ; \frac{\pi}{2}] \iff x \in [-\frac{\pi}{6} ; \frac{5\pi}{6}]$.`, R`$f(-\pi) = 7$, $f(-\frac{\pi}{6}) = 4 - 2\sqrt3$, $f(\frac{5\pi}{6}) = 4 + 2\sqrt3$, $f(\pi) = 7$.`, `Décroissante, puis croissante, puis décroissante.`] },
            { calc: true, q: R`Partiel 2025, ex. 5 : $P(x) = \frac{-4x^2 + 20x - 24}{x + 3}$. Dérivée, variations et asymptote oblique en $+\infty$.`,
                steps: [R`$P'(x) = \frac{-4(x^2 + 6x - 21)}{(x + 3)^2}$, qui s'annule en $x = -3 \pm \sqrt{30}$.`, R`$P' < 0$ hors des racines, $> 0$ entre elles (sauf en $-3$, valeur interdite).`, R`$P(x) = -4x + 32 - \frac{120}{x + 3}$.`, R`$\frac{-120}{x + 3} \to 0$ : $y = -4x + 32$ est asymptote en $+\infty$.`, `Ce terme est négatif pour x > −3 : la courbe est sous l'asymptote.`] }
        ])
    };
    MATHS.push(MATHS_2025);
    PHYS.push(PHYS_2025);

    const IMG = (src, alt, legende) => `<figure class="bg-slate-950/60 rounded-xl border border-slate-800 p-2"><img src="${src}" alt="${alt}" loading="lazy" class="w-full rounded-lg">`
        + (legende ? `<figcaption class="text-xs text-slate-400 text-center mt-1">${legende}</figcaption>` : '') + `</figure>`;

    const CM_2025 = {
        id: 'cm-partiel-2025', code: 'P25', titre: 'Partiel de CM de décembre 2025 (partie écrite)', sous: 'Cotation fonctionnelle et schéma cinématique d\'un étau de plombier ; correction à dévoiler',
        sections: [
            S('Consignes', 'file-text',
                P(`Calculatrice autorisée, documents non autorisés. On répond uniquement sur le document réponse, à l'encre ; les schémas et tracés se font en couleur, avec des traits bien visibles.`),
                NOTE('À savoir', `L'autre moitié du partiel était un <b>QCM sur Moodle</b>, que nous n'avons pas. Pour t'y préparer, fais les QCM des chapitres de CM de ce pop-up (liaisons, torseurs, vecteurs, cotation, cinématique, statique).`)),
            S('Exercice 1 (5 points) : cotation fonctionnelle', 'ruler',
                P(`Un assemblage de quatre pièces : un support 1, une pièce 2, une cale 3 et une vis à tête cylindrique 4, qui traverse 1 et se visse dans 2. Trois cotes conditions sont imposées : <b>A</b> (entre 2 et 1, côté cale), <b>B</b> (entre la tête de la vis 4 et la face extérieure de 1) et <b>C</b> (entre l'extrémité de la vis et la pièce 2).`),
                QUESTIONS([
                    `Justifier les cotes conditions B et C.`,
                    `Tracer la chaîne de cotes installant la cote condition A.`,
                    `Calculer la cote fonctionnelle sur la pièce 2 issue de la cote condition A = 2 <sup>+0,4</sup><sub>−0,3</sub>. Pour cela, calculer A<sub>2 mini</sub>, A<sub>2 maxi</sub> et déterminer la cote tolérancée A₂.`,
                    `Sur un second assemblage (pièces 1 à 5, conditions A, B, C et D), tracer les chaînes de cotes, avec une couleur différente pour chaque chaîne.`
                ]),
                IMG('partiels/cm-2025-cotation.jpg', 'Pièces 1, 2 et 3 dessinées séparément avec leurs cotes', `Données de la question 3 : cale 3 : 5 <sup>+0,3</sup><sub>0</sub> ; pièce 1 : 14 <sup>+0,2</sup><sub>−0,1</sub> et 22 <sup>+0,1</sup><sub>−0,2</sub> ; pièce 2 : A₂ à trouver. Vis 4 : 20 ± 0,1 (longueur sous tête) et 7 ± 0,1 (partie lisse).`),
                CORR(
                    OL([
                        `<b>B</b> garantit que la tête de la vis 4 reste en retrait de la face de 1 : elle ne dépasse pas, donc rien ne vient la heurter et l'encombrement est respecté. <b>C</b> est un jeu en fond de taraudage : l'extrémité de la vis ne doit pas toucher le fond, sinon elle viendrait en butée avant de serrer et l'assemblage ne serait pas maintenu.`,
                        `Une chaîne part d'une limite de la condition, passe par <b>une seule cote par pièce</b> en sautant d'une pièce à l'autre par les surfaces de contact, et revient à l'autre limite. Pour A : une cote sur la cale 3 (a₃ = 5), une cote sur la pièce 1 (a₁ = 14) et une cote sur la pièce 2 (A₂). Graphe : 3 → 1 → 2. Le vecteur A s'écrit <b>A = a₃ + a₁ − A₂</b>.`,
                        `A<sub>max</sub> = a₃<sub>max</sub> + a₁<sub>max</sub> − A₂<sub>min</sub> : 2,4 = 5,3 + 14,2 − A₂<sub>min</sub>, donc <b>A₂<sub>min</sub> = 17,1</b>.<br>A<sub>min</sub> = a₃<sub>min</sub> + a₁<sub>min</sub> − A₂<sub>max</sub> : 1,7 = 5 + 13,9 − A₂<sub>max</sub>, donc <b>A₂<sub>max</sub> = 17,2</b>.<br><b>A₂ = 17 <sup>+0,2</sup><sub>+0,1</sub></b>. Contrôle par les IT : IT(A) = 0,7 = IT(a₃) + IT(a₁) + IT(A₂) = 0,3 + 0,3 + 0,1.`,
                        `Même méthode pour chaque condition : on part d'une surface terminale, on suit les surfaces de contact d'une pièce à l'autre (une seule cote par pièce) jusqu'à l'autre surface terminale, et on fait le graphe des pièces traversées. La chaîne doit être la plus courte possible. Ce tracé dépend du dessin du sujet : nous n'avons pas sa correction officielle, compare tes chaînes avec celles vues en cours.`
                    ]),
                    NOTE('Le piège', `Vérifier toujours IT(condition) = somme des IT des cotes de la chaîne. Si une cote calculée a un IT négatif, la chaîne est fausse ou la condition irréalisable.`))),
            S('Exercice 2 (5 points) : schéma cinématique d\'un étau de plombier', 'wrench',
                P(`Le système étudié est un étau de plombier. Fonction globale : <b>immobiliser des tubes</b> (entrée : tube non immobilisé, sortie : tube immobilisé ; réglage par l'opérateur).`),
                T(['Rep', 'Nb', 'Désignation'], [['1', '1', 'Socle'], ['2', '1', 'Traverse'], ['3', '1', 'Mors mobile'], ['4', '1', 'Vis de manœuvre'], ['5', '2', 'Tirants'], ['6', '1', 'Levier'], ['7', '2', 'Embouts'], ['8', '1', 'Goupille'], ['9', '2', 'Écrous'], ['10', '2', 'Rondelles']]),
                P(`<b>Fonctionnement</b> : le tube à serrer est placé entre le socle (1) et le mors mobile (3). La rotation de la vis (4), par l'intermédiaire du levier (6), permet la translation du mors mobile (3), guidé par les tirants (5), jusqu'à la fixation du tube. Points de liaison : A (levier / vis), B (vis / traverse), C (vis / mors), D et D' (mors / tirants), E (tube / socle). Axe y vertical, x horizontal.`),
                QUESTIONS([
                    `Identifier les ensembles de pièces cinématiquement liées en les coloriant sur le dessin d'ensemble : {1} en bleu, {3} en vert, {4} en rouge, {6} en rose ou violet, {tube} en gris.`,
                    `Compléter le graphe des liaisons (donné : liaison 1 / tube, pivot glissant d'axe (E, z)).`,
                    `Compléter le schéma cinématique spatial.`,
                    `Sans le démontrer, donner la liaison équivalente entre 1 et 3.`
                ]),
                CORR(
                    OL([
                        `<b>{1} = {1, 2, 5, 9, 10}</b> (socle, traverse, tirants, écrous, rondelles : tout est serré ensemble) ; <b>{3} = {3, 8}</b> (mors et goupille) ; <b>{4} = {4}</b> ; <b>{6} = {6, 7}</b> (levier et embouts) ; {tube}.`,
                        `Liaisons : <b>4 / 6 en A : pivot glissant d'axe (A, x)</b> (le levier coulisse dans la tête de vis) ; <b>4 / 1 en B : hélicoïdale d'axe (B, y)</b> (vis dans la traverse taraudée) ; <b>4 / 3 en C : pivot d'axe (C, y)</b> (la vis tourne dans le mors, la goupille l'empêche de sortir) ; <b>3 / 1 en D et D' : deux pivots glissants d'axes (D, y) et (D', y)</b> (le mors coulisse sur les deux tirants).`,
                        `On dessine chaque liaison avec son symbole normalisé à sa place (A, B, C, D, D', E), orientée selon son axe, puis on relie les symboles d'une même classe par des traits de sa couleur.`,
                        `Deux pivots glissants d'axes parallèles (D, y) et (D', y) bloquent toutes les rotations : il ne reste que la translation selon y. <b>Liaison équivalente 1 / 3 : glissière d'axe y</b>.`
                    ]),
                    IMG('partiels/cm-2025-etau.jpg', 'Dessin d\'ensemble de l\'étau colorié par classes d\'équivalence', `Classes d'équivalence coloriées : {1} bleu, {3} vert, {4} rouge, {6} violet.`)))
        ],
        qcm: [
            { q: "Une chaîne de cotes doit comporter…", opts: ["une seule cote par pièce traversée", "deux cotes par pièce", "toutes les cotes de chaque pièce", "uniquement des cotes sur la pièce la plus grande"], ok: [0], expl: "Une cote par pièce, en passant par les surfaces de contact.", src: 'Partiel CM 2025, ex. 1' },
            { q: "A = a₃ + a₁ − A₂. A_max s'obtient avec…", opts: ["a₃ max + a₁ max − A₂ min", "a₃ max + a₁ max − A₂ max", "a₃ min + a₁ min − A₂ min", "a₃ min + a₁ max − A₂ max"], ok: [0], expl: "Les cotes positives au maximum, les négatives au minimum.", src: 'Partiel CM 2025, ex. 1' },
            { q: "A = 2 (+0,4 / −0,3), a₃ = 5 (+0,3 / 0), a₁ = 14 (+0,2 / −0,1). A₂ ?", opts: ["17 (+0,2 / +0,1)", "17 (+0,1 / −0,2)", "17 ± 0,1", "16,9 (+0,3 / 0)"], ok: [0], expl: "A₂ min = 19,5 − 2,4 = 17,1 ; A₂ max = 18,9 − 1,7 = 17,2.", src: 'Partiel CM 2025, ex. 1' },
            { q: "IT d'une cote condition = …", opts: ["somme des IT des cotes de la chaîne", "IT de la plus grande cote", "différence des IT", "produit des IT"], ok: [0], expl: "C'est la vérification à faire à chaque fois.", src: 'Partiel CM 2025, ex. 1' },
            { q: "Le mors mobile coulisse sur deux tirants parallèles (deux pivots glissants d'axe y). Liaison équivalente ?", opts: ["glissière d'axe y", "pivot glissant d'axe y", "pivot d'axe y", "encastrement"], ok: [0], expl: "Les deux axes parallèles bloquent la rotation.", src: 'Partiel CM 2025, ex. 2' },
            { q: "Vis de manœuvre tournant dans une traverse taraudée :", opts: ["liaison hélicoïdale", "liaison pivot", "liaison glissière", "liaison rotule"], ok: [0], expl: "Rotation et translation liées par le pas.", src: 'Partiel CM 2025, ex. 2' },
            { q: "Le levier coulisse dans la tête de la vis et peut tourner autour de son propre axe x. La liaison levier / vis est…", opts: ["pivot glissant d'axe x", "encastrement", "glissière d'axe y", "hélicoïdale d'axe x"], ok: [0], expl: "Translation et rotation autour de son propre axe x possibles.", src: 'Partiel CM 2025, ex. 2' },
            { q: "Dans une classe d'équivalence, on met…", opts: ["les pièces sans mouvement relatif entre elles", "les pièces de même matière", "les pièces de même couleur sur le plan", "les pièces normalisées"], ok: [0], expl: "Ex. : socle, traverse, tirants, écrous et rondelles forment {1}.", src: 'Partiel CM 2025, ex. 2' }
        ]
    };

    const OI_2025 = {
        id: 'oi-partiel-2025', code: 'P25', titre: 'Partiel d\'OI de décembre 2025', sous: 'Matériaux, Gantt et PERT, capacité de production, étude de cas d\'usinage ; correction à dévoiler',
        sections: [
            S('Consignes', 'file-text',
                P(`Calculatrice autorisée, durée conseillée 1 h 30. Aucun document autorisé ; on répond directement sur la feuille.`)),
            S('Questions de cours', 'book-open',
                QUESTIONS([
                    `Sous l'effet d'une sollicitation mécanique, un matériau passe généralement par 3 phases. Citez ces 3 phases.`,
                    `Un matériau composite est constitué d'au moins deux éléments principaux. Citez ces deux éléments.`
                ]),
                CORR(OL([
                    `<b>Déformation élastique</b> (réversible), <b>déformation plastique</b> (permanente), <b>rupture</b>.`,
                    `Une <b>matrice</b> (qui lie et protège) et un <b>renfort</b> (fibres qui apportent la résistance).`
                ]))),
            S('Exercice 1 : rénovation d\'un local professionnel', 'gantt-chart',
                P(`Une entreprise souhaite rénover un local pour y installer ses bureaux. Voici les tâches prévues :`),
                T(['Tâche', 'Description', 'Durée (jours)', 'Précédence'], [
                    ['A', 'Diagnostic électrique', '2', '–'], ['B', 'Conception des plans', '1', '–'], ['C', 'Démolition intérieure', '4', 'A, B'],
                    ['D', 'Mise à niveau électricité', '5', 'C'], ['E', 'Pose de cloisons', '3', 'C'], ['F', 'Peinture', '4', 'D, E'],
                    ['G', 'Installation des sols', '3', 'D'], ['H', 'Installation du mobilier', '2', 'F, G'], ['I', 'Tests techniques et validation', '2', 'H'],
                    ['J', 'Nettoyage final', '1', 'H'], ['K', 'Livraison du local', '1', 'I, J']
                ]),
                QUESTIONS([`Créer un diagramme de Gantt représentant ce projet en utilisant un jalonnement au plus tôt.`, `Réaliser le réseau PERT associé à ce projet.`]),
                CORR(
                    T(['Tâche', 'Début au plus tôt', 'Fin au plus tôt', 'Début au plus tard', 'Marge'], [
                        ['A', '0', '2', '0', '<b>0</b>'], ['B', '0', '1', '1', '1'], ['C', '2', '6', '2', '<b>0</b>'], ['D', '6', '11', '6', '<b>0</b>'],
                        ['E', '6', '9', '8', '2'], ['F', '11', '15', '11', '<b>0</b>'], ['G', '11', '14', '12', '1'], ['H', '15', '17', '15', '<b>0</b>'],
                        ['I', '17', '19', '17', '<b>0</b>'], ['J', '17', '18', '18', '1'], ['K', '19', '20', '19', '<b>0</b>']
                    ]),
                    UL([
                        `<b>Gantt au plus tôt</b> : chaque barre commence dès que toutes ses antécédentes sont finies (colonnes « début / fin au plus tôt »). Durée du projet : <b>20 jours</b>.`,
                        `<b>PERT</b> : une tâche = une flèche (avec sa durée), les étapes = des cercles avec date au plus tôt / date au plus tard. Il faut des <b>tâches fictives</b> (flèches pointillées, durée 0) quand deux tâches ont des antécédents en partie communs : ici pour B → C (C attend A et B), pour E → F et G (F attend D et E, G attend seulement D) et pour J → K.`,
                        `<b>Chemin critique</b> (marge nulle) : <b>A – C – D – F – H – I – K</b> = 2 + 4 + 5 + 4 + 2 + 2 + 1 = 20 jours.`
                    ]))),
            S('Exercice 2 : gestion de la capacité de production', 'factory',
                P(`L'entreprise MécaPro fabrique une pièce mécanique qu'on appellera <i>Pièce A</i>. Elle dispose d'un atelier avec 3 postes de travail : tournage (T), fraisage (F), perçage (P).`),
                T(['Poste', 'Temps nécessaire par pièce (min)', 'Temps disponible par semaine (h)'], [['Tournage (T)', '15', '40'], ['Fraisage (F)', '10', '30'], ['Perçage (P)', '5', '20']]),
                P(`L'entreprise reçoit une commande de 300 pièces A à livrer en 1 semaine.`),
                QUESTIONS([
                    `Calculer la charge de travail totale (en heures) pour chaque poste ainsi que son taux de charge.`,
                    `Proposer une solution si la production totale ne peut pas être réalisée dans la semaine.`,
                    `Quelle est la capacité réalisable par le poste goulot (poste le plus chargé) ?`
                ]),
                CORR(
                    OL([
                        `Charge = temps par pièce × nombre de pièces ; taux de charge = <b>charge / capacité × 100</b> (et non l'inverse).<br>T : 15 × 300 = 4 500 min = <b>75 h</b>, taux 75/40 = <b>187,5 %</b>. F : 10 × 300 = 3 000 min = <b>50 h</b>, taux 50/30 ≈ <b>166,7 %</b>. P : 5 × 300 = 1 500 min = <b>25 h</b>, taux 25/20 = <b>125 %</b>. Les trois postes sont surchargés (taux > 100 %).`,
                        `Augmenter la capacité : heures supplémentaires, travail en équipes (2 × 8 h), machine ou opérateur supplémentaire, sous-traitance d'une partie. Ou jouer sur la demande : négocier un délai, livrer en plusieurs fois. Ou réduire les temps unitaires (optimisation des réglages, SMED).`,
                        `Le goulot est le <b>tournage</b> (187,5 %). Capacité = temps disponible / temps par pièce = 40 × 60 / 15 = <b>160 pièces par semaine</b>. C'est le goulot qui fixe la production de tout l'atelier.`
                    ]))),
            S('Étude de cas : matériaux et procédés', 'cog',
                P(`L'étude porte sur la réalisation d'une pièce, l'axe de manœuvre, issue d'un ensemble « vanne quart de tour ». Une série de 6 000 pièces est faite sur un tour à commande numérique STAR SB20. Brut : barre Ø10 en CW460K, longueur de la pièce L<sub>p</sub> = 27,5 mm, filetage M8.`),
                T(['Séquence', 'Opération', 'Outil (T)', 'Outillage', 'Vc (m/min)', 'f ou fz'], [
                    ['a', 'Mise en butée', '100', 'Outil de coupe', '', ''], ['b', 'Charioter-dresser profil 1', '200', 'Outil à charioter-dresser', '65', 'f = 0,03 mm/tr'],
                    ['c', 'Filetage M8 profil 2', '400', 'Outil à fileter', '40', ''], ['d', 'Fraisage des méplats avant profil 3', '3100', 'Fraise Ø6, Z = 3', '?', 'fz = 0,03 mm/dent'],
                    ['e', 'Charioter profil 4', '200', 'Outil à charioter-dresser', '65', 'f = 0,05 mm/tr'], ['f', 'Gorge Ø5 larg. 1,5 et fonçage arrière', '300', 'Outil de gorge ép. 1,5', '50', 'f = 0,03 mm/tr'],
                    ['g', 'Fraisage du méplat arrière profil 7', '3100', 'Fraise Ø6, Z = 3', '', 'fz = 0,03 mm/dent'], ['h', 'Tronçonnage profil 8', '100', 'Outil de coupe', '50', 'f = 0,07 mm/tr']
                ]),
                T(['Cuivre et alliages (base 100 : CW612N, Vc = 130 m/min)', 'Indice 0 (ARS)', 'Indice 1 (carbure)'], [
                    ['CW612N (Cu Zn 39 Pb 2)', '100 %', '160 %'], ['CW460K (Cu Sn 8 Pb 1), bronze', '35 %', '60 %'], ['CC480K (Cu Sn 10), bronze', '45 %', '80 %']
                ]),
                P(`Formulaire : Vc corrigée = Vc base × correction / 100 ; N = 1000·Vc / (π·D) ; Vf = N × fz × Z ; L<sub>r</sub> = L<sub>p</sub> + épaisseur de l'outil de coupe ; nb pièces par barre = (longueur barre − chute) / L<sub>r</sub> ; nb barres = nb pièces / nb pièces par barre.`),
                QUESTIONS([
                    `La pièce est en CW460K (Cu Sn 8 Pb 1). Donner les matières qui composent cet alliage. De quelle famille de matériaux fait-il partie ?`,
                    `Avec le tableau et des outils carbure : donner la vitesse de coupe base 100 des cuivres et alliages, l'indice de correction de l'outil, le pourcentage de correction et la vitesse de coupe adaptée à l'axe de manœuvre.`,
                    `Calculer la fréquence de rotation et la vitesse d'avance pour la réalisation des méplats (détailler les calculs).`,
                    `Prévoir la sortie matière pour la série : machine réglée, barres de 3 m, chute de 200 mm, outil de coupe épais de 1,80 mm, 6 000 pièces. Calculer le nombre de barres (arrondir à l'entier supérieur) et remplir le bon de commande (date, opérateur, nombre de pièces, matière, nombre de barres, machine).`,
                    `Le CW460K coûte 15 €/kg et 1 m de barre Ø10 pèse 600 g. Quel sera le coût matière des 6 000 pièces ?`,
                    `Écrire le nom de quatre outils (photos : outil à charioter-dresser, fraise 2 tailles, lame de tronçonnage, outil à fileter à plaquette) et le numéro de leur emplacement sur la machine (contrat de phase).`,
                    `Sur l'outil de filetage T400, placer : partie active, corps de l'outil, bec de l'outil, face de coupe. Préciser le pas du filetage M8.`
                ]),
                CORR(
                    OL([
                        `Cuivre (base), <b>étain</b> (8 %) et <b>plomb</b> (1 %) : c'est un <b>bronze</b> (alliage cuivre-étain), famille des alliages de cuivre (métaux non ferreux). Pas de zinc : ce n'est pas un laiton.`,
                        `Vc base = <b>130 m/min</b> ; outils carbure : <b>indice 1</b> ; CW460K : <b>60 %</b> ; Vc = 130 × 60 / 100 = <b>78 m/min</b> (et pas 0,78).`,
                        `N = 1000 × 78 / (π × 6) ≈ <b>4 138 tr/min</b> (diamètre de la <b>fraise</b>, 6 mm). Vf = N × fz × Z = 4 138 × 0,03 × 3 ≈ <b>372 mm/min</b>.`,
                        `L<sub>r</sub> = 27,5 + 1,8 = 29,3 mm. Pièces par barre = (3 000 − 200) / 29,3 ≈ 95,6, soit <b>95 pièces entières</b>. Barres = 6 000 / 95 ≈ 63,2, donc <b>64 barres</b> (avec 63 barres on n'aurait que 5 985 pièces). Bon de commande : 17/12/2025, 6 000 pièces, CW460K, 64 barres, STAR SB20.`,
                        `Une barre de 3 m pèse 3 × 0,6 = 1,8 kg. 64 × 1,8 = 115,2 kg ; 115,2 × 15 = <b>1 728 €</b>.`,
                        `Outil à charioter-dresser : <b>T200</b> ; fraise Ø6 (2 tailles, Z = 3) : <b>T3100</b> ; outil de coupe (tronçonnage) : <b>T100</b> ; outil à fileter : <b>T400</b>. Le numéro d'outil est celui de la colonne T du contrat de phase.`,
                        `<b>Corps</b> : le barreau carré qu'on fixe sur la machine. <b>Partie active</b> : la plaquette qui enlève la matière. <b>Bec</b> : la pointe de la plaquette. <b>Face de coupe</b> : la face de la plaquette sur laquelle glisse le copeau. Pas du M8 (pas gros ISO) : <b>1,25 mm</b>.`
                    ]),
                    NOTE('Les erreurs de la copie', `Le diamètre pour N est celui de la fraise (6 mm), pas celui de la barre (8 mm) ; Vc = 78 et non 0,78 ; le nombre de pièces par barre s'arrondit à l'entier inférieur avant de calculer les barres, d'où 64 barres et 1 728 €.`)))
        ],
        qcm: [
            { q: "Les 3 phases d'un matériau sollicité, dans l'ordre :", opts: ["élastique, plastique, rupture", "plastique, élastique, rupture", "rupture, plastique, élastique", "élastique, rupture, plastique"], ok: [0], expl: "", src: 'Partiel OI 2025, cours' },
            { q: "Un composite est fait…", opts: ["d'une matrice et d'un renfort", "d'un métal et de son oxyde", "de deux métaux fondus ensemble", "d'un seul polymère"], ok: [0], expl: "", src: 'Partiel OI 2025, cours' },
            { q: "Durée du projet de rénovation (A à K) ?", opts: ["20 jours", "29 jours", "17 jours", "22 jours"], ok: [0], expl: "Chemin critique A-C-D-F-H-I-K.", src: 'Partiel OI 2025, ex. 1' },
            { q: "Marge de la tâche E (pose de cloisons) ?", opts: ["2 jours", "0 jour", "1 jour", "3 jours"], ok: [0], expl: "E finit à 9 au plus tôt, F commence à 11.", src: 'Partiel OI 2025, ex. 1' },
            { q: "Taux de charge du tournage (300 pièces × 15 min, 40 h dispo) ?", opts: ["187,5 %", "53 %", "75 %", "112,5 %"], ok: [0], expl: "75 h / 40 h.", src: 'Partiel OI 2025, ex. 2' },
            { q: "Capacité du poste goulot (tournage) ?", opts: ["160 pièces/semaine", "300 pièces/semaine", "180 pièces/semaine", "240 pièces/semaine"], ok: [0], expl: "40 × 60 / 15.", src: 'Partiel OI 2025, ex. 2' },
            { q: "CW460K (Cu Sn 8 Pb 1) est…", opts: ["un bronze", "un laiton", "un acier", "un alliage d'aluminium"], ok: [0], expl: "Cuivre + étain = bronze.", src: 'Partiel OI 2025, étude de cas' },
            { q: "Vc corrigée pour le CW460K, outil carbure ?", opts: ["78 m/min", "45,5 m/min", "130 m/min", "0,78 m/min"], ok: [0], expl: "130 × 60 %.", src: 'Partiel OI 2025, étude de cas' },
            { q: "Nombre de barres pour 6 000 pièces (95 pièces par barre) ?", opts: ["64", "63", "62", "95"], ok: [0], expl: "6 000 / 95 ≈ 63,2, on arrondit au-dessus.", src: 'Partiel OI 2025, étude de cas' },
            { q: "Pas d'un filetage M8 (pas gros ISO) ?", opts: ["1,25 mm", "1 mm", "1,5 mm", "0,8 mm"], ok: [0], expl: "", src: 'Partiel OI 2025, étude de cas' }
        ].concat([
            { calc: true, q: "Partiel OI 2025 : fraise Ø6 à 3 dents, Vc = 78 m/min, fz = 0,03 mm/dent. Calculer N et Vf.", steps: ["N = 1000·Vc/(π·D) = 78 000/(π × 6) ≈ 4 138 tr/min.", "Vf = N × fz × Z = 4 138 × 0,03 × 3 ≈ 372 mm/min."] },
            { calc: true, q: "Partiel OI 2025 : barres de 3 000 mm, chute 200 mm, pièce de 27,5 mm, outil de coupe de 1,8 mm, 6 000 pièces, 15 €/kg, 0,6 kg/m. Nombre de barres et coût matière.", steps: ["L_r = 27,5 + 1,8 = 29,3 mm.", "(3 000 − 200)/29,3 ≈ 95,6 : 95 pièces par barre.", "6 000/95 ≈ 63,2 : 64 barres.", "Masse : 64 × 3 × 0,6 = 115,2 kg ; coût = 115,2 × 15 = 1 728 €."] }
        ])
    };
    CM.push(CM_2025);
    OI.push(OI_2025);

    const PARTIES = {
        maths: { titre: 'Maths', court: 'Maths', icone: 'sigma', sujets: MATHS,
            intro: `Chapitres 1, 2, 3, 4, 5 et 7 : la leçon du site, puis des QCM et des exercices corrigés tirés des exercices du chapitre. En dernier : le partiel de décembre 2025, corrigé.` },
        phys: { titre: 'Physique', court: 'Physique', icone: 'zap', sujets: PHYS,
            intro: `Chapitres 1 à 5 : grandeurs et lois de Kirchhoff, dipôles, théorèmes généraux, grandeurs sinusoïdales, régime sinusoïdal forcé. En dernier : le partiel de décembre 2025, corrigé.` },
        ce: { titre: 'CE', court: 'CE', icone: 'plug-zap', sujets: CE,
            intro: `Chapitres 1 et 2 : production et distribution de l'énergie électrique, composants et schémas électriques. À savoir : l'an dernier, l'épreuve de CE portait sur le dessin technique vu en EST (pas de sujet de l'an dernier ici).` },
        cm: { titre: 'CM', court: 'CM', icone: 'cog', sujets: CM,
            intro: `Les six chapitres de CM de 1ère année : liaisons, torseurs, calcul vectoriel, cotation, cinématique et statique. À savoir : l'an dernier, la moitié du partiel de CM était un QCM sur Moodle ; la partie écrite est corrigée en dernier.` },
        oi: { titre: 'OI', court: 'OI', icone: 'factory', sujets: OI,
            intro: `Les neuf chapitres d'OI de 1ère année, de l'organisation du travail aux flux et aux stocks. En dernier : le partiel de décembre 2025, corrigé.` },
        aii: { titre: 'AII', court: 'AII', icone: 'cpu', sujets: AII,
            intro: `Chapitres 1, 2, 4 et 6 : GRAFCET, logique combinatoire, portes logiques, vérins et distributeurs. Pas de sujet de l'an dernier pour l'AII.` }
    };
    const ORDRE = ['maths', 'phys', 'ce', 'cm', 'oi', 'aii'];

    RD.enregistrer({
        id: 'ds-2026-12-a1-partiels', annee: 'a1', date: new Date(2026, 11, 15), libelle: '15 au 18 décembre 2026',
        titre: 'Partiels de 1ère année', titrePage: 'Révision : partiels de 1ère année',
        resume: "Maths, physique, CE, CM, OI et AII : cours, QCM et exercices corrigés de chaque chapitre au programme.",
        intro: "Du mardi 15 au vendredi 18 décembre. Six matières : maths, physique et les quatre matières techniques. Chaque chapitre reprend la leçon du site, puis des QCM et des exercices corrigés, et le partiel de l'an dernier corrigé en maths, physique, CM et OI. Les QCM se corrigent au clic (Entraînement) ou à la fin (Mode DS).",
        parties: PARTIES, ordre: ORDRE,
        filtres: [['tout', 'Tout']].concat(ORDRE.map(p => [p, PARTIES[p].court])),
        onglets: Object.fromEntries(ORDRE.map(p => [p, PARTIES[p].court])),
        chap: Object.fromEntries(ORDRE.map(p => [p, PARTIES[p].sujets[0].id])),
        matiere: (part) => part,
        formules: [], dsBlancs: []
    });
})();
