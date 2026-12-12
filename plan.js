/* Le plan du parcours : un niveau = une marche de l'escalier.
   Un niveau s'ouvre tout seul dès que son fichier niveau-<id>.js est en ligne. */
window.PLAN = [
  {
    id: 'debutant-1', court: 'D1', titre: 'Débutant 1', es: '¡Hola!', cecrl: 'A1',
    repere: 'Collège, début de l\'espagnol (5e)',
    axe: 'Personnes et personnages',
    resume: 'Saluer, se présenter, compter jusqu\'à 20, les couleurs et le matériel d\'arts plastiques. Bien prononcer.'
  },
  {
    id: 'debutant-2', court: 'D2', titre: 'Débutant 2', es: 'Mi gente, mis días', cecrl: 'A1',
    repere: 'Collège (5e)',
    axe: 'Le quotidien : lieux, rythmes, saisons',
    resume: 'La famille, se décrire (ser), les jours, les mois, l\'heure, le présent des verbes en -ar, -er, -ir, me gusta.'
  },
  {
    id: 'debutant-3', court: 'D3', titre: 'Débutant 3', es: 'Mi barrio', cecrl: 'A1+',
    repere: 'Collège (4e)',
    axe: 'Villes, villages, quartiers',
    resume: 'La ville, s\'orienter, faire des achats, manger. Estar et hay, les verbes irréguliers, ir a + infinitif.'
  },
  {
    id: 'intermediaire-1', court: 'I1', titre: 'Intermédiaire 1', es: 'De viaje', cecrl: 'A2',
    repere: 'Fin de collège (3e)',
    axe: 'Voyages et exploration, le Mexique, l\'Andalousie',
    resume: 'Raconter un voyage au passé (passé simple espagnol), comparer, se repérer dans le monde hispanique.'
  },
  {
    id: 'intermediaire-2', court: 'I2', titre: 'Intermédiaire 2', es: 'Arte y emociones', cecrl: 'A2+',
    repere: 'Seconde',
    axe: 'Représentation de soi, Créer et recréer',
    resume: 'L\'imparfait et les souvenirs, exprimer ses émotions, décrire une œuvre (Frida Kahlo, Picasso, Gaudí), donner son avis.'
  },
  {
    id: 'bac-1', court: 'B1', titre: 'Vers le bac 1', es: 'Arte y poder', cecrl: 'B1',
    repere: 'Première',
    axe: 'Art et pouvoir, Identités et échanges, l\'espace andin',
    resume: 'Le subjonctif présent, conseiller, réagir. Muralisme, Guernica. Comprendre un document et le présenter à l\'oral.'
  },
  {
    id: 'bac-2', court: 'B2', titre: 'Vers le bac 2', es: 'Miradas', cecrl: 'B1+ / B2',
    repere: 'Terminale',
    axe: 'Fictions et réalités, Citoyenneté et mondes virtuels, Métissages',
    resume: 'Faire des hypothèses, rapporter des paroles, argumenter. Entraînement aux évaluations et à l\'oral (ETLV, projet de design).'
  }
];
