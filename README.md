# Recherche de profil GitHub

Petite application web qui permet de rechercher un utilisateur GitHub par son nom d'utilisateur et d'afficher ses informations publiques (avatar, bio, followers, dépôts, etc.) via l'[API GitHub](https://docs.github.com/en/rest/users/users).

## Fonctionnalités

- Recherche d'un profil GitHub par nom d'utilisateur
- Affichage de l'avatar, du nom, du nombre de followers/following
- Affichage de la bio, l'email, le blog, l'entreprise et le Twitter (si renseignés)
- Lien direct vers le profil GitHub
- Gestion des erreurs (nom vide, utilisateur introuvable, erreur réseau)

## Structure du projet

```
.
├── index.html   # Structure de la page
├── style.css    # Mise en forme (thème sombre, carte de profil)
└── script.js    # Logique de recherche et d'affichage (fetch API GitHub)
```

## Utilisation

Ouvrir le fichier `index.html` dans un navigateur, saisir un nom d'utilisateur GitHub dans le champ de recherche, puis cliquer sur **Search**.

## Technologies

- HTML / CSS / JavaScript vanilla
- [GitHub REST API](https://api.github.com/users/{username})
