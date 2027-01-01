export const SITE_URL = "https://oscamicamanbieter.shop";
export const BRAND = "OSCam iCam Anbieter.shop";

export type Receiver = {
  name: string;
  family: "VU+" | "Dreambox" | "Zgemma";
  description: string;
  facts: string[];
  href: string;
  linkLabel: string;
  /** Real product photo from /public, if one exists. */
  image?: { src: string; alt: string };
  /** Otherwise an original illustration is rendered. */
  illustration?: { model: string; shape: "wide" | "tall" | "compact" };
};

export const receivers: Receiver[] = [
  {
    name: "VU+ Uno 4K SE",
    family: "VU+",
    description:
      "Vielseitiger 4K-Receiver mit steckbarem Tunerschacht – ideal, wenn Sie Empfangsart und Ausstattung flexibel halten möchten.",
    facts: ["4K UHD · ARM-Plattform", "Enigma2-Images wie VTi oder OpenATV", "OSCam als Softcam-Paket installierbar"],
    href: "/oscam-vu-plus",
    linkLabel: "OSCam auf VU+ einrichten",
    image: {
      src: "/images/home page/oscam-vu-plus/oscam-vu-plus-uno-4k-se-frontdisplay.webp",
      alt: "VU+ Uno 4K SE Enigma2-Receiver mit OSCam-Logo im Frontdisplay",
    },
  },
  {
    name: "VU+ Duo 4K",
    family: "VU+",
    description:
      "Ein Oberklasse-Modell der VU+-Reihe mit zwei Tunerschächten – gefragt bei Nutzern, die parallel aufnehmen und schauen.",
    facts: ["4K UHD · zwei Tunerschächte", "Leistungsstarke ARM-Architektur", "Ausgereifte Enigma2-Image-Auswahl"],
    href: "/oscam-vu-plus",
    linkLabel: "Mehr zu OSCam VU+",
    illustration: { model: "DUO 4K", shape: "tall" },
  },
  {
    name: "VU+ Solo 4K",
    family: "VU+",
    description:
      "Kompakter Allrounder mit FBC-Tuner. Für OSCam zählen hier vor allem ein aktuelles Image und die passende ARM-Binary.",
    facts: ["4K UHD · FBC-Tunertechnik", "ARM-basierte Enigma2-Images", "Konfiguration identisch zu anderen VU+-Modellen"],
    href: "/oscam-vu-plus",
    linkLabel: "VU+ Kompatibilität prüfen",
    illustration: { model: "SOLO 4K", shape: "wide" },
  },
  {
    name: "Dreambox DM920",
    family: "Dreambox",
    description:
      "Premium-Receiver mit hochwertigem Gehäuse. Unter Dreambox OS gelten eigene Paketformate – darauf achten wir bei der Einrichtung.",
    facts: ["4K Ultra HD · ARM", "Dreambox OS oder Community-Images", "Paketverwaltung je nach Image unterschiedlich"],
    href: "/oscam-dreambox",
    linkLabel: "OSCam auf der Dreambox",
    illustration: { model: "DM920 UHD", shape: "tall" },
  },
  {
    name: "Dreambox DM900",
    family: "Dreambox",
    description:
      "Der bewährte UHD-Vorgänger des DM920. Weit verbreitet und mit vielen Images nutzbar – eine solide Basis für OSCam.",
    facts: ["4K Ultra HD · ARM", "Große Community und Dokumentation", "Gleiche Konfigurationslogik wie DM920"],
    href: "/oscam-dreambox",
    linkLabel: "Mehr zu OSCam Dreambox",
    illustration: { model: "DM900 UHD", shape: "wide" },
  },
  {
    name: "Dreambox Two",
    family: "Dreambox",
    description:
      "Die neuere Dreambox-Generation auf 64-Bit-ARM-Basis. Hier ist besonders wichtig, eine zur Architektur passende OSCam-Version zu verwenden.",
    facts: ["Ultra HD · 64-Bit-ARM", "Dreambox OS", "Architektur-passende Softcam erforderlich"],
    href: "/oscam-dreambox",
    linkLabel: "Allgemeine Dreambox-Hinweise",
    illustration: { model: "DREAMBOX TWO", shape: "tall" },
  },
  {
    name: "Zgemma H9 Twin",
    family: "Zgemma",
    description:
      "Preisbewusster 4K-Receiver mit zwei Satellitentunern. Mit OpenATV oder OpenPLi lässt sich OSCam unkompliziert einbinden.",
    facts: ["4K UHD · Twin-Tuner", "HiSilicon-ARM-Plattform", "Gängige Community-Images verfügbar"],
    href: "/oscam-zgemma",
    linkLabel: "OSCam auf Zgemma",
    illustration: { model: "H9 TWIN", shape: "wide" },
  },
  {
    name: "Zgemma H9S SE",
    family: "Zgemma",
    description:
      "Kompakte Single-Tuner-Box mit WLAN. Wegen ihrer geringen Größe beliebt als Zweitgerät, etwa im Schlaf- oder Arbeitszimmer.",
    facts: ["4K UHD · Single-Tuner", "WLAN integriert", "Enigma2 mit OSCam-Unterstützung"],
    href: "/oscam-zgemma",
    linkLabel: "Mehr zu OSCam Zgemma",
    image: {
      src: "/images/home page/oscam-zgemma/oscam-zgemma-h9s-se-4k-linux-android-single-tuner-box-kompakt.webp",
      alt: "Zgemma H9S SE kompakter 4K-UHD Receiver mit WLAN-Antennen",
    },
  },
];

export const otherFamilies = ["GigaBlue", "Octagon", "Edision", "AX/Mutant", "Formuler"];

export type FaqItem = { question: string; answer: string };

export const faqItems: FaqItem[] = [
  {
    question: "Was ist der Unterschied zwischen OSCam und iCam?",
    answer:
      "OSCam ist eine quelloffene Softcam, die auf Ihrem Enigma2-Receiver mit Kartenlesern, Readern und Clients kommuniziert und die Entschlüsselung über das DVB-API steuert. iCam ist kein eigenständiges Programm, sondern eine Erweiterung bestimmter OSCam-Builds, die für einige Sender ein zusätzliches Verfahren über einen Stream-Relay-Dienst nutzt. Ein iCam-fähiges Setup ist also immer ein OSCam-Setup mit passender Version und zusätzlicher Konfiguration.",
  },
  {
    question: "Worauf sollte ich bei einem OSCam Anbieter achten?",
    answer:
      "Ein seriöser OSCam Anbieter nennt klar, welche Receiver und Images er unterstützt, erklärt, welche Dateien er konfiguriert, und ist bei Problemen erreichbar. Achten Sie außerdem auf verständliche Anleitungen, transparente Kommunikation über den Leistungsumfang und darauf, dass Fragen vor einer Entscheidung ehrlich beantwortet werden. Vage Versprechen ohne technische Details sind ein Warnsignal.",
  },
  {
    question: "Was bedeutet OSCam Subscription genau?",
    answer:
      "Mit OSCam Subscription ist meist ein laufender Service rund um OSCam gemeint – etwa Einrichtung, Pflege der Konfiguration und technischer Support über einen bestimmten Zeitraum. Die Software OSCam selbst ist frei verfügbar. Wichtig: Für den Empfang verschlüsselter Pay-TV-Programme benötigen Sie in jedem Fall ein eigenes, rechtmäßig erworbenes Abonnement des jeweiligen Programmanbieters.",
  },
  {
    question: "Was macht ein OSCam iCam Anbieter – und was nicht?",
    answer:
      "Ein OSCam iCam Anbieter bietet Information, Einrichtung und technischen Support für OSCam und iCam auf Enigma2-Receivern. Die Software selbst ist Open Source; bezahlt wird die Dienstleistung. Zugangsdaten, Serverdaten oder Kanäle gehören nicht dazu: Der Empfang verschlüsselter Programme setzt immer ein eigenes, gültiges Abonnement beim jeweiligen Programmanbieter voraus. Umfang, Pakete und Preise finden Sie unter „OSCam iCam kaufen“.",
  },
  {
    question: "Läuft OSCam auf jedem Enigma2-Receiver?",
    answer:
      "Grundsätzlich lässt sich OSCam auf nahezu allen Enigma2-Receivern betreiben. Entscheidend sind die Prozessorarchitektur (ARM, AArch64 oder MIPS), die Version des Images und ob eine passende OSCam-Binary vorliegt. Ältere MIPS-Geräte werden von aktuellen Builds teilweise nicht mehr optimal unterstützt.",
  },
  {
    question: "Welche VU+ Receiver eignen sich für OSCam?",
    answer:
      "Alle aktuellen 4K-Modelle wie VU+ Uno 4K SE, Duo 4K, Solo 4K, Ultimo 4K oder Zero 4K eignen sich, sofern ein gepflegtes Image wie VTi oder OpenATV installiert ist. Details zu Installation und Besonderheiten finden Sie auf unserer Seite zu OSCam auf VU+.",
  },
  {
    question: "Gibt es Besonderheiten bei der Dreambox?",
    answer:
      "Ja. Dreambox-Modelle mit Dreambox OS (z. B. DM920, DM900, Dreambox Two) verwenden ein eigenes Paketsystem auf Basis von dpkg/apt, während viele andere Enigma2-Images opkg nutzen. Pakete und Pfade unterscheiden sich daher. Wer auf ein Community-Image wechselt, sollte die Konfigurationsdateien vorher sichern.",
  },
  {
    question: "Ist ein Zgemma Receiver für OSCam geeignet?",
    answer:
      "Ja, Zgemma-Modelle wie H9 Twin, H9S SE oder H7 laufen stabil mit OpenATV oder OpenPLi und unterstützen OSCam. Achten Sie auf ein aktuelles Image, da ältere Firmware-Stände gelegentlich Probleme mit Treibern oder dem DVB-API verursachen.",
  },
  {
    question: "Wie installiere ich OSCam auf meinem Receiver?",
    answer:
      "Am einfachsten über den Plugin-Browser bzw. den Softcam-Bereich Ihres Images. Alternativ wird OSCam per Terminal (SSH) mit dem Paketmanager installiert. Anschließend legen Sie die Konfigurationsdateien im passenden Ordner ab, aktivieren OSCam als Softcam und prüfen die Funktion im Webinterface. Eine Schritt-für-Schritt-Anleitung finden Sie unter „OSCam installieren“.",
  },
  {
    question: "Welche Konfigurationsdateien braucht OSCam?",
    answer:
      "Die wichtigsten Dateien sind oscam.conf (globale Einstellungen, Webinterface, DVB-API), oscam.server (Reader) und oscam.user (Clients und Benutzerrechte). Optional kommen oscam.dvbapi für Prioritäten, oscam.services und weitere Dateien hinzu. Bereits kleine Tippfehler können dazu führen, dass OSCam nicht startet.",
  },
  {
    question: "Warum zeigt OSCam „Card offline“ oder einen Timeout an?",
    answer:
      "Häufige Ursachen sind falsche Zugangsdaten in oscam.server, ein nicht erreichbarer Reader, Netzwerkprobleme oder eine OSCam-Version, die nicht zur Konfiguration passt. Das Log im Webinterface ist der beste Ausgangspunkt: Dort steht meist schon, an welcher Stelle die Verbindung scheitert.",
  },
  {
    question: "Wie erreiche ich den technischen Support?",
    answer:
      "Sie erreichen uns über das Kontaktformular oder per WhatsApp. Beschreiben Sie dabei Ihr Receiver-Modell, das installierte Image und die OSCam-Version – idealerweise mit einem Auszug aus dem Log. So können wir Ihre Frage gezielt und schnell beantworten.",
  },
];
