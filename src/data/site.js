export const site = {
  businessName: "Beauty salon Demo",
  tagline: "Beauty tretmani i njega na jednom mjestu",
  theme: {
    colors: {
      primary: "#B85C7A",
      secondary: "#2B1B24",
      background: "#FFFFFF",
      lightBackground: "#F6F6F6",
      text: "#1F1F1F",
      mutedText: "#666666"
    },
    fonts: { heading: "Inter", body: "Inter" },
    borderRadius: "18px"
  },
  contact: {
    phone: "099 123 4567",
    email: "info@example.hr",
    city: "Velika Gorica",
    workingArea: "Zagreb, Velika Gorica i okolica",
    address: "Ulica primjera 1",
    cta: "Zatraži ponudu"
  },
  hero: {
    label: "Starter web stranica",
    title: "Beauty tretmani i njega na jednom mjestu",
    subtitle: "Jednostavna stranica za salone koji žele jasno prikazati usluge, cijene i način rezervacije.",
    primaryButton: "Pošalji upit",
    secondaryButton: "Pogledaj više",
    image: "/images/hero-placeholder.svg"
  },
  services: [
  {
    "title": "Frizura i njega kose",
    "description": "Kratak opis usluge koji se prilagodi stvarnom klijentu i njegovom načinu rada."
  },
  {
    "title": "Šminkanje",
    "description": "Kratak opis usluge koji se prilagodi stvarnom klijentu i njegovom načinu rada."
  },
  {
    "title": "Tretmani lica",
    "description": "Kratak opis usluge koji se prilagodi stvarnom klijentu i njegovom načinu rada."
  }
],
  benefits: [
    "Jasno prikazane usluge",
    "Stranica prilagođena mobitelima",
    "Brz kontakt putem obrasca, poziva ili WhatsAppa",
    "Osnovna SEO priprema"
  ],
  gallery: ["/images/rad-1.svg", "/images/rad-2.svg", "/images/rad-3.svg"],
  process: [
    { step: "1", title: "Pošaljete upit", text: "Klijent šalje osnovne informacije, slike i kontakt podatke." },
    { step: "2", title: "Prilagodba sadržaja", text: "Mijenjaju se tekstovi, boje, fotografije i naglasci." },
    { step: "3", title: "Objava stranice", text: "Stranica se objavljuje na Vercel, Cloudflare Pages ili drugom hostingu." }
  ],
  sections: ["Hero", "Usluge i cijene", "Zašto doći", "Galerija", "Kontakt"],
  seo: {
    title: "Beauty salon Demo | Starter web stranica",
    description: "Starter template za brzu izradu jednostavne web stranice."
  }
};
