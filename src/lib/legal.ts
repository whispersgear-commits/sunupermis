/**
 * Informations légales de l'éditeur, reprises par les pages Conditions,
 * Confidentialité et Mentions légales. Les champs laissés à `null`
 * n'apparaissent pas : les compléter dès qu'ils sont obtenus (numéro de
 * déclaration à la CDP). RCCM et NINEA : avis d'immatriculation du 30/10/2026.
 */
export const LEGAL = {
  product: "SunuPermis",
  editor: "Sunu Agence Services",
  status: "Entreprise individuelle",
  director: "Banda Ndiaye",
  city: "Rufisque (Dakar), Sénégal",
  address: "Rufisque Nord, quartier Ainoumane" as string | null,
  email: "bandandiaye418@gmail.com",
  phone: "+221 78 293 24 33",
  ninea: "013505039" as string | null,
  rccm: "SN.DKR.2026.A.42917" as string | null,
  cdpDeclaration: null as string | null,
  site: "https://sunupermis.com",
  /** Date de la version en vigueur. À changer à chaque modification. */
  updated: "28 décembre 2026",
  version: "2026-12-28",
};

export const LEGAL_PAGES = [
  { href: "/conditions", label: "Conditions d'utilisation" },
  { href: "/confidentialite", label: "Confidentialité" },
  { href: "/mentions-legales", label: "Mentions légales" },
] as const;
