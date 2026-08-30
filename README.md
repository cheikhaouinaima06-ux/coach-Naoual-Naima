# Site de Naoual Naima — coach sportive à Casablanca

Site vitrine en une seule page (accueil, à propos, spécialités, contact).
Aucun logiciel à installer, aucune compilation : ce sont de simples fichiers
HTML, CSS et JavaScript, prêts à être déposés sur Netlify.

---

## 1. Le contenu du dossier

```
index.html          la page du site (structure et textes fixes)
css/style.css       toute la mise en forme (couleurs, tailles, espacements)
js/data.js          ⭐ LE FICHIER À MODIFIER : tarifs, coordonnées, témoignages…
js/app.js           le fonctionnement du site (navigation, menu, formulaire)
images/             les photos
favicon.svg / .png  la petite icône affichée dans l'onglet du navigateur
netlify.toml        réglages techniques pour Netlify
CREDITS.md          provenance et licence des photos
robots.txt          autorisation d'indexation par les moteurs de recherche
```

---

## 2. Modifier les textes et les tarifs

Presque tout le contenu modifiable se trouve dans **un seul fichier :
`js/data.js`**. Ouvrez-le avec un éditeur de texte simple
(Bloc-notes sur Windows, TextEdit sur Mac, ou l'éditeur en ligne de Netlify).

Vous y trouverez, dans l'ordre :

| Section du fichier | Ce qu'elle contient |
|---|---|
| `contact` | e-mail et téléphone (une seule ligne chacun), zone desservie, horaires, Instagram |
| `chiffres` | le bandeau « 12 ans / 300+ / 5 / 40 km » de l'accueil |
| `encart` | le chiffre affiché dans la pastille posée sur la photo d'accueil |
| `services` | les 5 spécialités : titres, descriptions, **tarifs**, photos |
| `temoignages` | les avis clients de la page d'accueil |
| `citation` | la phrase du bandeau photo en bas de l'accueil |
| `parcours` | la chronologie de la page « À propos » |
| `certifications` | la liste des formations |
| `principes` | les 3 blocs « Philosophie » |
| `typesSeance` | les choix de la liste déroulante du formulaire |

### Exemple : changer un tarif

Cherchez la ligne :

```js
prix: "450 MAD",
```

et remplacez-la par :

```js
prix: "500 MAD",
```

**Les 3 règles à respecter :**

1. Ne modifiez que le texte **entre les guillemets**.
2. Ne supprimez ni les guillemets `"`, ni la virgule `,` en fin de ligne.
3. Pour une apostrophe, écrivez `’` (apostrophe courbe) et non `'`.
   Exemple : `"l’entraînement"`. C'est aussi plus joli à l'écran.

Si le site s'affiche vide après une modification, c'est presque toujours qu'un
guillemet ou une virgule manque : revenez à la version précédente et
recommencez ligne par ligne.

### Changer l'e-mail ou le téléphone : une seule ligne à chaque fois

Les coordonnées actuellement en place sont **nouna.cheikhaoui@gmail.com** et
**06 76 99 68 12**.

**L'e-mail ne s'écrit qu'une fois**, tout en haut de la section `contact` :

```js
email: "nouna.cheikhaoui@gmail.com",
```

Cette seule ligne alimente l'adresse affichée sur la page Contact, celle du pied
de page et le lien « mailto: » qui ouvre le logiciel de messagerie.

**Le téléphone ne s'écrit qu'une fois lui aussi**, juste en dessous :

```js
telephone: "+212676996812",
```

Écrivez-le **au format international, sans espaces** : `+212`, puis le numéro
sans son zéro initial. Le site en déduit tout seul les trois formes utilisées :

| Forme | Résultat pour `+212676996812` | Où elle apparaît |
|---|---|---|
| Affichage | `06 76 99 68 12` | page Contact et pied de page |
| Lien d'appel | `tel:+212676996812` | clic sur le numéro |
| Lien WhatsApp | `https://wa.me/212676996812` | bouton « WhatsApp » |

Vous n'avez donc **jamais deux endroits à modifier** : changez la ligne
`telephone`, et l'affichage, le bouton d'appel et WhatsApp suivent
automatiquement.

> **Pour aller au bout.** Ces deux coordonnées figurent aussi dans `index.html`,
> dans le bloc « Données structurées » et dans le message de repli affiché quand
> JavaScript est désactivé. Le site corrige ces copies tout seul à l'affichage,
> donc les visiteurs voient toujours la bonne information. Si vous voulez qu'elles
> soient également justes pour les moteurs de recherche, ouvrez `index.html` et
> mettez à jour les lignes `"email"`, `"telephone"` (vers la ligne 58) et le bloc
> `<noscript>` (vers la ligne 100).

Les tarifs, les chiffres (300+ clients, 12 ans) et les témoignages sont repris
de la maquette : vérifiez-les également.

### Modifier un texte qui n'est pas dans `data.js`

Les grands titres (« Le mouvement, avec exigence et bienveillance. »,
« Douze ans à faire bouger Casablanca. »…) sont écrits directement dans
`index.html`. Ouvrez le fichier, utilisez la fonction « Rechercher » de votre
éditeur pour trouver la phrase, et remplacez-la sur place.

---

## 3. Remplacer une photo

Chaque photo existe en **deux versions** dans le dossier `images/` : un fichier
`.webp` (léger, utilisé par les navigateurs récents) et un fichier `.jpg`
(secours). **Remplacez toujours les deux**, avec exactement les mêmes noms.

| Emplacement | Nom du fichier | Format à respecter |
|---|---|---|
| Accueil — portrait principal | `portrait-naoual` | 1200 × 1500 px (4/5) |
| Accueil — section « La méthode » | `coaching-exterieur` | 1200 × 1600 px (3/4) |
| Accueil — bandeau de citation | `bandeau-halteres` | 1600 × 900 px (16/9) |
| À propos — portrait noir & blanc | `portrait-studio` | 1200 × 1600 px (3/4) |
| Spécialité 1 — Running | `specialite-running` | 1600 × 1100 px |
| Spécialité 2 — Musculation | `specialite-musculation` | 1600 × 1100 px |
| Spécialité 3 — Fitness | `specialite-fitness` | 1600 × 1100 px |
| Spécialité 4 — Accompagnement | `specialite-suivi` | 1600 × 1100 px |
| Spécialité 5 — Nutrition | `specialite-nutrition` | 1600 × 1100 px |
| Contact — bandeau « zone desservie » | `coureuse-aube` | 1600 × 500 px |
| Partage sur les réseaux sociaux | `og-image` | 1200 × 630 px (JPG seul) |

**Marche à suivre :**

1. Recadrez votre photo au format indiqué (Photos sur Mac, Photos sur Windows,
   ou un outil gratuit en ligne comme [squoosh.app](https://squoosh.app)).
2. Sur [squoosh.app](https://squoosh.app), exportez-la deux fois : une fois en
   **WebP** (qualité 75 environ) et une fois en **JPEG** (qualité 80).
3. Renommez les deux fichiers exactement comme dans le tableau
   (par exemple `portrait-naoual.webp` et `portrait-naoual.jpg`).
4. Déposez-les dans le dossier `images/` en écrasant les anciens.

Visez moins de 300 Ko par fichier pour que le site reste rapide.

**Important — la description de la photo.** Pour les photos des spécialités,
pensez à mettre à jour le texte `alt:` correspondant dans `js/data.js` : il est
lu à voix haute par les lecteurs d'écran et utilisé par Google. Pour les autres
photos, ce texte se trouve dans `index.html`, sur la ligne `alt="…"`.

---

## 4. Mettre le site en ligne (Netlify)

### Premier déploiement

1. Créez un compte gratuit sur [netlify.com](https://www.netlify.com).
2. Allez sur [app.netlify.com/drop](https://app.netlify.com/drop).
3. **Glissez-déposez le dossier complet** du site dans la zone indiquée
   (le dossier entier, pas les fichiers un par un).
4. Le site est en ligne en quelques secondes, à une adresse du type
   `nom-aleatoire.netlify.app`.
5. Dans **Site configuration → Change site name**, saisissez **`naoual-naima`**
   pour obtenir l'adresse `naoual-naima.netlify.app` : c'est celle pour laquelle
   le site est configuré (voir « L'adresse du site » plus bas).

### Redéployer après une modification

Retournez sur [app.netlify.com/drop](https://app.netlify.com/drop) (ou, depuis
votre site, onglet **Deploys**) et glissez-déposez à nouveau le dossier complet.
La nouvelle version remplace l'ancienne immédiatement.

> Si vos modifications n'apparaissent pas tout de suite, forcez le
> rafraîchissement du navigateur : `Ctrl + F5` (Windows) ou `Cmd + Maj + R` (Mac).

### Le formulaire de contact

Le formulaire est branché sur **Netlify Forms**, actif automatiquement dès le
premier déploiement — il n'y a rien à configurer.

- Les messages reçus apparaissent dans l'onglet **Forms** de votre site Netlify,
  sous le nom de formulaire **`contact`**.
- Pour être **prévenue par e-mail** à chaque nouveau message :
  **Site configuration → Forms → Form notifications → Add notification →
  Email notification**, puis indiquez votre adresse.
- Un champ piège invisible (« honeypot ») bloque une grande partie des robots
  spammeurs. Le formulaire vérifie aussi, avant l'envoi, que le nom, l'e-mail
  et le message sont bien remplis et que l'adresse e-mail a un format valide.
- Le formulaire ne fonctionne **que sur le site en ligne**. Si vous ouvrez
  `index.html` directement depuis votre ordinateur, l'envoi échouera : c'est
  normal, un message d'erreur proposera alors d'écrire par e-mail.
- L'offre gratuite de Netlify accepte 100 messages par mois.

### L'adresse du site

Le site est configuré pour l'adresse **https://naoual-naima.netlify.app**.
Choisissez donc bien `naoual-naima` dans **Site configuration → Change site
name** : c'est ce qui permet un affichage correct de l'aperçu (titre, texte et
photo) lors des partages sur WhatsApp, Facebook, Instagram et LinkedIn.

Si vous changez d'adresse plus tard — un nom de domaine personnalisé, par
exemple — ouvrez `index.html` et remplacez partout
`https://naoual-naima.netlify.app` par la nouvelle. Elle apparaît à **six
endroits**, tous situés dans les 60 premières lignes du fichier : `canonical`,
`og:url`, `og:image`, `twitter:image`, puis `"url"` et `"image"` dans le bloc
« Données structurées ».

---

## 5. Prévisualiser le site sur votre ordinateur

Vous pouvez ouvrir `index.html` par un double-clic : tout s'affiche
normalement, sauf l'envoi du formulaire (voir ci-dessus).

---

## 6. Détails techniques

- HTML, CSS et JavaScript natifs. **Aucun framework, aucune étape de
  compilation, aucune dépendance à installer.**
- Site en une seule page : la navigation change la section affichée en
  JavaScript, sans rechargement — exactement comme la maquette d'origine.
- Responsive natif : la mise en page s'adapte par media queries CSS, et le menu
  burger apparaît automatiquement en dessous de 860 px de large.
- Animation d'apparition au défilement (`floatIn`, 0,9 s), avec repli : si le
  JavaScript est désactivé ou si le système est réglé sur « animations
  réduites », tous les contenus restent visibles.
- Accessibilité : navigation complète au clavier, focus visible, lien
  d'évitement, `aria-label` sur le menu burger, textes alternatifs sur toutes
  les images, contrastes conformes sur le texte principal.
- Référencement : titre et description en français orientés « coach sportive
  Casablanca », balises Open Graph et Twitter Card, données structurées JSON-LD
  de type `HealthAndBeautyBusiness` avec zone desservie (Casablanca, rayon 40 km).
- Provenance et licence des photos : voir `CREDITS.md`.
