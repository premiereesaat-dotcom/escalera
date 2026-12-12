# Escalera · remise à niveau en espagnol

Site statique (HTML, CSS, JavaScript), sans serveur ni compte élève.

.

## Les fichiers
- `index.html` : la page ; chaque niveau a sa propre adresse (`#debutant-1`, `#debutant-1-act-3`…).
- `style.css` : la mise en page.
- `app.js` : le fonctionnement (jeux, quiz, son, progression).
- `plan.js` : la liste des sept niveaux.
- `positionnement.js` : les questions du test de positionnement (3 par niveau).
- `svg.js` : les dessins au trait, écrits à la main en SVG.
- `niveau-debutant-1.js` : le contenu du niveau Débutant 1. Les niveaux suivants s'appelleront `niveau-debutant-2.js`, `niveau-debutant-3.js`, etc.

La progression est enregistrée dans le navigateur de chaque élève (localStorage). Le son utilise la synthèse vocale du navigateur (espagnol d'Espagne en priorité). Il ne démarre qu'après un clic.

## Ajouter les niveaux suivants
Chaque nouveau niveau est **un seul fichier**, par exemple `niveau-debutant-2.js`.
1. Dans le dépôt GitHub : « Add file » → « Upload files ».
2. Dépose le nouveau fichier, puis clique sur « Commit changes ».
3. C'est tout : le niveau apparaît sur l'accueil. Ne touche pas aux autres fichiers. La progression des élèves est conservée.

Si une mise à jour demande de remplacer un autre fichier, elle le dira clairement. Pour remplacer un fichier, dépose simplement la nouvelle version avec le même nom : GitHub écrase l'ancienne.
