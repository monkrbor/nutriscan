<div align="center">

<img src="icon-192.png" width="96" alt="Icône de NutriScan" />

# NutriScan

**Le compteur de calories gratuit : scan de code-barres, programme de sport et idées de repas.**

Gratuit, sans pub, code ouvert. En français, en anglais et en arabe. Sur iPhone, Android et ordinateur.

### [Ouvrir l'app](https://monkrbor.github.io/nutriscan/) · [L'installer sur mon téléphone](https://monkrbor.github.io/nutriscan/installer.html)

</div>

<p align="center">
  <img src="docs/images/journal.png" width="30%" alt="Journal du jour : calories restantes et repas" />
  <img src="docs/images/produit.png" width="30%" alt="Fiche d'un produit scanné, avec ses avertissements" />
  <img src="docs/images/sombre.png" width="30%" alt="Journal en mode sombre" />
</p>

## Sommaire

- [Ce que fait l'app](#ce-que-fait-lapp)
- [Gratuit et indépendant](#gratuit-et-indépendant)
- [Installer sur son téléphone](#installer-sur-son-téléphone)
- [Bien démarrer](#bien-démarrer)
- [Comment utiliser chaque écran](#comment-utiliser-chaque-écran)
- [L'app en images](#lapp-en-images)
- [Problèmes fréquents et questions](#problèmes-fréquents-et-questions)
- [Vie privée](#vie-privée)
- [Pour les développeurs](#pour-les-développeurs) : [lancer en local](#lancer-en-local), [héberger sa version](#héberger-sa-propre-version), [ajouter une fonctionnalité](#ajouter-une-fonctionnalité), [problèmes fréquents](#problèmes-fréquents-en-développement)

## Ce que fait l'app

- **Scanner un produit.** Vise le code-barres avec la caméra : calories, protéines, glucides, lipides et Nutri-Score s'affichent. Des millions de produits viennent d'[Open Food Facts](https://world.openfoodfacts.org).
- **Compter ses calories.** Un cercle montre ce qu'il reste pour la journée. Les objectifs sont calculés selon ton âge, ta taille, ton poids et ton but (perdre, garder ou prendre du poids).
- **Lire les ingrédients pour toi.** Chaque produit scanné affiche des avertissements neutres : porc, gélatine, alcool, sang, additifs, huile de palme, allergènes. Tu choisis lesquels voir. Plus de 290 additifs E sont expliqués.
- **Un programme de sport sur mesure.** Cinq questions (but, lieu, matériel, jours, niveau), puis une séance guidée : séries, charges, minuteur de repos. 220 exercices animés avec une silhouette neutre.
- **Des idées de repas.** 233 recettes adaptées à tes calories, un menu de 7 jours et la liste de courses qui va avec.
- **Ses progrès.** Courbe de poids, calories sur 7 ou 30 jours, macros moyennes, régularité.
- **De la motivation.** 31 badges, des niveaux, un défi par semaine et un bilan chaque lundi.
- **Des rappels.** Repas oubliés, eau, pesée, jours de sport, bilan de la semaine.
- **Hors connexion.** Le journal, le scan, les aliments courants et les progrès marchent sans internet. Tout se synchronise au retour du réseau.
- **Trois langues.** Français, English et العربية (écrit de droite à gauche).

## Gratuit et indépendant

- **Gratuit pour de vrai** : pas d'abonnement, pas de version payante, pas de publicité.
- **Tes données ne sont ni vendues ni partagées.** Les statistiques d'utilisation sont facultatives et refusables au premier lancement.
- **Base de données en Europe** ([Supabase](https://supabase.com)). Le site est servi par GitHub Pages.
- **Le code est ouvert** : tout est dans ce dépôt. Chacun peut lire comment l'app fonctionne et héberger sa propre version, avec sa propre base, sans dépendre de personne (voir [Héberger sa propre version](#héberger-sa-propre-version)).
- **Tu gardes le contrôle** : Profil → Sauvegarder mes données télécharge tout. Profil → Supprimer mon compte efface tout, sauvegardes comprises.

## Installer sur son téléphone

Pas besoin de l'App Store ni du Play Store. La page **[monkrbor.github.io/nutriscan/installer.html](https://monkrbor.github.io/nutriscan/installer.html)** détecte ton téléphone et montre les bonnes étapes.

<p align="center"><img src="docs/images/qr-installer.svg" width="160" alt="Code QR vers la page d'installation" /><br/><sub>Sur ordinateur ? Vise ce code avec l'appareil photo du téléphone.</sub></p>

### iPhone et iPad

1. Ouvre **[monkrbor.github.io/nutriscan](https://monkrbor.github.io/nutriscan/)** dans **Safari**, l'appli avec la boussole bleue. Pas Chrome, pas Instagram, pas TikTok.
2. Touche le bouton **Partager** en bas de l'écran : le carré avec une flèche vers le haut. Sur iPad, il est en haut à droite.
3. Fais défiler et choisis **Sur l'écran d'accueil**, puis **Ajouter**.
4. Ferme Safari. Ouvre NutriScan avec sa **nouvelle icône verte**.

> [!IMPORTANT]
> Sur iPhone, ouvre toujours l'app depuis son icône. C'est obligatoire pour recevoir les rappels (iOS 16.4 ou plus récent).

### Android

**Avec le fichier APK** (une vraie appli dans la liste des applis) :

1. Sur ton téléphone, télécharge **[NutriScan.apk](https://github.com/monkrbor/nutriscan/releases/latest/download/NutriScan.apk)**. Si Chrome dit « Ce type de fichier peut être dangereux », touche **Télécharger quand même**.
2. Touche **Ouvrir** à la fin du téléchargement.
3. Android bloque les « applis inconnues » : touche **Paramètres**, active **Autoriser cette source**, puis reviens.
4. Touche **Installer**. Si Play Protect affiche un message : **Plus de détails** → **Installer quand même**.
5. Touche **Ouvrir**.

**Ou sans fichier, avec Chrome** : ouvre le lien de l'app dans **Chrome**, touche le menu **⋮** en haut à droite, puis **Installer l'application** (ou **Ajouter à l'écran d'accueil**).

> [!NOTE]
> Ces avertissements sont normaux pour une appli qui ne vient pas du Play Store. L'APK ouvre simplement NutriScan en plein écran avec Chrome.

### Ordinateur

Ouvre [monkrbor.github.io/nutriscan](https://monkrbor.github.io/nutriscan/) dans ton navigateur. Dans Chrome ou Edge, une icône d'installation apparaît à droite de la barre d'adresse.

## Bien démarrer

1. **Crée ton compte** : « Créer un compte avec mon e-mail » ou « Continuer avec Google ». Coche la case des conditions. La case des statistiques est facultative.
2. **Réponds aux questions** : prénom, objectif, sexe, âge, taille, poids, poids visé, activité. L'app calcule tes calories et tes protéines du jour. Tu pourras les changer dans Profil.
3. **Note ton premier aliment** : touche le **gros bouton rond** en bas pour scanner un code-barres, ou le **+** d'un repas pour chercher « pomme », « riz », « poulet »…
4. **Regarde le cercle vert** du Journal : il montre les calories qu'il te reste.
5. **Active les rappels** : Profil → Rappels → **Activer**, puis **Tester**. Une notification doit arriver en quelques secondes.

## Comment utiliser chaque écran

La barre du bas donne accès à cinq écrans. Le bouton rond du milieu ouvre le scanner.

| Écran | À quoi il sert | Gestes utiles |
|---|---|---|
| **Journal** | Les repas du jour, l'eau, les activités | Touche un aliment pour changer la quantité. **···** sur un repas : « Reprendre le repas d'hier » ou « Vider ce repas ». Les flèches de la semaine changent de jour. |
| **Scanner** (bouton rond) | Lire un code-barres | Vise le code à 15–20 cm, bien à plat. Pas de lumière ? Touche la lampe. Code abîmé ? Touche **Taper le code**. |
| **Repas** | Idées de plats et menu de la semaine | « Dire ce que j'aime » une fois, puis **Créer mon menu de la semaine**. La liste de courses se coche au magasin. |
| **Sport** | Ton programme et tes séances | **Créer mon programme**, puis **Démarrer la séance**. Coche chaque série ; le minuteur de repos démarre tout seul. |
| **Profil** | Objectifs, rappels, langue, thème, avertissements, compte | Tout se règle ici, y compris la langue (Français, English, العربية) et le mode sombre. |

**Le graphique** (icône en haut du Journal) ouvre l'écran **Progrès** : poids, calories, macros, badges et bilan de la semaine.

**Le produit n'est pas trouvé ?** Touche **Créer ce produit** : recopie les valeurs pour 100 g de l'emballage. La prochaine fois, le code sera reconnu.

## L'app en images

| Accueil | Recette |
|:---:|:---:|
| <img src="docs/images/accueil.png" width="280" alt="Écran d'accueil et de connexion" /> | <img src="docs/images/recette.png" width="280" alt="Fiche d'une recette avec ses ingrédients" /> |
| Un compte gratuit, puis quelques questions. | Les quantités suivent le nombre de personnes. |

| Progrès | Séance guidée |
|:---:|:---:|
| <img src="docs/images/progres.png" width="280" alt="Écran des progrès : calories et poids" /> | <img src="docs/images/seance.png" width="280" alt="Séance de sport guidée avec une silhouette animée" /> |
| Calories de la semaine, macros, courbe de poids. | Une silhouette montre le mouvement. |

| Programme de sport | En arabe |
|:---:|:---:|
| <img src="docs/images/sport.png" width="280" alt="Programme de sport sur mesure" /> | <img src="docs/images/arabe.png" width="280" alt="Journal en arabe, de droite à gauche" /> |
| La séance du jour et tout le programme. | Toute l'app se lit de droite à gauche. |

_Les aliments et les poids visibles sur ces images sont des exemples._

## Problèmes fréquents et questions

**J'ai oublié mon mot de passe.**
Sur l'écran de connexion, touche **Mot de passe oublié ?**, écris ton e-mail, puis ouvre le lien reçu par e-mail (regarde aussi dans les spams).

**L'app dit « E-mail ou mot de passe incorrect ».**
Vérifie l'e-mail, sans espace à la fin. Si tu t'étais inscrit avec **Continuer avec Google**, reconnecte-toi avec ce bouton : ce compte n'a pas de mot de passe.

**La caméra ne s'ouvre pas ou reste noire.**
- Le message dit « accès refusé » : autorise la caméra pour ce site dans les réglages du navigateur (iPhone : Réglages → Safari → Appareil photo).
- Une autre appli utilise la caméra (appel vidéo, Snapchat…) : ferme-la et réessaie.
- Tu as ouvert le lien depuis Instagram, TikTok ou Messenger : ouvre-le plutôt dans Safari ou Chrome.
- Dans tous les cas, **Taper le code** marche toujours.

**Le scanner ne lit pas le code.**
Recule le téléphone à 15–20 cm, garde le code bien à plat et éclairé, ou touche la lampe. Sinon, touche **Taper le code** et recopie les chiffres sous les barres.

**Je ne reçois pas de rappel.**
Profil → Rappels → **Tester**. Si rien n'arrive, autorise les notifications de NutriScan dans les réglages du téléphone. Sur iPhone, ouvre l'app depuis son icône, pas depuis Safari.

**Le produit scanné est « inconnu ».**
Il n'est pas encore dans Open Food Facts. Touche **Créer ce produit** et recopie les valeurs de l'étiquette (calories, protéines, glucides, lipides pour 100 g). L'app le reconnaîtra à chaque prochain scan.

**L'app affiche « Erreur de sauvegarde » ou « Hors ligne ».**
Rien n'est perdu : tes données restent sur le téléphone. Dès que le réseau revient, l'app sauvegarde toute seule. Tu peux forcer avec Profil → **Sauvegarder maintenant**.

**Je ne vois pas la nouvelle version de l'app.**
Ferme complètement l'app (balaye-la hors de l'écran des applis récentes), puis rouvre-la. La version est écrite tout en bas du Profil.

**Sur iPhone, je ne trouve pas « Sur l'écran d'accueil ».**
Tu n'es pas dans Safari. Copie le lien, ouvre Safari, colle-le, puis recommence. Dans le menu Partager, fais défiler la liste vers le bas : l'option est plus bas.

**Est-ce que ça marche sans internet ?**
Oui pour le journal, le scan des produits déjà vus, les aliments courants et les progrès. Un produit jamais vu scanné hors ligne est ajouté, puis complété au retour du réseau.

**Comment retrouver mes données sur un nouveau téléphone ?**
Installe l'app et connecte-toi avec le même compte. Tout revient.

**Que veulent dire les avertissements rouges et orange ?**
Rouge : le produit contient cet ingrédient (par exemple porc, gélatine, alcool, même en trace). Orange : à vérifier (origine non précisée, additif à limiter, allergène, traces). L'app lit la liste d'ingrédients : elle peut être incomplète, vérifie toujours l'emballage. Profil → Avertissements choisit ce qui s'affiche.

**Android dit « Application non installée ».**
Une ancienne version est déjà là. Désinstalle NutriScan, puis réinstalle-la. Tes données sont sur ton compte : rien n'est perdu.

**Comment changer de langue ?**
Profil → Langue, ou en bas de l'écran d'accueil.

**Comment supprimer mon compte ?**
Profil → **Supprimer mon compte**. Tout est effacé, sauvegardes comprises.

**J'ai trouvé un bug ou j'ai une idée.**
Profil → À propos et confidentialité → **Contacter l'équipe / Suggestion**. Ou par e-mail : nutriscan-support@googlegroups.com.

## Vie privée

- Un compte gratuit est nécessaire. Tes données (repas, poids, objectifs, réglages) sont sur ton téléphone et sauvegardées sur ton compte, dans une base en Europe.
- **Ces données ne sont pas chiffrées de bout en bout** : l'administrateur de l'app peut techniquement les voir, uniquement pour gérer les sauvegardes et aider à restaurer un compte.
- Les statistiques et rapports d'erreurs ne sont envoyés que si tu l'acceptes. Tu peux changer d'avis dans Profil → À propos et confidentialité.
- La recherche de produits passe par Open Food Facts. Les photos de recettes viennent de Pexels.
- Détails : [politique de confidentialité](https://monkrbor.github.io/nutriscan/confidentialite.html) et [conditions d'utilisation](https://monkrbor.github.io/nutriscan/conditions.html).

---

## Pour les développeurs

### Comment l'app est faite

| Partie | Choix |
|---|---|
| App | HTML, CSS et JavaScript simples, **sans framework et sans étape de construction**. Web-app installable (PWA). |
| Hébergement | GitHub Pages (gratuit) |
| Comptes et sauvegarde | Supabase : connexion e-mail ou Google, base Postgres avec sécurité ligne par ligne (RLS) |
| Produits | API publique d'Open Food Facts, plus 75 aliments courants intégrés |
| Scan | `BarcodeDetector` du navigateur ; sinon [barcode-detector](https://www.npmjs.com/package/barcode-detector) (ZXing) ou [html5-qrcode](https://www.npmjs.com/package/html5-qrcode), chargés à la demande |
| Rappels | Web Push (VAPID) envoyé par une fonction Supabase (`supabase/functions/rappels`), lancée toutes les 15 minutes par `pg_cron` |
| Hors connexion | Service worker (`sw.js`) |
| Langues | Textes écrits en français, traduits à l'affichage par des dictionnaires (`i18n-en.js`, `i18n-ar.js`) |
| Android | Petite appli Trusted Web Activity (`android/`), construite par GitHub Actions |

```
index.html        Structure de l'app
styles.css        Design, thème clair et sombre, sens de lecture arabe
app.js            Journal, scanner, profil, progrès, synchronisation
cloud.js          Connexion et sauvegarde en ligne (Supabase)
config.js         Adresse et clé publique de Supabase
foods.js          Aliments courants (valeurs pour 100 g)
ingredients.js    Avertissements, végan / végétarien, allergènes
additives.js      Additifs E : rôle, origine, info santé
exercises.js      220 exercices
figure.js         Animation de la silhouette
sport.js          Écran Sport : questionnaire, programme, séance guidée
recipes.js        233 recettes, valeurs calculées par ingrédient
meals.js          Écran Repas : idées, menu de la semaine, courses
motiv.js          Badges, niveaux, défis, bilan de la semaine
rappels.js        Notifications (abonnement et réglages)
i18n.js           Moteur de traduction ; i18n-en.js et i18n-ar.js : dictionnaires
sw.js             Mode hors ligne
admin.html/.js    Panneau d'administration
supabase.sql      Tables et règles de sécurité de la base
supabase/         Fonction « rappels »
tests/           Tests automatiques (node tests/run.js)
android/          Appli Android (APK)
installer.html    Page d'installation pas à pas
```

```mermaid
flowchart LR
  A[App sur le téléphone] -- sauvegarde --> S[(Supabase : base Postgres)]
  A -- code-barres --> O[Open Food Facts]
  S -- toutes les 15 min --> F[Fonction rappels]
  F -- Web Push --> A
  P[Panneau admin] --> S
```

### Lancer en local

Il faut seulement [Python](https://www.python.org) (ou n'importe quel petit serveur web).

```bash
git clone https://github.com/monkrbor/nutriscan.git
cd nutriscan
python3 -m http.server 8000
```

Ouvre **http://localhost:8000**. La caméra demande `localhost` ou une adresse `https`. Pour tester sur ton téléphone, mets l'app en ligne (GitHub Pages) ou utilise un tunnel https.

Sans projet Supabase à toi, l'app locale utilise la base de `config.js`. Pour travailler sans toucher aux vrais comptes, crée ton propre projet (ci-dessous).

### Héberger sa propre version

**1. Le site (GitHub Pages)**

1. Clique sur **Fork** en haut de cette page (il faut un compte GitHub gratuit).
2. Dans ton dépôt : **Settings → Pages → Source : Deploy from a branch**, branche `main`, dossier `/ (root)`.
3. Après une minute, ton app est sur `https://<ton-pseudo>.github.io/nutriscan/`.

**2. La base (Supabase)**

1. Crée un projet gratuit sur [supabase.com](https://supabase.com). Choisis une région en Europe si tu veux garder les données en Europe.
2. **SQL Editor** : colle tout le contenu de `supabase.sql`, puis **Run**. Le script peut être relancé à tout moment : il met la base à jour sans rien effacer.
3. **Authentication → Sign In / Providers → Email** : désactive **Confirm email**.
4. **Authentication → URL Configuration** : mets ton adresse dans **Site URL** et dans **Redirect URLs** (ajoute aussi `…/nutriscan/admin.html`).
5. **Project Settings → API Keys** : copie le **Project URL** et la clé **publishable** dans `config.js`. Jamais la clé `service_role` ou secrète.

> [!CAUTION]
> La clé `service_role` donne tous les droits sur la base. Elle ne doit jamais apparaître dans le code du site.

**3. Les rappels (facultatif)**

1. **Edge Functions → Deploy a new function**, nom `rappels`. Colle le contenu de `supabase/functions/rappels/index.ts`, puis déploie. Avec l'outil en ligne de commande : `supabase functions deploy rappels --no-verify-jwt`.
2. Dans les réglages de la fonction, désactive **Verify JWT with legacy secret**. La fonction n'envoie que les rappels dus.
3. Dans `supabase.sql`, remplace l'adresse `https://otmjkedumgsipykdjhcu.supabase.co` par celle de ton projet, puis relance le script. Il programme la tournée toutes les 15 minutes.
4. La fonction crée elle-même ses clés de notification au premier appel. Change l'adresse de contact (`CONTACT`, au début de `index.ts`).

**4. La connexion avec Google (facultatif)**

1. Sur [console.cloud.google.com](https://console.cloud.google.com) : nouveau projet → **API et services** → **Écran de consentement OAuth** (externe) → **Identifiants** → **ID client OAuth**, type « Application Web ».
2. URI de redirection autorisé : `https://<ton-projet>.supabase.co/auth/v1/callback`.
3. Supabase → **Authentication → Providers → Google** : active, colle l'ID client et le code secret.
4. Dans `config.js`, laisse `google: true` (mets `false` pour cacher le bouton).

**5. Le panneau d'administration**

1. Crée ton compte dans l'app.
2. Dans le SQL Editor, lance la dernière ligne de `supabase.sql` (`insert into public.admins …`) avec ton e-mail.
3. Ouvre `admin.html` : comptes, progression de chaque utilisateur, sauvegardes, erreurs, messages et suggestions.

**6. L'appli Android (facultatif)**

1. Dans `android/app/src/main/res/values/strings.xml`, remplace l'adresse par la tienne. Dans `android/app/build.gradle`, change `applicationId`.
2. Dans ton dépôt : **Actions → APK Android → Run workflow**. L'APK apparaît dans **Releases**, avec le fichier `assetlinks.json`.
3. Pour enlever la barre d'adresse en haut de l'appli, publie ce `assetlinks.json` à l'adresse `https://<ton-pseudo>.github.io/.well-known/assetlinks.json` (dépôt `<ton-pseudo>.github.io`).

**7. Les traductions**

Le texte est écrit en français dans le code. `i18n.js` traduit l'écran à l'affichage avec `i18n-en.js` et `i18n-ar.js` : une table « texte français → traduction » (les nombres sont remplacés par `#`) et une liste de motifs pour les phrases qui contiennent un nom. Pour une nouvelle phrase, ajoute-la dans les deux dictionnaires.

### Ajouter une fonctionnalité

Pas de framework, pas de compilation : on modifie un fichier `.js`, on recharge la page, c'est tout. Les données de l'app sont de simples tableaux en haut de chaque fichier, leur format est expliqué en commentaire au début du fichier.

| Je veux… | Où | Comment |
|---|---|---|
| Ajouter un aliment courant | `foods.js` | Une ligne `['Nom', kcal, protéines, glucides, lipides, ['portion', grammes], 'g' ou 'ml', 'mots-clés']`, valeurs pour 100 g. |
| Ajouter une recette | `recipes.js` | Les ingrédients manquants dans `I` (valeurs pour 100 g, rayon, étiquettes allergènes), puis une ligne dans `R` (ingrédients en grammes pour 1 portion, étapes). Les calories et les régimes (végétarien, sans gluten…) sont calculés tout seuls. Jamais de porc, d'alcool, de sang ni de gélatine. |
| Ajouter un exercice | `exercises.js` puis `figure.js` | Une entrée dans `NS_EX` (le champ `pat` décide dans quel type de séance il peut tomber), puis son animation dans `MAP` en bas de `figure.js` : `'mon-id': ['modele', { options }]`, en reprenant un modèle de `T` qui ressemble. |
| Ajouter un écran | `index.html` + un nouveau `.js` | Un `<main class="screen" id="screen-xxx" hidden>`, un bouton `data-act="tab" data-tab="xxx"`, et dans ton fichier `window.NS_APP.register('xxx', { render })` (voir `sport.js`). Ajoute le fichier dans `index.html` et dans la liste `FILES` de `sw.js`. |
| Garder une nouvelle donnée de l'utilisateur | `app.js`, fonction `fixState` | Tout l'état est un seul objet `S`, enregistré dans le navigateur (`localStorage`, clé `nutriscan.v2`) et sauvegardé tel quel sur le compte. Déclare ton nouveau champ dans `fixState` avec une valeur par défaut, sinon il disparaît au prochain chargement. |
| Changer la base | `supabase.sql` | Écris le changement pour qu'il puisse être relancé (`create … if not exists`, `add column if not exists`), puis relance tout le script dans le SQL Editor. |
| Traduire un nouveau texte | `i18n-en.js` et `i18n-ar.js` | Dans l'objet `t`, ajoute `"Texte français":"Translation"`. Les nombres s'écrivent `#` : `"# repas aujourd’hui":"# meals today"`. Respecte exactement l'apostrophe utilisée dans le code (`’` ou `'`). |

Avant d'envoyer une modification, lance les tests (il faut seulement [Node.js](https://nodejs.org), rien à installer) :

```bash
node tests/run.js
```

Ils vérifient en 3 secondes :
- que tous les fichiers `.js` n'ont pas d'erreur de syntaxe ;
- que chaque exercice est complet, a un nom unique et une animation qui reste dans le cadre et ne traverse pas le sol ;
- que le programme de sport respecte, sur des milliers de profils, le niveau, les douleurs, le matériel et le point fort choisis ;
- que les recettes et les aliments n'ont ni porc, ni alcool, ni sang, ni gélatine, et que leurs valeurs et étiquettes sont justes ;
- que chaque exercice, recette et aliment est traduit en anglais et en arabe.

Un ✗ montre ce qui ne va pas. Les mêmes tests tournent tout seuls sur GitHub à chaque envoi (onglet **Actions**). Tu ajoutes un test dans `tests/run.js` avec `test('nom', fail => { … })`.

Puis ouvre l'app en local, en français, en anglais et en arabe, et vérifie l'écran touché. La console du navigateur (F12) ne doit afficher aucune erreur rouge.

### Problèmes fréquents en développement

| Problème | Solution |
|---|---|
| Ma modification n'apparaît pas | Le mode hors ligne garde l'ancienne version. F12 → **Application → Service workers → Unregister**, puis recharge avec Ctrl+Maj+R. En ligne : augmente le numéro de version (voir plus bas). |
| `Address already in use` au lancement | Le port 8000 est pris : `python3 -m http.server 8080`, puis ouvre http://localhost:8080. |
| La caméra ne marche pas sur le téléphone en local | La caméra demande `https`. Teste sur ta version GitHub Pages ou via un tunnel https. |
| « Continuer avec Google » échoue en local | Ajoute `http://localhost:8000` dans Supabase → **Authentication → URL Configuration → Redirect URLs**. |
| `Failed to fetch` à la connexion, ou plus rien ne se sauvegarde | Le projet Supabase gratuit est en pause après une semaine sans activité : relance-le depuis son tableau de bord. Vérifie aussi l'adresse et la clé dans `config.js`. |
| `new row violates row-level security policy` | La table n'a pas ses règles : relance `supabase.sql` en entier. |
| Un texte reste en français en anglais ou en arabe | Il manque dans les dictionnaires, ou l'apostrophe ou les espaces diffèrent du code. |
| Le panneau admin dit « … n’est pas administrateur » | Ton e-mail n'est pas dans la table `admins` : lance la dernière ligne de `supabase.sql` avec ton e-mail. |

### Mettre à jour l'app en ligne

Après une modification, augmente le numéro de version (`?v=` dans `index.html` et `admin.html`, `VERSION` dans `app.js`, `CACHE` dans `sw.js`). Sans ça, les téléphones gardent l'ancienne version en cache.

### Limites connues

- Les valeurs des produits viennent d'Open Food Facts, une base collaborative : elles peuvent être fausses ou incomplètes.
- Les avertissements lisent la liste d'ingrédients écrite sur le produit. Un ingrédient absent de la liste ne peut pas être détecté.
- Les calories brûlées et les besoins du jour sont des estimations (formule de Mifflin-St Jeor).
- Sur iPhone, les rappels demandent iOS 16.4 ou plus et l'app ouverte depuis l'écran d'accueil.
- Si deux téléphones modifient la même donnée hors connexion, la dernière modification envoyée gagne.
- L'APK Android est signé par GitHub Actions : chaque nouvelle construction demande de désinstaller l'ancienne version.
- Avec l'offre gratuite de Supabase, un projet sans aucune activité pendant une semaine est mis en pause : il faut le relancer depuis le tableau de bord de Supabase.
- Le panneau d'administration est en français seulement.

### Licence

Le code est sous licence [MIT](LICENSE) : tu peux le copier, le modifier, l'héberger et le réutiliser, même dans un projet commercial, à condition de garder le fichier `LICENSE` avec le nom de l'auteur. Le logiciel est fourni tel quel, sans garantie.

Cette licence couvre le code seulement. Les données produits viennent d'[Open Food Facts](https://world.openfoodfacts.org) (licence ODbL). Les photos de recettes viennent de [Pexels](https://www.pexels.com).
