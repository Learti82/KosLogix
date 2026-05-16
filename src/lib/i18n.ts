export const dictionary = {
  en: {
    dashboard: "Dashboard",
    inventory: "Inventory",
    routes: "Routes",
    dispatch: "Dispatch",
    suppliers: "Suppliers",
    analytics: "Analytics",
    settings: "Settings",
  },
  sq: {
    dashboard: "Paneli",
    inventory: "Inventari",
    routes: "Rrugët",
    dispatch: "Dispeçimi",
    suppliers: "Furnitorët",
    analytics: "Analitika",
    settings: "Cilësimet",
  },
} as const;

export type Locale = keyof typeof dictionary;

export function t(locale: Locale, key: keyof (typeof dictionary)["en"]) {
  return dictionary[locale][key];
}

