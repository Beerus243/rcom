import type { Category } from "@/data/types";

export const categories: Category[] = [
  {
    slug: "informatique",
    name: "Informatique",
    short: "Postes, affichage et accessoires",
    description:
      "Ordinateurs, écrans et accessoires pour équiper des équipes, des banques d’accueil et des salles de travail.",
    image: "/images/workspace.jpg",
    imageAlt: "Ordinateur portable ouvert dans un espace de travail vitré",
    solution: "postes-et-infrastructure",
  },
  {
    slug: "reseaux",
    name: "Réseaux et télécommunications",
    short: "Liaison, couverture et brassage",
    description:
      "Commutateurs, accès sans fil, routeurs de site et baies pour relier des plateaux, des agences et des locaux techniques.",
    image: "/images/switch.jpg",
    imageAlt: "Commutateur réseau avec jarretières optiques et cuivre",
    solution: "reseaux-et-communications",
  },
  {
    slug: "securite",
    name: "Vidéosurveillance et sécurité",
    short: "Vidéo, enregistrement et accès",
    description:
      "Caméras, enregistreurs et contrôle d’accès pour les sites qui doivent voir, conserver et filtrer les entrées.",
    image: "/images/cctv.jpg",
    imageAlt: "Mur équipé de caméras de vidéosurveillance",
    solution: "surete-des-sites",
  },
  {
    slug: "energie",
    name: "Énergie et solaire",
    short: "Secours électrique et production",
    description:
      "Onduleurs, distribution, stockage et kits solaires pour tenir un site lorsque le réseau manque ou varie.",
    image: "/images/solar.jpg",
    imageAlt: "Rangées de modules photovoltaïques sur un site ouvert",
    solution: "energie-et-continuite",
  },
  {
    slug: "climatisation",
    name: "Climatisation",
    short: "Confort des plateaux et des locaux techniques",
    description:
      "Unités murales, cassettes et traitement des locaux techniques pour tenir la température des personnes et des équipements.",
    image: "/images/meeting.jpg",
    imageAlt: "Salle de réunion avec traitement d’air visible en plafond",
    solution: "confort-climatique",
  },
  {
    slug: "mobilier",
    name: "Mobilier de bureau",
    short: "Postes, sièges et salles de réunion",
    description:
      "Bureaux, sièges, rangements et tables pour des espaces de travail tenus dans la durée.",
    image: "/images/lounge.jpg",
    imageAlt: "Espace d’attente avec sièges, canapé et rangements",
    solution: "espaces-de-travail",
  },
];
