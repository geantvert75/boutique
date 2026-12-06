// ===============================================
//  TES RÉGLAGES — modifie seulement entre les " "
// ===============================================

const REGLAGES = {
  nomEntreprise: "GeantVert75",
  telegram: "FullSecuFr",        // ton @ Telegram, SANS le @
  devise: "€",

  // Bannière du haut : image, GIF ou vidéo (.mp4) rangée dans "photos".
  // Laisse "" pour la bannière animée automatique.
  banniere: "",

  // Logo rond de la barre du bas (dans "photos"). "" = ton initiale.
  logo: "",

  // Musique de fond (fichier .mp3 dans "photos"). "" = pas de musique.
  musique: "",

  // Le message qui défile sous la bannière
  annonce: "Aucun paiement en ligne tout ce passe avec notre équipe ( paiement sécurisé) ",

  // Début du numéro de commande (ex : GV-4821)
  prefixeCommande: "GV",

  // Choix de réception proposés au client
  modesReception: ["Envoi postale", "Remise en main propre"],

  // Onglet SAV (le casque dans la barre du bas)
  sav: {
    telegram: "FullSecuFr",               // compte Telegram du SAV, SANS le @
    horaires: "7J/7J, 24H/24H",
    message: "Un problème avec ta commande ou le site ? Écris-nous sur Telegram, on règle ça rapidement.",
  },

  // Couleurs des boutons et des effets lumineux
  couleurAccent: "#3d7bff",
  couleurAccent2: "#a24bff",
};

// ===============================================
//  TES PRODUITS — un bloc { ... }, par produit
//  photo : nom de l'image dans "photos" ("" = pas de photo)
//  video : nom de la vidéo dans "photos" ("" = pas de vidéo)
//  couleurs / stockages : facultatifs, voir le 1er produit
// ===============================================

const PRODUITS = [
  {
    nom: "LA MOUSSE ",
    prix: 50,
    categorie: "HASH",
    description: "D'un aspect léger et mousseux ce produit marocain en a ravi plus d'un ",
    photo: "mousse.png",
    video: "jaune.mp4",
    // FACULTATIF : choix proposés sur la fiche (supprime ces lignes si pas besoin)
    // titreCouleurs / titreStockages = le titre affiché au-dessus de chaque choix
    titreCouleurs: "Variété",
    couleurs: ["MOUSSEUX"],
    titreStockages: "TARIFS",
    stockages: [
      { nom: "10G", prix: 50 },
      { nom: "50g", prix: 180 },
      { nom: "100g", prix: 330 },
    ],
  },
 
    

     {
    nom: "FRESH FROZEN",
    prix: 70,
    categorie: "HASH PREMIUM",
    description: "Notre sélection de produit haut de gamme a consommer sans modération",
    photo: "frozen.png",
    video: "fresh.mp4",
titreCouleurs: "Variété",
    couleurs: ["FRESH FROZEN"],
    titreStockages: "TARIFS",
    stockages: [
      { nom: "5G", prix: 70 },
      { nom: "10G", prix: 120 },
      { nom: "25G", prix: 280 },
   ],},


     {
    nom: "AMNESIA HAZE",
    prix: 50,
    categorie: "HOLLANDAISE",
    description: "Elle fait partie des fleurs de cannabis de légende, connu et reconnu pour ses effets... ",
    photo: "amnesia.png",
    video: "",
titreCouleurs: "Variété",
    couleurs: ["AMNESIA HAZE"],
    titreStockages: "TARIFS",
    stockages: [
      { nom: "5G", prix: 50 },
      { nom: "10G", prix: 90 },
      { nom: "25G", prix: 200 },
   ],},



  {
    nom: "GORILLA SKITTLE",
    prix: 610,
    categorie: "HASH PREMIUM",
    description: "Notre sélection de produit haut de gamme a consommer sans modération",
    photo: "GORILLA.png",
    video: "frozen.mp4",
titreCouleurs: "Variété",
    couleurs: ["FILTRE 3X"],
    titreStockages: "TARIFS",
    stockages: [
      { nom: "6G", prix: 60 },
      { nom: "12G", prix: 110 },
      { nom: "25G", prix: 200 },
   ],},


  {
    nom: "GIRL SCOUT COOKIE",
    prix: 60,
    categorie: "CALI US",
    description: "Notes sucrée évoquant les patisseries, la girl scout cookie saura ravir vos papilles  ",
    photo: "girlscout.png",
    video: "girlscout.mp4",
titreCouleurs: "Variété",
    couleurs: ["GIRL SCOUT COOKIE"],
    titreStockages: "TARIFS",
    stockages: [
      { nom: "4.5G", prix: 60 },
      { nom: "10G", prix: 120 },
      { nom: "20G", prix: 200 },
   ],},



 
    

     {
    nom: "PLASMA STATIC",
    prix: 70,
    categorie: "HASH PREMIUM",
    description: "Notre sélection de produit haut de gamme a consommer sans modération",
    photo: "plasma.png",
    video: "olive.mp4",
titreCouleurs: "Variété",
    couleurs: ["PLASMA STATIC"],
    titreStockages: "TARIFS",
    stockages: [
      { nom: "4G", prix: 70 },
      { nom: "8G", prix: 120 },
      { nom: "20G", prix: 280 },
   ],},
 
    


  {
    nom: "WHITE CHERRY GUMBO",
    prix: 60,
    categorie: "CALI US",
    description: "Purple, Compact,Fruité ",
    photo: "flyercherry.png",
    video: "cherry1.mp4",
titreCouleurs: "Variété",
    couleurs: ["WHITE CHERRY GUMBO"],
    titreStockages: "TARIFS",
    stockages: [
      { nom: "4G", prix: 60 },
      { nom: "8G", prix: 100 },
      { nom: "20G", prix: 200 },
    ],





  },
];
