/* =========================================================
   BioVokabeln – Zellorganellen & Zellstrukturen
   Datenquelle für alle Begriffe, Definitionen & Bild-Zuordnungen
   ========================================================= */

const SECTIONS = [
  { id: "allgemein",     name: "Allgemeine Zellbestandteile", short: "Allgemein" },
  { id: "mitochondrium", name: "Mitochondrium",               short: "Mitochondrium" },
  { id: "chloroplast",   name: "Chloroplast",                 short: "Chloroplast" },
  { id: "golgi",         name: "Golgi-Apparat",               short: "Golgi" },
  { id: "zellkern",      name: "Zellkern",                    short: "Zellkern" }
];

const VOCAB = [
  /* ---------- 1. Allgemeine Zellbestandteile ---------- */
  {
    id: "zellwand",
    section: "allgemein",
    term: "Zellwand",
    definition: "Gibt der Zelle Stabilität und Schutz.",
    image: "cell",
    part: "zellwand",
    aliases: []
  },
  {
    id: "zellmembran",
    section: "allgemein",
    term: "Zellmembran",
    definition: "Begrenzt die Zelle und kontrolliert den Stoffaustausch.",
    image: "cell",
    part: "zellmembran",
    aliases: []
  },
  {
    id: "zellplasma",
    section: "allgemein",
    term: "Zellplasma (Cytoplasma)",
    definition: "Grundsubstanz der Zelle; Ort vieler Stoffwechselvorgänge.",
    image: "cell",
    part: "zellplasma",
    aliases: ["Zellplasma", "Cytoplasma", "Zytoplasma"]
  },
  {
    id: "zellkern",
    section: "allgemein",
    term: "Zellkern (Nucleus)",
    definition: "Enthält die Erbinformation und steuert die Zelle.",
    image: "cell",
    part: "zellkern",
    aliases: ["Zellkern", "Nucleus"]
  },
  {
    id: "er",
    section: "allgemein",
    term: "Endoplasmatisches Retikulum (ER)",
    definition: "Membransystem zum Stofftransport und zur Herstellung von Stoffen.",
    image: "cell",
    part: "er",
    aliases: ["ER", "Endoplasmatisches Retikulum"]
  },
  {
    id: "raues-er",
    section: "allgemein",
    term: "Raues ER",
    definition: "ER mit Ribosomen; stellt Proteine her.",
    image: "cell",
    part: "raues-er",
    aliases: ["Raues ER", "Raues Endoplasmatisches Retikulum", "RER"]
  },
  {
    id: "glattes-er",
    section: "allgemein",
    term: "Glattes ER",
    definition: "ER ohne Ribosomen; übernimmt Stoffwechselaufgaben.",
    image: "cell",
    part: "glattes-er",
    aliases: ["Glattes ER", "Glattes Endoplasmatisches Retikulum", "SER"]
  },
  {
    id: "ribosomen",
    section: "allgemein",
    term: "Ribosomen",
    definition: "Stellen Proteine her.",
    image: "cell",
    part: "ribosomen",
    aliases: ["Ribosom"]
  },
  {
    id: "chloroplast",
    section: "allgemein",
    term: "Chloroplast",
    definition: "Ort der Fotosynthese.",
    image: "cell",
    part: "chloroplast",
    aliases: ["Chloroplasten"]
  },
  {
    id: "mitochondrium",
    section: "allgemein",
    term: "Mitochondrium",
    definition: "Ort der Zellatmung.",
    image: "cell",
    part: "mitochondrium",
    aliases: ["Mitochondrion", "Mitochondrien"]
  },
  {
    id: "vakuole",
    section: "allgemein",
    term: "Vakuole",
    definition: "Speichert Wasser und gelöste Stoffe.",
    image: "cell",
    part: "vakuole",
    aliases: ["Vakuolen"]
  },
  {
    id: "golgi",
    section: "allgemein",
    term: "Golgi-Apparat",
    definition: "Verändert, sortiert und verpackt Stoffe.",
    image: "golgi",
    part: "golgi",
    aliases: ["Golgi", "Golgiapparat"]
  },

  /* ---------- 2. Mitochondrium ---------- */
  {
    id: "aeussere-membran",
    section: "mitochondrium",
    term: "Äußere Membran",
    definition: "Äußere Begrenzung des Mitochondriums.",
    image: "mito",
    part: "aeussere-membran",
    aliases: ["Aeussere Membran", "Äußere Membran des Mitochondriums"]
  },
  {
    id: "innere-membran",
    section: "mitochondrium",
    term: "Innere Membran",
    definition: "Innere Membran des Mitochondriums.",
    image: "mito",
    part: "innere-membran",
    aliases: ["Innere Membran des Mitochondriums"]
  },
  {
    id: "cristae",
    section: "mitochondrium",
    term: "Cristae",
    definition: "Falten der inneren Membran.",
    image: "mito",
    part: "cristae",
    aliases: ["Crista"]
  },
  {
    id: "doppelmembran",
    section: "mitochondrium",
    term: "Doppelmembran",
    definition: "Besteht aus äußerer und innerer Membran.",
    image: "mito",
    part: "doppelmembran",
    aliases: []
  },

  /* ---------- 3. Chloroplast ---------- */
  {
    id: "chloroplastenhuelle",
    section: "chloroplast",
    term: "Chloroplastenhülle",
    definition: "Doppelmembran des Chloroplasten.",
    image: "chloro",
    part: "chloroplastenhuelle",
    aliases: ["Chloroplasten Hülle", "Hülle des Chloroplasten"]
  },
  {
    id: "stroma",
    section: "chloroplast",
    term: "Stroma",
    definition: "Flüssige Grundsubstanz im Chloroplasten.",
    image: "chloro",
    part: "stroma",
    aliases: []
  },
  {
    id: "thylakoid",
    section: "chloroplast",
    term: "Thylakoid",
    definition: "Flaches Membransäckchen im Chloroplasten.",
    image: "chloro",
    part: "thylakoid",
    aliases: ["Thylakoide"]
  },
  {
    id: "grana",
    section: "chloroplast",
    term: "Grana",
    definition: "Stapel aus Thylakoiden.",
    image: "chloro",
    part: "grana",
    aliases: []
  },
  {
    id: "granum",
    section: "chloroplast",
    term: "Granum",
    definition: "Einzelner Stapel aus Thylakoiden.",
    image: "chloro",
    part: "granum",
    aliases: []
  },
  {
    id: "staerkekorn",
    section: "chloroplast",
    term: "Stärkekorn",
    definition: "Speichert Stärke.",
    image: "chloro",
    part: "staerkekorn",
    aliases: ["Staerkekorn"]
  },
  {
    id: "lipidtroepfchen",
    section: "chloroplast",
    term: "Lipidtröpfchen",
    definition: "Speichern Fette.",
    image: "chloro",
    part: "lipidtroepfchen",
    aliases: ["Lipidtroepfchen"]
  },

  /* ---------- 4. Golgi-Apparat ---------- */
  {
    id: "dictyosom",
    section: "golgi",
    term: "Dictyosom",
    definition: "Stapel aus flachen Membransäckchen.",
    image: "golgi",
    part: "dictyosom",
    aliases: ["Dictyosomen"]
  },
  {
    id: "vesikel",
    section: "golgi",
    term: "Vesikel",
    definition: "Kleine membranumhüllte Bläschen zum Stofftransport.",
    image: "golgi",
    part: "vesikel",
    aliases: ["Vesikeln"]
  },

  /* ---------- 5. Zellkern ---------- */
  {
    id: "kernmembran",
    section: "zellkern",
    term: "Kernmembran",
    definition: "Umgibt den Zellkern.",
    image: "nucleus",
    part: "kernmembran",
    aliases: ["Kernhülle"]
  },
  {
    id: "kernporen",
    section: "zellkern",
    term: "Kernporen",
    definition: "Öffnungen für den Stoffaustausch.",
    image: "nucleus",
    part: "kernporen",
    aliases: ["Kernpore"]
  },
  {
    id: "euchromatin",
    section: "zellkern",
    term: "Euchromatin",
    definition: "Locker gepackte DNA.",
    image: "nucleus",
    part: "euchromatin",
    aliases: []
  },
  {
    id: "heterochromatin",
    section: "zellkern",
    term: "Heterochromatin",
    definition: "Dicht gepackte DNA.",
    image: "nucleus",
    part: "heterochromatin",
    aliases: []
  },
  {
    id: "nucleolus",
    section: "zellkern",
    term: "Nucleolus (Kernkörperchen)",
    definition: "Bildet Bestandteile der Ribosomen.",
    image: "nucleus",
    part: "nucleolus",
    aliases: ["Nucleolus", "Kernkörperchen", "Kernkoerperchen"]
  },
  {
    id: "chromatin",
    section: "zellkern",
    term: "Chromatin",
    definition: "DNA und dazugehörige Proteine im Zellkern.",
    image: "nucleus",
    part: "chromatin",
    aliases: []
  }
];

window.BIO_DATA = { SECTIONS, VOCAB };
