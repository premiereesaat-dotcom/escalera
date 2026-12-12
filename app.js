/* Escalera — moteur du parcours (aucun serveur, tout reste dans le navigateur). */
{
  const vue = document.getElementById('vue');
  const PLAN = window.PLAN;
  window.NIVEAUX = window.NIVEAUX || {};
  const DATA = window.NIVEAUX;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const melange = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const pct = x => Math.round(x * 100) + ' %';

  /* ---------- Progression enregistrée dans le navigateur ---------- */
  const CLE = 'escalera-espagnol-v1';
  let etat = { niveaux: {}, vitesse: 0.9, ouverts: {} };
  try { const s = JSON.parse(localStorage.getItem(CLE)); if (s && s.niveaux) etat = Object.assign(etat, s); } catch (e) { /* stockage indisponible */ }
  let stockageOk = true;
  const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (e) { stockageOk = false; } };
  const suivi = id => (etat.niveaux[id] = etat.niveaux[id] || { acts: {}, final: null });

  const niveauFini = id => { const n = etat.niveaux[id]; return !!(n && n.final != null && n.final >= 0.7); };
  const avancement = id => {
    const d = DATA[id]; if (!d) return 0;
    const n = etat.niveaux[id]; if (!n) return 0;
    return d.activites.filter(a => n.acts[a.id] && n.acts[a.id].fait).length / d.activites.length;
  };
  const ouvert = i => {
    const p = PLAN[i];
    if (!DATA[p.id]) return false;
    return i === 0 || niveauFini(PLAN[i - 1].id) || !!etat.ouverts[p.id];
  };

  /* ---------- Voix espagnole du navigateur ---------- */
  const Voix = {
    ok: 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window,
    voix: null,
    entendu: false,
    courant: null,
    choisir() {
      if (!this.ok) return;
      const liste = speechSynthesis.getVoices() || [];
      const norm = v => (v.lang || '').replace('_', '-').toLowerCase();
      this.voix = liste.find(v => norm(v) === 'es-es') || liste.find(v => norm(v).startsWith('es')) || null;
      majSon();
    },
    dire(texte, ton) {
      if (!this.ok) { montrerAide('Ton navigateur ne sait pas lire à voix haute. Ouvre le site avec Chrome, Edge, Safari ou Firefox à jour.'); return; }
      if (!this.voix) this.choisir();
      if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(texte);
      u.lang = this.voix ? this.voix.lang.replace('_', '-') : 'es-ES';
      if (this.voix) u.voice = this.voix;
      u.rate = etat.vitesse;
      u.pitch = ton || 1;
      let parti = false;
      const garde = setTimeout(() => { if (!parti) montrerAide('Le son ne démarre pas. Vérifie le volume et le mode silencieux, puis ouvre l\'aide sur le son.'); }, 4000);
      u.onstart = () => { parti = true; clearTimeout(garde); if (!this.entendu) { this.entendu = true; majSon(); } };
      u.onend = () => clearTimeout(garde);
      u.onerror = e => {
        clearTimeout(garde);
        if (e.error === 'interrupted' || e.error === 'canceled') return;
        if (e.error === 'not-allowed') montrerAide('Le navigateur a bloqué le son. Touche à nouveau le bouton : le son ne peut démarrer qu\'après un clic.');
        else montrerAide('Le son n\'a pas pu être lu (' + e.error + '). Ouvre l\'aide sur le son.');
      };
      this.courant = u; // évite qu'il soit effacé trop tôt par certains navigateurs
      if (speechSynthesis.paused) speechSynthesis.resume();
      speechSynthesis.speak(u);
    },
    suite(phrases) { // lit plusieurs phrases à la suite (dialogue)
      if (!this.ok) return this.dire('');
      speechSynthesis.cancel();
      phrases.forEach(([t, ton]) => {
        const u = new SpeechSynthesisUtterance(t);
        u.lang = this.voix ? this.voix.lang.replace('_', '-') : 'es-ES';
        if (this.voix) u.voice = this.voix;
        u.rate = etat.vitesse; u.pitch = ton || 1;
        speechSynthesis.speak(u);
      });
    }
  };
  if (Voix.ok) {
    Voix.choisir();
    speechSynthesis.addEventListener ? speechSynthesis.addEventListener('voiceschanged', () => Voix.choisir()) : (speechSynthesis.onvoiceschanged = () => Voix.choisir());
    setTimeout(() => Voix.choisir(), 800);
  }

  function texteSon() {
    if (!Voix.ok) return { cl: 'ko', t: 'Ce navigateur ne sait pas lire à voix haute. Utilise Chrome, Edge, Safari ou Firefox à jour.' };
    if (!Voix.voix) return { cl: 'ko', t: 'Aucune voix espagnole trouvée sur cet appareil. Le texte sera lu avec un accent étranger. Ouvre l\'aide pour en installer une.' };
    const v = Voix.voix.lang.replace('_', '-');
    const ou = /es-es/i.test(v) ? 'd\'Espagne' : 'hispanophone (' + v + ')';
    return { cl: Voix.entendu ? 'ok' : 'attente', t: (Voix.entendu ? 'Le son marche. ' : '') + 'Voix espagnole ' + ou + ' prête : ' + Voix.voix.name + '.' };
  }
  function majSon() {
    document.querySelectorAll('[data-statut-son]').forEach(el => { const s = texteSon(); el.className = 'statut ' + s.cl; el.textContent = s.t; });
    const b = document.getElementById('son-tete');
    if (b) b.classList.toggle('ok', Voix.entendu);
  }

  const aide = document.getElementById('aide');
  let minuteur;
  function montrerAide(msg) {
    aide.querySelector('p').textContent = msg;
    aide.hidden = false;
    clearTimeout(minuteur);
    minuteur = setTimeout(() => { aide.hidden = true; }, 9000);
  }

  const btnDire = (es, etiquette, ton) => `<button class="ecouter" data-dire="${esc(es)}"${ton ? ` data-ton="${ton}"` : ''} aria-label="Écouter : ${esc(es)}">${svg('hautparleur', 'hp')}${etiquette ? `<span>${esc(etiquette)}</span>` : ''}</button>`;
  const dessin = it => it.couleur ? tache(it.couleur) : it.svg ? svg(it.svg) : it.chiffre != null ? `<b class="chiffre">${esc(it.chiffre)}</b>` : '';

  /* ---------- Panneau son (accueil) ---------- */
  const panneauSon = () => `
    <section class="son" id="son">
      <div class="son-tete">${svg('hautparleur', 'grand')}<div><h2>Avant de commencer : teste le son</h2>
      <p>Le son ne démarre jamais tout seul : il faut toucher un bouton. Touche le bouton ci-dessous, tu dois entendre « Hola, ¿qué tal? ».</p></div></div>
      <div class="rangee"><button class="btn principal" data-test-son>Tester le son</button>
      <label class="vitesse">Vitesse de lecture <select id="vitesse"><option value="0.9">normale</option><option value="0.7">lente</option></select></label></div>
      <p data-statut-son class="statut"></p>
      <details class="aide-son"><summary>Je n'entends rien : que faire ?</summary>
        <ul>
          <li><b>Partout :</b> monte le volume, vérifie que l'onglet n'est pas en sourdine et qu'un casque Bluetooth n'est pas connecté ailleurs.</li>
          <li><b>iPhone, iPad :</b> désactive le mode silencieux (le petit bouton sur le côté). Pour une meilleure voix : Réglages, Accessibilité, Contenu énoncé, Voix, Espagnol.</li>
          <li><b>Android :</b> Paramètres, puis cherche « Synthèse vocale ». Choisis le moteur Google et installe la langue espagnole dans ses données vocales.</li>
          <li><b>Windows :</b> Paramètres, Heure et langue, Voix, puis ajoute une voix espagnole (Espagne). Ferme et rouvre le navigateur.</li>
          <li><b>Mac :</b> Réglages Système, Accessibilité, Contenu énoncé, Voix du système, Gérer les voix, Espagnol.</li>
          <li><b>Firefox sous Linux</b> n'a souvent aucune voix : utilise Chrome ou Chromium.</li>
          <li>Si rien ne marche, tu peux quand même faire toutes les activités : le texte est toujours écrit.</li>
        </ul>
      </details>
    </section>`;

  /* ---------- Escalier de l'accueil (dessin au trait) ---------- */
  function escalier() {
    const n = PLAN.length, L = 100, H = 54, base = 420, larg = n * L + 40;
    let marches = '', etiq = '', ici = 0;
    PLAN.forEach((p, i) => { if (ouvert(i)) ici = i; });
    PLAN.forEach((p, i) => {
      const x = 20 + i * L, y = base - (i + 1) * H, fini = niveauFini(p.id);
      marches += `<rect x="${x}" y="${y}" width="${L}" height="${base - y}" class="${fini ? 'm-fini' : ouvert(i) ? 'm-ouvert' : 'm-ferme'}"/>`;
      etiq += `<text x="${x + L / 2}" y="${y + 27}" class="m-txt">${esc(p.court)}</text><text x="${x + L / 2}" y="${y + 45}" class="m-sous">${esc(p.cecrl)}</text>`;
    });
    const fx = 20 + ici * L + L / 2, fy = base - (ici + 1) * H;
    const perso = `<g class="perso" transform="translate(${fx} ${fy})"><circle cx="0" cy="-62" r="9"/><path d="M0-53v26M0-27l-10 27M0-27l12 27M0-46l-14 12M0-46l14-8"/><path d="M14-54l8-10" /></g>`;
    return `<svg class="escalier" viewBox="0 0 ${larg} ${base + 10}" role="img" aria-label="Escalier du parcours : sept niveaux, du débutant au bac">
      <path d="M10 ${base}H${larg - 10}" class="sol"/>${marches}${etiq}${perso}</svg>`;
  }

  /* ---------- Vues ---------- */
  function vueAccueil() {
    document.title = 'Escalera · Espagnol';
    const total = PLAN.filter(p => niveauFini(p.id)).length;
    vue.innerHTML = `
      <section class="hero">
        <div class="hero-txt">
          <h1>Monte l'escalier de l'espagnol, marche après marche.</h1>
          <p>Sept niveaux, du tout début jusqu'au niveau attendu au bac. Chaque niveau propose des cartes à écouter, des jeux d'association, des dialogues et des quiz. Ta progression est gardée sur cet appareil.</p>
          <p class="bilan-accueil"><b>${total}</b> niveau${total > 1 ? 'x' : ''} validé${total > 1 ? 's' : ''} sur ${PLAN.length}</p>
        </div>
        <div class="hero-img">${escalier()}</div>
      </section>
      ${carteTest()}
      ${panneauSon()}
      <section class="niveaux"><h2>Les niveaux</h2><ol class="liste-niveaux">
      ${PLAN.map((p, i) => {
        const o = ouvert(i), f = niveauFini(p.id), a = avancement(p.id), n = etat.niveaux[p.id];
        const place = etat.place != null && i < etat.place && !f;
        const etatTxt = !DATA[p.id] ? (etat.place === i ? 'Ton point de départ · en préparation' : 'En préparation') : f ? 'Validé · bilan ' + pct(n.final) : place ? 'Facultatif d\'après ton test · à revoir si tu veux' : o ? (a > 0 ? 'En cours' : etat.place === i ? 'Ton point de départ' : 'À faire') : 'Valide d\'abord le niveau précédent';
        return `<li class="niv ${f ? 'fini' : o ? 'ouvert' : 'ferme'}">
          <div class="niv-num">${esc(p.court)}</div>
          <div class="niv-corps">
            <h3>${esc(p.titre)} · <i lang="es">${esc(p.es)}</i></h3>
            <p class="niv-meta">Niveau ${esc(p.cecrl)} · ${esc(p.repere)} · ${esc(p.axe)}</p>
            <p>${esc(p.resume)}</p>
            <div class="barre"><span style="width:${Math.round(a * 100)}%"></span></div>
            <p class="niv-etat">${esc(etatTxt)}</p>
          </div>
          <div class="niv-act">${o ? `<a class="btn principal" href="#${p.id}">${a > 0 ? 'Continuer' : 'Commencer'}</a>`
              : DATA[p.id] ? `<button class="btn discret" data-forcer="${p.id}">Ouvrir quand même</button>` : svg('cadenas', 'cadenas')}</div>
        </li>`;
      }).join('')}
      </ol></section>
      <section class="pied-accueil">
        <h2>Mode d'emploi</h2>
        <ul>
          <li>Fais un niveau à la fois, dans l'ordre. Compte environ deux heures par niveau, en plusieurs fois.</li>
          <li>Répète chaque mot à voix haute après l'avoir écouté : c'est comme ça qu'on le retient.</li>
          <li>Ta progression reste dans ce navigateur, sur cet appareil. Si tu changes de téléphone ou d'ordinateur, elle ne suit pas.</li>
        </ul>
        ${stockageOk ? '' : '<p class="statut ko">Ce navigateur n\'enregistre pas la progression (navigation privée ?).</p>'}
        <p><button class="btn discret" data-effacer>Effacer ma progression</button></p>
        <div class="confirmer" hidden><p>Effacer toute ta progression sur cet appareil ?</p><button class="btn danger" data-effacer-oui>Oui, effacer</button> <button class="btn discret" data-effacer-non>Annuler</button></div>
      </section>`;
    const sel = document.getElementById('vitesse');
    sel.value = String(etat.vitesse);
    sel.onchange = () => { etat.vitesse = +sel.value; sauver(); };
    majSon();
  }

  /* ---------- Test de positionnement ---------- */
  function carteTest() {
    if (etat.place == null) return `
      <section class="carte-test">
        <h2>Par où commencer ?</h2>
        <p>Fais le test de positionnement : environ 5 minutes, des questions de plus en plus difficiles. Il t'indique ton point de départ et ouvre les niveaux plus faciles, pour que tu ne refasses pas ce que tu sais déjà.</p>
        <div class="rangee"><a class="btn principal" href="#test">Faire le test</a>
        <button class="btn discret" data-debutant>Je n'ai jamais (ou presque) fait d'espagnol</button></div>
      </section>`;
    const p = PLAN[etat.place];
    return `<section class="carte-test petite"><p>D'après ton test, ton point de départ est <b>${esc(p.titre)}</b> (${esc(p.cecrl)}). Les niveaux en dessous restent ouverts si tu veux réviser.</p>
      <a class="btn discret" href="#test">Refaire le test</a></section>`;
  }

  function vueTest() {
    document.title = 'Test de positionnement · Escalera';
    const T = window.POSITIONNEMENT;
    if (!T) { vue.innerHTML = '<nav class="fil"><a href="#">← Accueil</a></nav><p class="statut ko">Le fichier du test (positionnement.js) est introuvable.</p>'; return; }
    let niv = 0, q = 0, bons = 0;
    vue.innerHTML = `<nav class="fil"><a href="#">← Accueil</a></nav>
      <section class="activite"><h1>Test de positionnement</h1>
      <p class="consigne">Réponds sans aide. Si tu ne sais pas, choisis « Je ne sais pas » : c'est mieux que deviner, le test te placera au bon endroit. Les questions deviennent plus difficiles au fur et à mesure.</p>
      <div class="barre grande"><span></span></div><div class="zone"></div></section>`;
    const zone = vue.querySelector('.zone'), barre = vue.querySelector('.barre span');
    const total = PLAN.length * 3;
    const finir = place => {
      const avant = etat.place;
      etat.place = place;
      PLAN.forEach((p, i) => { if (i <= place) etat.ouverts[p.id] = true; });
      sauver();
      barre.style.width = '100%';
      const p = PLAN[place], dispo = !!DATA[p.id];
      const premier = PLAN.findIndex((x, i) => i <= place && DATA[x.id] && !niveauFini(x.id));
      zone.innerHTML = `<div class="resultat ok"><p>Ton point de départ : <b>${esc(p.titre)} · <i lang="es">${esc(p.es)}</i></b> (niveau ${esc(p.cecrl)}).</p>
        <p>${place > 0 ? 'Les niveaux en dessous sont ouverts : tu peux les sauter ou les revoir si tu as un doute.' : 'Tu commences par le début : c\'est parfait pour poser de bonnes bases.'}</p>
        ${dispo ? '' : `<p>Ce niveau n'est pas encore en ligne. En attendant, révise les niveaux déjà disponibles : ça ne fait jamais de mal.</p>`}</div>
        <div class="rangee">${dispo ? `<a class="btn principal" href="#${p.id}">Aller à ${esc(p.titre)}</a>` : premier >= 0 ? `<a class="btn principal" href="#${PLAN[premier].id}">Réviser ${esc(PLAN[premier].titre)}</a>` : ''}
        <a class="btn discret" href="#">Retour à l'accueil</a></div>`;
    };
    const poser = () => {
      const id = PLAN[niv].id, Q = T[id][q];
      barre.style.width = Math.round((niv * 3 + q) / total * 100) + '%';
      zone.innerHTML = `<p class="compteur">Étape ${niv + 1} sur ${PLAN.length} · question ${q + 1} sur 3</p>
        <div class="question"><p class="q" lang="es">${esc(Q.q)}</p>${Q.audio ? `<div class="centre">${btnDire(Q.audio, 'Écouter')}</div>` : ''}
        <div class="choix">${Q.choix.map((c, i) => `<button class="option" data-i="${i}">${esc(c)}</button>`).join('')}<button class="option jsp" data-i="-1">Je ne sais pas</button></div></div>`;
      zone.querySelectorAll('.option').forEach(b => b.onclick = () => {
        if (+b.dataset.i === Q.ok) bons++;
        q++;
        if (q < 3) return poser();
        // fin d'une étape : on monte si au moins 2 bonnes réponses sur 3
        if (bons >= 2 && niv < PLAN.length - 1) { niv++; q = 0; bons = 0; poser(); }
        else finir(niv);
      });
    };
    poser();
  }

  function vueNiveau(id) {
    const i = PLAN.findIndex(p => p.id === id), p = PLAN[i], d = DATA[id];
    if (!ouvert(i)) { location.hash = ''; return; }
    document.title = p.titre + ' · Escalera';
    const n = suivi(id);
    vue.innerHTML = `
      <nav class="fil"><a href="#">← Tous les niveaux</a></nav>
      <section class="tete-niveau">
        <p class="niv-meta">Niveau ${esc(p.cecrl)} · ${esc(p.repere)}</p>
        <h1>${esc(p.titre)} · <i lang="es">${esc(p.es)}</i></h1>
        <p>${esc(d.intro)}</p>
        <div class="barre grande"><span style="width:${Math.round(avancement(id) * 100)}%"></span></div>
        <p class="niv-etat">${pct(avancement(id))} des activités faites${n.final != null ? ' · meilleur bilan : ' + pct(n.final) : ''}${niveauFini(id) ? ' · niveau validé' : ''}</p>
      </section>
      <ol class="activites">${d.activites.map((a, k) => {
        const r = n.acts[a.id];
        return `<li><a href="#${id}-act-${k + 1}" class="act ${r && r.fait ? 'fait' : ''} ${a.final ? 'final' : ''}">
          <span class="act-num">${r && r.fait ? svg('coche') : k + 1}</span>
          <span class="act-txt"><b>${esc(a.titre)}</b><small>${esc(nomType(a))}${r && r.score != null ? ' · ' + pct(r.score) : ''}</small></span></a></li>`;
      }).join('')}</ol>
      ${niveauFini(id) && PLAN[i + 1] ? `<p class="suite">${DATA[PLAN[i + 1].id] ? `<a class="btn principal" href="#${PLAN[i + 1].id}">Passer au niveau suivant</a>` : 'Le niveau suivant arrive bientôt.'}</p>` : ''}`;
  }
  const nomType = a => a.final ? 'Bilan' : ({ lecon: 'Mémo', cartes: 'Cartes à écouter', association: 'Jeu d\'association', ecoute: 'Écoute', dialogue: 'Dialogue et questions', ordre: 'Phrases à remettre en ordre', qcm: 'Quiz' })[a.type];

  function vueActivite(id, k) {
    const i = PLAN.findIndex(p => p.id === id), d = DATA[id], a = d.activites[k - 1];
    if (!a || !ouvert(i)) { location.hash = id; return; }
    document.title = a.titre + ' · Escalera';
    vue.innerHTML = `
      <nav class="fil"><a href="#${id}">← ${esc(PLAN[i].titre)}</a><span>Activité ${k} sur ${d.activites.length}</span></nav>
      <section class="activite">
        <h1>${esc(a.titre)}</h1>
        <p class="consigne">${esc(a.consigne)}</p>
        <div class="zone"></div>
        <div class="fin" hidden></div>
      </section>`;
    const zone = vue.querySelector('.zone'), fin = vue.querySelector('.fin');
    const terminer = score => {
      const n = suivi(id), avant = n.acts[a.id];
      n.acts[a.id] = { fait: true, score: score == null ? null : Math.max(score, (avant && avant.score) || 0) };
      if (a.final) n.final = Math.max(score, n.final || 0);
      sauver();
      const suivant = d.activites[k];
      let msg = score == null ? 'Activité terminée.' : 'Résultat : ' + pct(score) + (score >= 0.8 ? '. ¡Muy bien!' : score >= 0.5 ? '. ¡Bien! Tu peux recommencer pour progresser.' : '. Recommence pour mieux retenir.');
      if (a.final) msg = score >= 0.7 ? 'Bilan : ' + pct(score) + '. ¡Enhorabuena! Le niveau est validé.' : 'Bilan : ' + pct(score) + '. Il faut 70 %. Revois les activités, puis recommence.';
      fin.hidden = false;
      fin.innerHTML = `<p class="resultat ${score == null || score >= 0.7 ? 'ok' : 'ko'}">${esc(msg)}</p>
        <div class="rangee">${suivant ? `<a class="btn principal" href="#${id}-act-${k + 1}">Activité suivante</a>` : `<a class="btn principal" href="#${id}">Retour au niveau</a>`}
        <button class="btn discret" data-refaire>Recommencer</button></div>`;
      fin.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    fin.addEventListener('click', e => { if (e.target.closest('[data-refaire]')) vueActivite(id, k); });
    const items = src => d.activites.find(x => x.id === src).items;
    ({ lecon, cartes, association, ecoute, dialogue, ordre, qcm })[a.type](a, zone, terminer, items);
  }

  /* ---------- Types d'activités ---------- */
  function lecon(a, zone, terminer) {
    zone.innerHTML = (a.html ? `<div class="memo-bloc">${a.html}</div>` : '') +
      (a.blocs || []).map(b => `<div class="bloc"><h3>${esc(b.titre)}</h3><div class="exemples">${b.ex.map(x => btnDire(x, x)).join('')}</div></div>`).join('') +
      `<button class="btn principal" data-ok>J'ai compris</button>`;
    zone.querySelector('[data-ok]').onclick = () => terminer(null);
  }

  function cartes(a, zone, terminer) {
    const vus = new Set();
    zone.innerHTML = `<label class="bascule"><input type="checkbox" id="cacher"> Cacher le français pour me tester</label>
      <div class="grille">${a.items.map((it, i) => `<button class="carte" data-i="${i}" data-dire="${esc(it.es)}">
        <span class="dessin">${dessin(it)}</span><span class="es" lang="es">${esc(it.es)}</span>${it.note ? `<span class="note" lang="es">féminin : ${esc(it.note)}</span>` : ''}<span class="fr">${esc(it.fr)}</span></button>`).join('')}</div>
      <p class="compteur"></p><button class="btn principal" data-ok disabled>J'ai tout écouté</button>`;
    const cpt = zone.querySelector('.compteur'), ok = zone.querySelector('[data-ok]');
    const maj = () => { cpt.textContent = vus.size + ' carte' + (vus.size > 1 ? 's' : '') + ' écoutée' + (vus.size > 1 ? 's' : '') + ' sur ' + a.items.length; ok.disabled = vus.size < a.items.length; };
    zone.querySelector('#cacher').onchange = e => zone.querySelector('.grille').classList.toggle('sans-fr', e.target.checked);
    zone.querySelectorAll('.carte').forEach(c => c.addEventListener('click', () => { vus.add(c.dataset.i); c.classList.add('vu'); maj(); }));
    ok.onclick = () => terminer(null);
    maj();
  }

  function association(a, zone, terminer, items) {
    const tous = melange(items(a.source).filter(x => !x.sansAssoc));
    const manches = [];
    const taille = tous.length > 8 ? Math.ceil(tous.length / 2) : tous.length;
    for (let i = 0; i < tous.length; i += taille) manches.push(tous.slice(i, i + taille));
    let m = 0, erreurs = 0, essais = 0;
    const jouer = () => {
      const lot = manches[m]; let choisi = null, trouves = 0;
      zone.innerHTML = `<p class="compteur">Manche ${m + 1} sur ${manches.length}</p><div class="assoc">
        <div class="col-mots">${melange(lot).map(it => `<button class="mot" lang="es" data-es="${esc(it.es)}">${esc(it.es)}</button>`).join('')}</div>
        <div class="col-dessins">${melange(lot).map(it => `<button class="case-dessin" data-es="${esc(it.es)}" aria-label="dessin">${dessin(it)}</button>`).join('')}</div></div>`;
      zone.querySelectorAll('.mot').forEach(b => b.onclick = () => {
        if (b.classList.contains('trouve')) return;
        zone.querySelectorAll('.mot').forEach(x => x.classList.remove('choisi'));
        b.classList.add('choisi'); choisi = b; Voix.dire(b.dataset.es);
      });
      zone.querySelectorAll('.case-dessin').forEach(b => b.onclick = () => {
        if (!choisi || b.classList.contains('trouve')) return;
        essais++;
        if (b.dataset.es === choisi.dataset.es) {
          b.classList.add('trouve'); choisi.classList.add('trouve'); choisi.classList.remove('choisi');
          b.insertAdjacentHTML('beforeend', `<span class="legende" lang="es">${esc(b.dataset.es)}</span>`);
          choisi = null; trouves++;
          if (trouves === lot.length) {
            m++;
            if (m < manches.length) setTimeout(jouer, 700);
            else terminer(Math.max(0, 1 - erreurs / tous.length));
          }
        } else {
          erreurs++; b.classList.add('faux'); setTimeout(() => b.classList.remove('faux'), 500);
        }
      });
    };
    jouer();
  }

  function ecoute(a, zone, terminer, items) {
    const base = items(a.source), tirage = melange(base).slice(0, a.nombre || 8);
    let q = 0, bons = 0;
    const poser = () => {
      const cible = tirage[q];
      const choix = melange([cible, ...melange(base.filter(x => x !== cible)).slice(0, 3)]);
      zone.innerHTML = `<p class="compteur">Question ${q + 1} sur ${tirage.length}</p>
        <div class="centre">${btnDire(cible.es, 'Écouter')}</div>
        <div class="choix-dessins">${choix.map(c => `<button class="case-dessin" data-es="${esc(c.es)}">${dessin(c)}</button>`).join('')}</div>
        <p class="retour" aria-live="polite"></p>`;
      const retour = zone.querySelector('.retour');
      zone.querySelectorAll('.choix-dessins button').forEach(b => b.onclick = () => {
        if (zone.querySelector('.choix-dessins').dataset.fait) return;
        zone.querySelector('.choix-dessins').dataset.fait = 1;
        const juste = b.dataset.es === cible.es;
        if (juste) bons++;
        zone.querySelectorAll('.choix-dessins button').forEach(x => { if (x.dataset.es === cible.es) x.classList.add('trouve'); x.insertAdjacentHTML('beforeend', `<span class="legende" lang="es">${esc(x.dataset.es)}</span>`); });
        if (!juste) b.classList.add('faux');
        retour.innerHTML = `<span class="${juste ? 'ok' : 'ko'}">${juste ? '¡Correcto!' : 'C\'était :'} <b lang="es">${esc(cible.es)}</b> (${esc(cible.fr)})</span>
          <button class="btn principal" data-suite>${q + 1 < tirage.length ? 'Suivant' : 'Voir le résultat'}</button>`;
        retour.querySelector('[data-suite]').onclick = () => {
          q++;
          if (q < tirage.length) { poser(); Voix.dire(tirage[q].es); } else terminer(bons / tirage.length);
        };
      });
    };
    poser();
  }

  function quiz(questions, zone, surFin) {
    let q = 0, bons = 0;
    const poser = () => {
      const Q = questions[q];
      zone.innerHTML = `<p class="compteur">Question ${q + 1} sur ${questions.length}</p>
        <div class="question"><p class="q" ${/[¿¡ñáéíóú]/i.test(Q.q) ? 'lang="es"' : ''}>${esc(Q.q)}</p>
        ${Q.fr ? `<p class="q-fr">${esc(Q.fr)}</p>` : ''}${Q.audio ? `<div class="centre">${btnDire(Q.audio, 'Écouter')}</div>` : ''}
        <div class="choix ${Q.dessins ? 'choix-dessins' : ''}">${Q.choix.map((c, i) => `<button class="${Q.dessins ? 'case-dessin' : 'option'}" data-i="${i}">${Q.dessins ? svg(c) : esc(c)}</button>`).join('')}</div>
        <p class="retour" aria-live="polite"></p></div>`;
      const retour = zone.querySelector('.retour'), boite = zone.querySelector('.choix');
      boite.querySelectorAll('button').forEach(b => b.onclick = () => {
        if (boite.dataset.fait) return; boite.dataset.fait = 1;
        const juste = +b.dataset.i === Q.ok; if (juste) bons++;
        boite.children[Q.ok].classList.add('trouve'); if (!juste) b.classList.add('faux');
        retour.innerHTML = `<span class="${juste ? 'ok' : 'ko'}">${juste ? '¡Correcto!' : 'Pas tout à fait.'}</span>${Q.expl ? ` <span>${esc(Q.expl)}</span>` : ''}
          <button class="btn principal" data-suite>${q + 1 < questions.length ? 'Suivant' : 'Voir le résultat'}</button>`;
        retour.querySelector('[data-suite]').onclick = () => { q++; q < questions.length ? poser() : surFin(bons / questions.length); };
      });
    };
    poser();
  }
  function qcm(a, zone, terminer) { quiz(a.final ? melange(a.questions) : a.questions, zone, terminer); }

  function dialogue(a, zone, terminer) {
    const ton = qui => (a.personnes[qui] || {}).ton || 1;
    const cote = qui => Object.keys(a.personnes).indexOf(qui) % 2 ? 'droite' : 'gauche';
    zone.innerHTML = `<div class="rangee"><button class="btn principal" data-tout>${svg('hautparleur', 'hp')} Tout écouter</button>
      <label class="bascule"><input type="checkbox" id="trad"> Afficher la traduction</label></div>
      <div class="dialogue">${a.lignes.map(l => `<div class="bulle ${cote(l.qui)}"><span class="qui">${esc(l.qui)}</span>
        <div class="b-txt"><p lang="es">${esc(l.es)}</p><p class="fr" hidden>${esc(l.fr)}</p></div>${btnDire(l.es, '', ton(l.qui))}</div>`).join('')}</div>
      <button class="btn principal" data-questions>Répondre aux questions</button><div class="q-zone"></div>`;
    zone.querySelector('[data-tout]').onclick = () => Voix.suite(a.lignes.map(l => [l.es, ton(l.qui)]));
    zone.querySelector('#trad').onchange = e => zone.querySelectorAll('.bulle .fr').forEach(p => p.hidden = !e.target.checked);
    zone.querySelector('[data-questions]').onclick = e => {
      e.target.hidden = true;
      const qz = zone.querySelector('.q-zone');
      quiz(a.questions, qz, terminer);
      qz.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  }

  function ordre(a, zone, terminer) {
    let p = 0, premiers = 0;
    const poser = () => {
      const P = a.phrases[p], mots = P.es.split(' ');
      let tirage = melange(mots.map((m, i) => ({ m, i })));
      if (tirage.every((t, i) => t.i === i) && mots.length > 1) tirage = tirage.reverse();
      let posees = [], rate = false;
      zone.innerHTML = `<p class="compteur">Phrase ${p + 1} sur ${a.phrases.length}</p>
        <p class="q-fr">${esc(P.fr)}</p><div class="reponse" lang="es"></div><div class="etiquettes" lang="es"></div>
        <div class="rangee"><button class="btn principal" data-verif disabled>Vérifier</button></div><p class="retour" aria-live="polite"></p>`;
      const rep = zone.querySelector('.reponse'), et = zone.querySelector('.etiquettes'), verif = zone.querySelector('[data-verif]'), retour = zone.querySelector('.retour');
      const dessiner = () => {
        rep.innerHTML = posees.map((t, k) => `<button class="etiq" data-k="${k}">${esc(t.m)}</button>`).join('') || '<span class="vide">Touche les mots ci-dessous</span>';
        et.innerHTML = tirage.map((t, k) => posees.includes(t) ? `<span class="etiq fantome">${esc(t.m)}</span>` : `<button class="etiq" data-t="${k}">${esc(t.m)}</button>`).join('');
        verif.disabled = posees.length !== mots.length;
        rep.querySelectorAll('button').forEach(b => b.onclick = () => { posees.splice(+b.dataset.k, 1); retour.textContent = ''; dessiner(); });
        et.querySelectorAll('button').forEach(b => b.onclick = () => { posees.push(tirage[+b.dataset.t]); dessiner(); });
      };
      verif.onclick = () => {
        const juste = posees.map(t => t.m).join(' ') === P.es;
        if (juste) {
          if (!rate) premiers++;
          Voix.dire(P.es);
          verif.disabled = true; rep.classList.add('juste');
          retour.innerHTML = `<span class="ok">¡Perfecto!</span> <button class="btn principal" data-suite>${p + 1 < a.phrases.length ? 'Suivant' : 'Voir le résultat'}</button>`;
          retour.querySelector('[data-suite]').onclick = () => { p++; p < a.phrases.length ? poser() : terminer(premiers / a.phrases.length); };
          rep.querySelectorAll('button').forEach(b => b.disabled = true);
        } else {
          rate = true;
          retour.innerHTML = `<span class="ko">Pas encore. Touche un mot mal placé pour le retirer.</span>`;
        }
      };
      dessiner();
    };
    poser();
  }

  /* ---------- Clics communs ---------- */
  document.addEventListener('click', e => {
    const d = e.target.closest('[data-dire]');
    if (d) { Voix.dire(d.dataset.dire, +d.dataset.ton || 1); return; }
    if (e.target.closest('[data-test-son]') || e.target.closest('#son-tete')) { Voix.dire('Hola, ¿qué tal?'); setTimeout(majSon, 1500); return; }
    const f = e.target.closest('[data-forcer]');
    if (f) { etat.ouverts[f.dataset.forcer] = true; sauver(); location.hash = f.dataset.forcer; return; }
    if (e.target.closest('[data-debutant]')) { etat.place = 0; sauver(); location.hash = PLAN[0].id; return; }
    if (e.target.closest('[data-effacer]')) { vue.querySelector('.confirmer').hidden = false; return; }
    if (e.target.closest('[data-effacer-non]')) { vue.querySelector('.confirmer').hidden = true; return; }
    if (e.target.closest('[data-effacer-oui]')) { etat.niveaux = {}; etat.ouverts = {}; delete etat.place; sauver(); vueAccueil(); return; }
    if (e.target.closest('[data-fermer-aide]')) { aide.hidden = true; return; }
    if (e.target.closest('[data-aide-son]')) { aide.hidden = true; location.hash = ''; setTimeout(() => { const s = document.getElementById('son'); if (s) { s.querySelector('details').open = true; s.scrollIntoView(); } }, 200); }
  });

  /* ---------- Navigation par #ancre ---------- */
  function route() {
    if (Voix.ok) speechSynthesis.cancel();
    const h = decodeURIComponent(location.hash.slice(1));
    const m = h.match(/^(.+)-act-(\d+)$/);
    if (h === 'test') vueTest();
    else if (m && DATA[m[1]]) vueActivite(m[1], +m[2]);
    else if (DATA[h]) vueNiveau(h);
    else vueAccueil();
    window.scrollTo(0, 0);
  }
  /* Chaque niveau est un fichier niveau-<id>.js : s'il est en ligne, il est chargé.
     Ajouter un niveau = déposer son fichier, sans rien modifier d'autre. */
  addEventListener('hashchange', route);
  const charger = src => new Promise(ok => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = s.onerror = ok;
    document.body.appendChild(s);
  });
  Promise.all([window.POSITIONNEMENT ? null : charger('positionnement.js')]
    .concat(PLAN.map(p => DATA[p.id] ? null : charger('niveau-' + p.id + '.js')))).then(route);
}
