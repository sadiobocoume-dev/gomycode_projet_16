
 ---                                                                                                                                                                    
  Architecture du projet                                                                                                                                                 
                                                                                                                                                                         
  C'est une application React qui affiche une fiche produit (une chemise Lacoste).                                                                                       
                                                                                                                                                                         
  ---
  src/product.js — La donnée centrale                                                                                                                                    
                                                                                                                                                                         
  const product = {
      nom: 'Chemise Lacoste',                                                                                                                                            
      prix: 100,  
      description: 'Chemise de taille XL',                                                                                                                               
      image: 'chemise-lacoste.avif',
  }                                                                                                                                                                      
   
  C'est le seul endroit où les données du produit sont définies. Tous les composants vont lire depuis ce fichier via import product from '../product'.                   
                  
  ---                                                                                                                                                                    
  src/components/ — Les composants enfants
                                          
  Chaque composant a une seule responsabilité :
                                                                                                                                                                         
  ┌────────────────┬──────────────────┬────────────────────────────────────────────┐
  │    Fichier     │       Rôle       │              Ce qu'il affiche              │                                                                                     
  ├────────────────┼──────────────────┼────────────────────────────────────────────┤
  │ nom.js         │ Titre du produit │ product.nom dans un <h2>                   │
  ├────────────────┼──────────────────┼────────────────────────────────────────────┤
  │ Prix.js        │ Prix             │ product.prix dans un <h4>                  │                                                                                     
  ├────────────────┼──────────────────┼────────────────────────────────────────────┤                                                                                     
  │ Description.js │ Texte descriptif │ product.description dans un <p>            │                                                                                     
  ├────────────────┼──────────────────┼────────────────────────────────────────────┤                                                                                     
  │ Image.js       │ Photo            │ product.image dans un <Card.Img> Bootstrap │
  └────────────────┴──────────────────┴────────────────────────────────────────────┘                                                                                     
   
  ---                                                                                                                                                                    
  src/App.js — Le composant principal
                                     
  Il assemble tous les composants dans une mise en page Bootstrap :
                                                                                                                                                                         
  Container
    └── Row (centré)                                                                                                                                                     
          └── Col (colonne de taille moyenne)
                ├── Card                                                                                                                                                 
                │     ├── <Image />        ← photo en haut
                │     └── Card.Body                                                                                                                                      
                │           ├── <Nom />
                │           ├── <Prix />                                                                                                                                 
                │           └── <Description />
                └── div (message de bienvenue)                                                                                                                           
                      └── "Bienvenue, Sadio !" si Prenom est défini
                                                                                                                                                                         
  Le const Prenom = 'Sadio' montre un exemple de rendu conditionnel : si Prenom a une valeur → affiche "Bienvenue, Sadio !", sinon → "salut, ca va!".                    
                                                                                                                                                                         
  ---                                                                                                                                                                    
  src/index.css — Le style global
                                                                                                                                                                         
  - Fond dégradé violet/bleu sur toute la page
  - Animation sur la carte : elle monte légèrement au survol (hover)                                                                                                     
                                                                                                                                                                         
  ---                                                                                                                                                                    
  Concept clé : la séparation des responsabilités                                                                                                                        
                                                                                                                                                                         
  product.js  →  source des données
  components/ →  chaque composant affiche UNE info du produit                                                                                                            
  App.js      →  orchestre et assemble tout                                                                                                                              
                                                                                                                                                                         
  C'est le pattern de base de React : des petits composants réutilisables qui reçoivent/lisent des données et affichent une partie de l'UI.                              
                                 

