/* Niveau Débutant 1 — ¡Hola! (A1) */
window.NIVEAUX = window.NIVEAUX || {};
window.NIVEAUX['debutant-1'] = {
  intro: 'Tu vas apprendre à saluer, à te présenter, à compter jusqu\'à 20 et à nommer les couleurs et ton matériel d\'arts. Fais les activités dans l\'ordre, à ton rythme. Le bilan final valide le niveau à partir de 70 %.',
  activites: [
    /* 1 ------------------------------------------------------------------ */
    {
      id: 'prononcer', type: 'lecon', titre: 'Bien prononcer',
      consigne: 'En espagnol, presque tout se prononce comme ça s\'écrit. Écoute chaque exemple et répète-le à voix haute.',
      blocs: [
        { titre: 'Le u se dit « ou », le e se dit « é »', ex: ['uno', 'azul', 'verde', 'negro'] },
        { titre: 'La jota (j, ge, gi) se dit du fond de la gorge, comme un r raclé', ex: ['rojo', 'jirafa', 'gente', 'dibujar'] },
        { titre: 'Le ll et le y se disent comme « y » dans « yoyo »', ex: ['me llamo', 'yo', 'amarillo'] },
        { titre: 'Le ñ se dit « gn » comme dans « montagne »', ex: ['España', 'mañana', 'niño'] },
        { titre: 'Le r est roulé, le rr est roulé très fort', ex: ['pintura', 'regla', 'perro', 'marrón'] },
        { titre: 'En Espagne, le z, le ce et le ci se disent en mettant la langue entre les dents', ex: ['lápiz', 'cinco', 'doce', 'azul'] },
        { titre: 'Le h ne se prononce jamais', ex: ['hola', 'hasta luego', 'hoja'] },
        { titre: 'Le v se prononce comme un b', ex: ['verde', 'vale', 'bien'] },
        { titre: 'L\'accent écrit (´) montre la syllabe qu\'on dit plus fort', ex: ['lápiz', 'número', 'adiós', 'dieciséis'] }
      ]
    },
    /* 2 ------------------------------------------------------------------ */
    {
      id: 'saludos', type: 'cartes', titre: 'Saluer : los saludos',
      consigne: 'Touche chaque carte pour l\'écouter. Quand tu les connais, cache le français et teste-toi.',
      items: [
        { es: '¡Hola!', fr: 'Salut ! Bonjour !', svg: 'hola' },
        { es: 'Buenos días', fr: 'Bonjour (le matin)', svg: 'dia' },
        { es: 'Buenas tardes', fr: 'Bonjour (l\'après-midi)', svg: 'tarde' },
        { es: 'Buenas noches', fr: 'Bonsoir, bonne nuit', svg: 'noche' },
        { es: '¡Adiós!', fr: 'Au revoir !', svg: 'adios', sansAssoc: true },
        { es: 'Hasta luego', fr: 'À plus tard', svg: 'luego' },
        { es: '¿Qué tal?', fr: 'Ça va ?', svg: 'quetal' },
        { es: 'Bien', fr: 'Bien', svg: 'bien' },
        { es: 'Regular', fr: 'Bof, moyen', svg: 'regular' },
        { es: 'Mal', fr: 'Mal', svg: 'mal' }
      ]
    },
    /* 3 ------------------------------------------------------------------ */
    {
      id: 'saludos-asociar', type: 'association', titre: 'Associer : saluts et dessins',
      consigne: 'Touche une expression, puis le dessin qui va avec.',
      source: 'saludos'
    },
    /* 4 ------------------------------------------------------------------ */
    {
      id: 'dialogo', type: 'dialogue', titre: 'Dialogue : el primer día',
      consigne: 'Hugo, un élève de Lyon, arrive dans une école d\'art à Séville. Écoute la conversation, ligne par ligne ou en entier. Tu peux afficher la traduction.',
      personnes: { 'Lucía': { ton: 1.2 }, 'Hugo': { ton: 0.8 } },
      lignes: [
        { qui: 'Lucía', es: '¡Hola! ¿Qué tal?', fr: 'Salut ! Ça va ?' },
        { qui: 'Hugo', es: 'Bien, ¿y tú?', fr: 'Bien, et toi ?' },
        { qui: 'Lucía', es: 'Muy bien. Me llamo Lucía. ¿Cómo te llamas?', fr: 'Très bien. Je m\'appelle Lucía. Comment tu t\'appelles ?' },
        { qui: 'Hugo', es: 'Me llamo Hugo. Soy francés, soy de Lyon.', fr: 'Je m\'appelle Hugo. Je suis français, je suis de Lyon.' },
        { qui: 'Lucía', es: '¡Encantada! Yo soy de Sevilla. ¿Cuántos años tienes?', fr: 'Enchantée ! Moi, je suis de Séville. Quel âge as-tu ?' },
        { qui: 'Hugo', es: 'Tengo dieciséis años. ¿Y tú?', fr: 'J\'ai seize ans. Et toi ?' },
        { qui: 'Lucía', es: 'Tengo diecisiete. ¿Te gusta dibujar?', fr: 'J\'en ai dix-sept. Tu aimes dessiner ?' },
        { qui: 'Hugo', es: '¡Sí, me encanta! Estudio diseño y artes aplicadas.', fr: 'Oui, j\'adore ! J\'étudie le design et les arts appliqués.' },
        { qui: 'Lucía', es: '¡Qué guay! Yo también. Hasta luego, Hugo.', fr: 'Trop bien ! Moi aussi. À plus tard, Hugo.' },
        { qui: 'Hugo', es: '¡Adiós, Lucía!', fr: 'Au revoir, Lucía !' }
      ],
      questions: [
        { q: '¿Cómo se llama el chico?', fr: 'Comment s\'appelle le garçon ?', choix: ['Lucía', 'Hugo', 'Sevilla'], ok: 1 },
        { q: '¿De dónde es Lucía?', fr: 'D\'où est Lucía ?', choix: ['De Lyon', 'De Madrid', 'De Sevilla'], ok: 2 },
        { q: '¿Cuántos años tiene Hugo?', fr: 'Quel âge a Hugo ?', choix: ['16', '17', '6'], ok: 0, expl: 'Dieciséis = 16. Diecisiete = 17.' },
        { q: '« ¡Encantada! » veut dire…', choix: ['Enchantée !', 'Au revoir !', 'Bonne nuit !'], ok: 0, expl: 'Un garçon dit « encantado », une fille dit « encantada ».' },
        { q: '¿Qué estudia Hugo?', fr: 'Qu\'est-ce qu\'Hugo étudie ?', choix: ['Matemáticas', 'Diseño y artes aplicadas', 'Música'], ok: 1 }
      ]
    },
    /* 5 ------------------------------------------------------------------ */
    {
      id: 'presentarse', type: 'lecon', titre: 'Se présenter : trois verbes',
      consigne: 'Trois verbes suffisent pour te présenter. Écoute les exemples et lis le petit mémo.',
      html: '<table class="conj"><thead><tr><th></th><th>s\'appeler</th><th>être</th><th>avoir</th></tr></thead><tbody>' +
        '<tr><td>yo (je)</td><td>me llamo</td><td>soy</td><td>tengo</td></tr>' +
        '<tr><td>tú (tu)</td><td>te llamas</td><td>eres</td><td>tienes</td></tr>' +
        '<tr><td>él, ella (il, elle)</td><td>se llama</td><td>es</td><td>tiene</td></tr></tbody></table>' +
        '<p class="memo">En espagnol, on ne met presque jamais le pronom sujet : <b>soy</b> suffit pour dire « je suis ». On dit <b>tengo 16 años</b> : l\'âge se dit avec le verbe <i>avoir</i>, comme en français.</p>' +
        '<p class="memo">Les questions et les exclamations ont un signe à l\'envers au début : <b>¿</b>…<b>?</b> et <b>¡</b>…<b>!</b></p>',
      blocs: [
        { titre: 'Questions', ex: ['¿Cómo te llamas?', '¿De dónde eres?', '¿Cuántos años tienes?'] },
        { titre: 'Réponses', ex: ['Me llamo Inés.', 'Soy de Francia, de Lyon.', 'Tengo quince años.'] }
      ]
    },
    /* 6 ------------------------------------------------------------------ */
    {
      id: 'ordenar', type: 'ordre', titre: 'Remettre les mots dans l\'ordre',
      consigne: 'Touche les mots dans le bon ordre pour reconstruire la phrase. Touche un mot placé pour le retirer.',
      phrases: [
        { es: 'Me llamo Hugo', fr: 'Je m\'appelle Hugo' },
        { es: 'Tengo dieciséis años', fr: 'J\'ai seize ans' },
        { es: '¿Cómo te llamas?', fr: 'Comment tu t\'appelles ?' },
        { es: 'Soy de Lyon, en Francia', fr: 'Je suis de Lyon, en France' },
        { es: '¿Cuántos años tienes?', fr: 'Quel âge as-tu ?' },
        { es: 'Me encanta dibujar', fr: 'J\'adore dessiner' }
      ]
    },
    /* 7 ------------------------------------------------------------------ */
    {
      id: 'numeros', type: 'cartes', titre: 'Compter de 0 à 20 : los números',
      consigne: 'Écoute chaque nombre. Remarque : de 16 à 19, on dit « dix et six », collé : dieciséis.',
      items: [
        { es: 'cero', fr: '0', chiffre: '0' }, { es: 'uno', fr: '1', chiffre: '1' }, { es: 'dos', fr: '2', chiffre: '2' },
        { es: 'tres', fr: '3', chiffre: '3' }, { es: 'cuatro', fr: '4', chiffre: '4' }, { es: 'cinco', fr: '5', chiffre: '5' },
        { es: 'seis', fr: '6', chiffre: '6' }, { es: 'siete', fr: '7', chiffre: '7' }, { es: 'ocho', fr: '8', chiffre: '8' },
        { es: 'nueve', fr: '9', chiffre: '9' }, { es: 'diez', fr: '10', chiffre: '10' }, { es: 'once', fr: '11', chiffre: '11' },
        { es: 'doce', fr: '12', chiffre: '12' }, { es: 'trece', fr: '13', chiffre: '13' }, { es: 'catorce', fr: '14', chiffre: '14' },
        { es: 'quince', fr: '15', chiffre: '15' }, { es: 'dieciséis', fr: '16', chiffre: '16' }, { es: 'diecisiete', fr: '17', chiffre: '17' },
        { es: 'dieciocho', fr: '18', chiffre: '18' }, { es: 'diecinueve', fr: '19', chiffre: '19' }, { es: 'veinte', fr: '20', chiffre: '20' }
      ]
    },
    /* 8 ------------------------------------------------------------------ */
    {
      id: 'numeros-oir', type: 'ecoute', titre: 'Écouter : quel nombre ?',
      consigne: 'Touche « Écouter », puis choisis le nombre que tu entends.',
      source: 'numeros', nombre: 10
    },
    /* 9 ------------------------------------------------------------------ */
    {
      id: 'colores', type: 'cartes', titre: 'Les couleurs : los colores',
      consigne: 'Écoute chaque couleur. Celles qui finissent par -o changent au féminin : un lápiz rojo, una goma roja.',
      items: [
        { es: 'rojo', fr: 'rouge', couleur: '#d7263d', note: 'roja' },
        { es: 'azul', fr: 'bleu', couleur: '#1f4fd1' },
        { es: 'amarillo', fr: 'jaune', couleur: '#f6c90e', note: 'amarilla' },
        { es: 'verde', fr: 'vert', couleur: '#2f9e44' },
        { es: 'naranja', fr: 'orange', couleur: '#f08c00' },
        { es: 'morado', fr: 'violet', couleur: '#7b3fb5', note: 'morada' },
        { es: 'rosa', fr: 'rose', couleur: '#f2a1c1' },
        { es: 'marrón', fr: 'marron', couleur: '#8a5a2b' },
        { es: 'negro', fr: 'noir', couleur: '#1b1b1b', note: 'negra' },
        { es: 'blanco', fr: 'blanc', couleur: '#ffffff', note: 'blanca' },
        { es: 'gris', fr: 'gris', couleur: '#9aa0a6' }
      ]
    },
    /* 10 ----------------------------------------------------------------- */
    {
      id: 'colores-oir', type: 'ecoute', titre: 'Écouter : quelle couleur ?',
      consigne: 'Touche « Écouter », puis choisis la bonne tache de couleur.',
      source: 'colores', nombre: 8
    },
    /* 11 ----------------------------------------------------------------- */
    {
      id: 'material', type: 'cartes', titre: 'Le matériel d\'arts : el material',
      consigne: 'Écoute chaque mot avec son article. El = masculin, la = féminin, las = féminin pluriel.',
      items: [
        { es: 'el lápiz', fr: 'le crayon', svg: 'lapiz' },
        { es: 'el pincel', fr: 'le pinceau', svg: 'pincel' },
        { es: 'la goma', fr: 'la gomme', svg: 'goma' },
        { es: 'la regla', fr: 'la règle', svg: 'regla' },
        { es: 'las tijeras', fr: 'les ciseaux', svg: 'tijeras' },
        { es: 'el cuaderno', fr: 'le cahier', svg: 'cuaderno' },
        { es: 'el libro', fr: 'le livre', svg: 'libro' },
        { es: 'la mochila', fr: 'le sac à dos', svg: 'mochila' },
        { es: 'el estuche', fr: 'la trousse', svg: 'estuche' },
        { es: 'el rotulador', fr: 'le feutre', svg: 'rotulador' },
        { es: 'la hoja', fr: 'la feuille', svg: 'hoja' },
        { es: 'la pintura', fr: 'la peinture', svg: 'pintura' }
      ]
    },
    /* 12 ----------------------------------------------------------------- */
    {
      id: 'material-asociar', type: 'association', titre: 'Associer : mots et dessins',
      consigne: 'Touche un mot, puis le dessin qui va avec. Il y a deux manches.',
      source: 'material'
    },
    /* 13 ----------------------------------------------------------------- */
    {
      id: 'material-oir', type: 'ecoute', titre: 'Écouter : quel objet ?',
      consigne: 'Touche « Écouter », puis choisis le bon dessin.',
      source: 'material', nombre: 8
    },
    /* 14 ----------------------------------------------------------------- */
    {
      id: 'articulos', type: 'lecon', titre: 'Masculin, féminin, pluriel',
      consigne: 'Le genre d\'un mot n\'est pas toujours le même qu\'en français. Lis le mémo, puis passe au quiz.',
      html: '<table class="conj"><thead><tr><th></th><th>masculin</th><th>féminin</th></tr></thead><tbody>' +
        '<tr><td>le, la</td><td>el</td><td>la</td></tr>' +
        '<tr><td>les</td><td>los</td><td>las</td></tr>' +
        '<tr><td>un, une</td><td>un</td><td>una</td></tr></tbody></table>' +
        '<p class="memo">Les mots en <b>-o</b> sont souvent masculins (el libro), les mots en <b>-a</b> souvent féminins (la mochila).</p>' +
        '<p class="memo">Pluriel : on ajoute <b>-s</b> après une voyelle (los libros), <b>-es</b> après une consonne (los pinceles). Attention : <b>el lápiz → los lápices</b>, le z devient c.</p>' +
        '<p class="memo">Pièges : <b>la regla</b> (la règle), mais <b>el estuche</b> (la trousse), <b>el rotulador</b> (le feutre).</p>',
      blocs: [
        { titre: 'Exemples', ex: ['un pincel, dos pinceles', 'una regla, dos reglas', 'un lápiz, tres lápices'] }
      ]
    },
    /* 15 ----------------------------------------------------------------- */
    {
      id: 'articulos-quiz', type: 'qcm', titre: 'Quiz : el, la, los, las',
      consigne: 'Choisis la bonne réponse. Une explication s\'affiche après chaque question.',
      questions: [
        { q: '… estuche (la trousse)', choix: ['el', 'la'], ok: 0, expl: 'Estuche est masculin : el estuche.' },
        { q: '… regla (la règle)', choix: ['el', 'la'], ok: 1, expl: 'La regla, comme en français.' },
        { q: '… tijeras (les ciseaux)', choix: ['los', 'las'], ok: 1, expl: 'Tijeras est féminin pluriel : las tijeras.' },
        { q: 'Le pluriel de « el lápiz » est…', choix: ['los lápizes', 'los lápices', 'los lápiz'], ok: 1, expl: 'Le z devient c devant -es : lápices.' },
        { q: '« Una goma … » (une gomme rouge)', choix: ['rojo', 'roja', 'rojos'], ok: 1, expl: 'Goma est féminin, la couleur s\'accorde : roja.' },
        { q: '« Dos pinceles … » (deux pinceaux bleus)', choix: ['azul', 'azules', 'azulas'], ok: 1, expl: 'Azul finit par une consonne : on ajoute -es.' },
        { q: '… rotulador verde (un feutre vert)', choix: ['un', 'una'], ok: 0, expl: 'Rotulador est masculin : un rotulador.' },
        { q: 'Comment dit-on « les cahiers » ?', choix: ['las cuadernos', 'los cuadernos', 'los cuadernes'], ok: 1, expl: 'Cuaderno (masculin, en -o) : los cuadernos.' }
      ]
    },
    /* 16 ----------------------------------------------------------------- */
    {
      id: 'bilan', type: 'qcm', final: true, titre: 'Bilan du niveau',
      consigne: 'Douze questions pour valider le niveau. Il faut 70 % pour ouvrir le niveau suivant. Tu peux recommencer autant de fois que tu veux.',
      questions: [
        { q: 'Écoute. Qu\'entends-tu ?', audio: 'Buenas noches', choix: ['Bonjour (le matin)', 'Bonsoir, bonne nuit', 'À plus tard'], ok: 1 },
        { q: 'Écoute. Quel nombre ?', audio: 'catorce', choix: ['4', '14', '40'], ok: 1 },
        { q: 'Écoute. Quel nombre ?', audio: 'doce', choix: ['2', '12', '10'], ok: 1 },
        { q: 'Écoute. Quelle couleur ?', audio: 'amarillo', choix: ['jaune', 'marron', 'violet'], ok: 0 },
        { q: 'Quel dessin correspond à « el pincel » ?', dessins: true, choix: ['lapiz', 'pincel', 'rotulador'], ok: 1 },
        { q: 'Quel dessin correspond à « las tijeras » ?', dessins: true, choix: ['regla', 'estuche', 'tijeras'], ok: 2 },
        { q: 'Pour demander « Comment tu t\'appelles ? »', choix: ['¿Cómo te llamas?', '¿Cómo me llamo?', '¿De dónde eres?'], ok: 0 },
        { q: 'Pour dire « J\'ai 16 ans »', choix: ['Soy dieciséis años.', 'Tengo dieciséis años.', 'Tengo seis años.'], ok: 1, expl: 'L\'âge se dit avec tener : tengo… años.' },
        { q: '« Soy de Lyon » veut dire…', choix: ['Je suis de Lyon.', 'Je vais à Lyon.', 'J\'aime Lyon.'], ok: 0 },
        { q: '« Una hoja … » (une feuille blanche)', choix: ['blanco', 'blanca', 'blancos'], ok: 1 },
        { q: 'Dans « hola », le h…', choix: ['se prononce fort', 'ne se prononce pas', 'se dit comme un j'], ok: 1 },
        { q: 'Quelle phrase est bien écrite ?', choix: ['¡Qué guay!', 'Qué guay!', '!Qué guay¡'], ok: 0, expl: 'On ouvre avec ¡ et on ferme avec !' }
      ]
    }
  ]
};
