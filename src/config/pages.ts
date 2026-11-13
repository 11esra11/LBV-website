export const pageSlugs = [
  'dialog-integration',
  'plattformen',
  'plattformen/kinderplattform',
  'plattformen/jugendplattform',
  'plattformen/frauenplattform',
  'projekte',
  'aktuelles',
  'ueber-uns',
  'kontakt',
  'spenden',
  'mitglied-werden',
] as const;

export type PageSlug = (typeof pageSlugs)[number];