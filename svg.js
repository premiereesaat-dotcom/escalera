/* Dessins au trait, écrits à la main en SVG (aucune image générée).
   Chaque dessin tient dans une grille 64 x 64. Le trait prend la couleur du texte. */
window.DESSINS = {
  /* --- Salutations --- */
  hola: '<rect class="f" x="21" y="12" width="5" height="22" rx="2.5"/><rect class="f" x="27" y="8" width="5" height="26" rx="2.5"/><rect class="f" x="33" y="10" width="5" height="24" rx="2.5"/><rect class="f" x="39" y="14" width="5" height="20" rx="2.5"/><path class="f" d="M21 32c-3-3-7-6-9-4s1 5 4 9l6 8"/><rect class="f" x="20" y="28" width="25" height="26" rx="10"/><path d="M50 10c3 3 4 7 3 11M54 6c4 4 6 10 4 16"/>',
  adios: '<rect class="f" x="21" y="12" width="5" height="22" rx="2.5"/><rect class="f" x="27" y="8" width="5" height="26" rx="2.5"/><rect class="f" x="33" y="10" width="5" height="24" rx="2.5"/><rect class="f" x="39" y="14" width="5" height="20" rx="2.5"/><rect class="f" x="20" y="28" width="25" height="26" rx="10"/><path d="M14 10c-3 3-4 7-3 11M10 6c-4 4-6 10-4 16M50 10c3 3 4 7 3 11M54 6c4 4 6 10 4 16"/>',
  dia: '<circle cx="32" cy="32" r="10"/><path d="M32 8v8M32 48v8M8 32h8M48 32h8M15 15l6 6M43 43l6 6M49 15l-6 6M21 43l-6 6"/>',
  tarde: '<path d="M6 44h52"/><path d="M18 44a14 14 0 0 1 28 0"/><path d="M32 18v6M14 26l5 4M50 26l-5 4M12 52h14M32 52h20"/>',
  noche: '<path d="M36 10a22 22 0 1 0 18 34A18 18 0 0 1 36 10z"/><path d="M50 12v8M46 16h8M54 28v4M52 30h4"/>',
  luego: '<circle cx="32" cy="34" r="20"/><path d="M32 22v12l8 6"/><path d="M26 8h12M32 8v6"/>',
  bien: '<circle cx="32" cy="32" r="22"/><circle cx="24" cy="27" r="1.5"/><circle cx="40" cy="27" r="1.5"/><path d="M22 38c5 6 15 6 20 0"/>',
  regular: '<circle cx="32" cy="32" r="22"/><circle cx="24" cy="27" r="1.5"/><circle cx="40" cy="27" r="1.5"/><path d="M23 40h18"/>',
  mal: '<circle cx="32" cy="32" r="22"/><circle cx="24" cy="27" r="1.5"/><circle cx="40" cy="27" r="1.5"/><path d="M22 43c5-6 15-6 20 0"/>',
  quetal: '<path d="M10 14h32a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H24l-8 7v-7h-6a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4z"/><path d="M22 21c0-3 6-3 6 0s-3 3-3 6M25 31v.5"/><path d="M50 30h4a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4h-2v6l-7-6h-9a4 4 0 0 1-4-4v-4"/>',

  /* --- Matériel d'arts --- */
  lapiz: '<path d="M6 26h38l12 6-12 6H6z"/><path d="M44 26v12M12 26v12"/><path class="p" d="M52 30l4 2-4 2z"/>',
  pincel: '<path d="M4 31l32-3v8L4 33z"/><rect x="36" y="26" width="8" height="12" rx="1"/><path d="M44 26c9 0 14 4 16 6-2 2-7 6-16 6z"/>',
  goma: '<path d="M10 38l14-14h28L38 38z"/><path d="M10 38v8h28l14-14v-8M38 38v8"/><path d="M20 28h14l-14 14"/>',
  regla: '<rect x="5" y="24" width="54" height="16" rx="1.5"/><path d="M11 24v7M17 24v4M23 24v7M29 24v4M35 24v7M41 24v4M47 24v7M53 24v4"/>',
  tijeras: '<circle cx="13" cy="21" r="7"/><circle cx="13" cy="43" r="7"/><path d="M19 25l39 13M19 39l39-13"/><circle class="p" cx="39" cy="32" r="1.6"/>',
  cuaderno: '<rect x="16" y="8" width="38" height="48" rx="2"/><path d="M12 14h8M12 22h8M12 30h8M12 38h8M12 46h8"/><path d="M26 20h20M26 28h20M26 36h20M26 44h12"/>',
  libro: '<path d="M32 18c-6-4-16-5-24-4v34c8-1 18 0 24 4 6-4 16-5 24-4V14c-8-1-18 0-24 4z"/><path d="M32 18v34"/>',
  mochila: '<path d="M18 26c0-8 6-12 14-12s14 4 14 12v26a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4z"/><path d="M26 14c0-4 3-7 6-7s6 3 6 7"/><rect x="24" y="36" width="16" height="13" rx="2"/><path d="M24 41h16"/>',
  estuche: '<rect x="6" y="22" width="52" height="22" rx="11"/><path d="M12 30h40"/><path d="M44 30v5"/><circle cx="44" cy="37.5" r="2.5"/>',
  rotulador: '<rect x="6" y="26" width="34" height="12" rx="3"/><path d="M40 27h8l8 5-8 5h-8z"/><path d="M14 26v12"/><path class="p" d="M56 32h2"/>',
  hoja: '<path d="M16 8h24l10 10v38H16z"/><path d="M40 8v10h10"/>',
  pintura: '<path d="M17 8h30"/><path d="M19 8l3 32h20l3-32"/><path d="M27 40v6h10v-6"/><rect x="24" y="46" width="16" height="9" rx="1.5"/><path d="M23 16h18"/>',

  /* --- Repères pour l'accueil --- */
  hautparleur: '<path d="M10 24h10l12-10v36L20 40H10z"/><path d="M40 24c3 2 4 5 4 8s-1 6-4 8M46 18c5 4 7 9 7 14s-2 10-7 14"/>',
  cadenas: '<rect x="16" y="28" width="32" height="26" rx="3"/><path d="M22 28v-8a10 10 0 0 1 20 0v8"/><path d="M32 38v6"/>',
  coche: '<path d="M14 34l12 12 24-26"/>'
};

/* Une tache de couleur, peinte au pinceau, pour les couleurs */
window.tache = function (couleur) {
  return '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 36c4-14 18-18 28-13s16 2 20-5c3 11-3 25-18 25S11 45 8 36z" fill="' + couleur + '" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
};

window.svg = function (nom, classe) {
  var d = window.DESSINS[nom];
  if (!d) return '';
  return '<svg class="' + (classe || '') + '" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
};
