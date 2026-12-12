/* Test de positionnement : 3 questions par niveau, du plus facile au plus difficile.
   L'élève monte tant qu'il réussit au moins 2 questions sur 3 d'un niveau. */
window.POSITIONNEMENT = {
  'debutant-1': [
    { q: 'Écoute. Qu\'entends-tu ?', audio: 'Buenos días', choix: ['Bonjour (le matin)', 'Bonne nuit', 'Au revoir'], ok: 0 },
    { q: '« ¿Cómo te llamas? » veut dire…', choix: ['Où habites-tu ?', 'Comment tu t\'appelles ?', 'Quel âge as-tu ?'], ok: 1 },
    { q: 'Écoute. Quel nombre ?', audio: 'quince', choix: ['5', '15', '50'], ok: 1 }
  ],
  'debutant-2': [
    { q: 'Mi hermana ___ alta y simpática.', choix: ['es', 'está', 'tiene'], ok: 0 },
    { q: 'Me ___ mucho el chocolate.', choix: ['gusto', 'gusta', 'gustan'], ok: 1 },
    { q: 'Nosotros ___ en Lyon. (vivir)', choix: ['vivo', 'viven', 'vivimos'], ok: 2 }
  ],
  'debutant-3': [
    { q: 'Perdón, ¿dónde ___ el museo?', choix: ['está', 'es', 'hay'], ok: 0 },
    { q: 'Mañana voy ___ visitar el barrio antiguo.', choix: ['de', 'a', 'por'], ok: 1 },
    { q: 'Lo siento, hoy no ___ salir. (poder)', choix: ['podo', 'pudo', 'puedo'], ok: 2 }
  ],
  'intermediaire-1': [
    { q: 'Ayer ___ al cine con mis amigos.', choix: ['voy', 'fui', 'iré'], ok: 1 },
    { q: 'El verano pasado, mi familia ___ México. (visitar)', choix: ['visitó', 'visitan', 'visitará'], ok: 0 },
    { q: 'Madrid es ___ grande ___ Sevilla.', choix: ['más… de', 'tan… que', 'más… que'], ok: 2 }
  ],
  'intermediaire-2': [
    { q: 'Cuando era pequeña, ___ en el parque todos los días.', choix: ['jugaba', 'jugué', 'juego'], ok: 0 },
    { q: 'Me ___ que este cuadro es muy original.', choix: ['gusta', 'parece', 'pienso'], ok: 1 },
    { q: '« Estoy muy ilusionado porque mañana empiezan las vacaciones. » Il est…', choix: ['triste', 'fatigué', 'impatient et content'], ok: 2 }
  ],
  'bac-1': [
    { q: 'Es importante que los jóvenes ___ en la vida política. (participar)', choix: ['participan', 'participen', 'participar'], ok: 1 },
    { q: 'Ojalá ___ buen tiempo mañana.', choix: ['haga', 'hace', 'hará'], ok: 0 },
    { q: 'Te aconsejo que ___ más. (estudiar)', choix: ['estudias', 'estudiar', 'estudies'], ok: 2 }
  ],
  'bac-2': [
    { q: 'Si tuviera más tiempo, ___ un libro.', choix: ['escribiré', 'escribiría', 'escribo'], ok: 1 },
    { q: 'Ana me dijo que ___ muy cansada.', choix: ['estaba', 'estará', 'esté'], ok: 0 },
    { q: '___ el diseño es bonito, no es práctico.', choix: ['Porque', 'Sin embargo', 'Aunque'], ok: 2 }
  ]
};
