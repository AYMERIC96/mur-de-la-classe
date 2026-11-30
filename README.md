# mur-de-la-classe
Apprentisage Pour le Niv 4 à ENSPD 
# 🇨🇲 Villes du Cameroun
decouvrir
Une page web interactive qui permet de découvrir une sélection de villes
et localités du Cameroun, organisées par région.

## Aperçu

Le projet propose une interface simple, moderne et responsive pour
parcourir les villes camerounaises. Les utilisateurs peuvent rechercher
une ville par son nom ou filtrer les résultats selon l'une des dix
régions du pays.
---------------------
## Fonctionnalités

-   Affichage d'une sélection de villes et localités du Cameroun.
-   Organisation des villes par région administrative.
-   Recherche dynamique par nom de ville.
-   Filtrage par région.
-   Réinitialisation rapide de la recherche et des filtres.
-   Cartes animées à l'affichage.
-   Effets visuels au survol des cartes.
-   Interface adaptée aux ordinateurs, tablettes et smartphones.

## Technologies utilisées

-   **HTML5** : structure de la page.
-   **CSS3** : mise en forme, responsive design et animations.
-   **JavaScript** : affichage dynamique, recherche et filtrage.

Aucun framework ni installation de dépendance n'est nécessaire.

## Structure du projet

``` text
villes-du-cameroun/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Installation et lancement

### 1. Cloner le dépôt

``` bash
git clone https://github.com/VOTRE-NOM-UTILISATEUR/VOTRE-DEPOT.git
```

Remplacez l'adresse ci-dessus par l'URL réelle de votre dépôt GitHub.

### 2. Ouvrir le projet

Accédez au dossier téléchargé :

``` bash
cd VOTRE-DEPOT
```

### 3. Lancer le site

Ouvrez le fichier `index.html` dans votre navigateur.

Vous pouvez également ouvrir le dossier dans Visual Studio Code et
utiliser l'extension **Live Server** pour lancer la page sur un serveur
local.

## Utilisation

1.  Ouvrez la page d'accueil.
2.  Saisissez le nom d'une ville dans la barre de recherche pour la
    retrouver.
3.  Utilisez le menu déroulant pour afficher uniquement les villes d'une
    région.
4.  Cliquez sur **Réinitialiser** pour afficher à nouveau toutes les
    villes.

## Personnalisation

-   Pour ajouter ou modifier des villes, éditez le tableau `cities` dans
    `script.js`.
-   Pour changer les couleurs, les espacements ou les animations,
    modifiez `style.css`.
-   Pour modifier le contenu ou la structure de la page, éditez
    `index.html`.

Chaque ville est associée à une région dans le tableau JavaScript. Les
régions du filtre sont générées automatiquement à partir de ces données.

## Données

La liste proposée est une sélection de villes et localités
camerounaises. Elle n'est pas exhaustive et ne constitue pas un
répertoire administratif officiel de toutes les communes du Cameroun.

Les contributions permettant d'améliorer, de vérifier ou d'enrichir la
liste sont les bienvenues.

## Contributions

Les contributions sont les bienvenues !

1.  Forkez le dépôt.

2.  Créez une branche pour votre modification :

    ``` bash
    git checkout -b feature/ma-modification
    ```

3.  Effectuez vos changements.

4.  Validez vos modifications :

    ``` bash
    git commit -m "Ajout de nouvelles villes"
    ```

5.  Poussez votre branche :

    ``` bash
    git push origin feature/ma-modification
    ```

6.  Ouvrez une Pull Request.

## Licence

Aucune licence n'est spécifiée pour le moment. Ajoutez un fichier
`LICENSE` à la racine du projet si vous souhaitez autoriser clairement
la réutilisation et la modification du code.

------------------------------------------------------------------------

Développé avec ❤️ pour mettre en valeur les villes du Cameroun. 🇨🇲
J'ai supprimer le fichier style.css 

KOUYATE BOURAMA BALLA PIERRE CLAVERS 23G00591 (chef)
KOOH DIMALA FRIDA MIRANDA
KAMDOUM KAMDEM WENDY
Projet reçu et Modifié par l'équipe Kurain, ajout de villes et changement de couleurs // Modifier par Toutou Caleb

## Corrections apportées par Augustin

Après plusieurs fusions, le site ne fonctionnait plus. Voici ce qui a été réparé :

| Problème | Fichier | Correction |
|---|---|---|
| Aucune ville ne s'affichait (erreur `Cannot read properties of null`) | `index.html` | Rétablissement de `#resultCount` et du bouton `#resetButton` attendus par le script |
| Le bouton « Consulter la météo » ne réagissait pas (le script s'arrêtait avant) | `index.html` | Même correction : le script va maintenant jusqu'au bout |
| Le filtre de régions était vide et les étiquettes de région aussi | `script.js` | Les villes utilisent `region`, pas `country` |
| Les régions Ouest et Littoral, et Yaoundé, avaient disparu | `script.js` | Villes rétablies + 5 nouvelles (Bafang, Foumbot, Loum, Akonolinga, Nanga-Eboko) |
| Le panneau météo et le Mur de la classe n'avaient aucun style | `style.css` | Ajout de leurs styles |
| Le texte du haut de page était noir sur fond vert (illisible) | `style.css` | Texte passé en blanc |
| La section `#explorer` n'était pas fermée | `index.html` | Ajout de la balise `</section>` |

Pour tester : ouvrir `index.html` avec Live Server, filtrer par « Ouest », puis consulter la météo de Douala.


- Rechercher `Edea` : la recherche doit retrouver Édéa malgré les accents.
- Sélectionner Littoral ou Ouest : seules les villes de la région doivent apparaître.
- Réinitialiser : toutes les villes doivent réapparaître.
- Consulter la météo : une connexion Internet est nécessaire pour Open-Meteo ; en cas d’échec, un message doit être affiché.
- Naviguer au clavier : les commandes doivent présenter un indicateur de focus visible.


ajout des villes name: "Mora", region: "Extrême-Nord" ,
name: "Mbanga", region: "Littoral" ,
name: "Kaélé", region: "Extrême-Nord"
