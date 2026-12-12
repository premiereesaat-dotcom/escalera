# Escalera · remise à niveau en espagnol

Site statique (HTML, CSS, JavaScript), sans serveur ni compte élève.
Tous les fichiers sont à la racine : il n'y a aucun dossier.

## Mettre en ligne sur GitHub Pages
1. Sur l'ordinateur, **dézippe** le fichier zip (clic droit, « Extraire tout »). Ne dépose jamais le zip lui-même sur GitHub.
2. Crée un dépôt sur GitHub (par exemple `espagnol`), puis « Add file » → « Upload files ».
3. Sélectionne tous les fichiers extraits (index.html, style.css, app.js…) et glisse-les ensemble dans la fenêtre. Clique sur « Commit changes ».
4. Dans le dépôt : Settings → Pages → Source « Deploy from a branch », branche `main`, dossier `/ (root)`. Enregistre.
5. Après une ou deux minutes, le site est à l'adresse `https://<ton-identifiant>.github.io/espagnol/`.

## Les fichiers
- `index.html` : la page ; chaque niveau a sa propre adresse (`#debutant-1`, `#debutant-1-act-3`…).
- `style.css` : la mise en page.
- `app.js` : le fonctionnement (jeux, quiz, son, progression).
- `plan.js` : la liste des sept niveaux.
- `positionnement.js` : les questions du test de positionnement (3 par niveau).
- `svg.js` : les dessins au trait, écrits à la main en SVG.
- `niveau-debutant-1.js`, `niveau-debutant-2.js`, `niveau-debutant-3.js`, `niveau-intermediaire-1.js`, `niveau-intermediaire-2.js`, `niveau-bac-1.js`, `niveau-bac-2.js` : le contenu des sept niveaux (un fichier par niveau, avec ses propres dessins).

La progression est enregistrée dans le navigateur de chaque élève (localStorage). Le son utilise la synthèse vocale du navigateur (espagnol d'Espagne en priorité). Il ne démarre qu'après un clic.

## Ajouter les niveaux suivants
Chaque nouveau niveau est **un seul fichier**, par exemple `niveau-debutant-2.js`.
1. Dans le dépôt GitHub : « Add file » → « Upload files ».
2. Dépose le nouveau fichier, puis clique sur « Commit changes ».
3. C'est tout : le niveau apparaît sur l'accueil. Ne touche pas aux autres fichiers. La progression des élèves est conservée.

Si une mise à jour demande de remplacer un autre fichier, elle le dira clairement. Pour remplacer un fichier, dépose simplement la nouvelle version avec le même nom : GitHub écrase l'ancienne.

## Historique des mises à jour
- Les sept niveaux sont en ligne.
- Petite retouche de lisibilité des dialogues : remplacer `style.css`.
