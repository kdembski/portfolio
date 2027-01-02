import type { Localized } from "@/shared/i18n/locale";

// `quotes`: short quotes shown on the home page, translated for the English version; passages that are apart in the original are separate quotes.
// `highlight`: a quote shown in the home page header instead of in `quotes`.
export type Recommendation = {
  name: string;
  headline: string;
  context: Localized;
  quotes?: Localized<string[]>;
  highlight?: Localized;
  text: string;
};

// From LinkedIn, quoted in the original Polish. Line breaks are kept (whitespace-pre-line).
export const recommendations: Recommendation[] = [
  {
    name: "Yevhen Shershen",
    headline: "AI Frontend Developer",
    context: { en: "Currenda, different team", pl: "Currenda, inny zespół" },
    quotes: {
      en: ["He doesn't stop at completing the task: he looks at the problem more broadly, proposes a good solution and makes sure it is well thought out, scalable and easy to build on."],
      pl: ["Nie ogranicza się tylko do realizacji zadania — potrafi spojrzeć na problem szerzej, zaproponować dobre rozwiązanie i zadbać o to, aby było ono przemyślane, skalowalne i wygodne w dalszym rozwoju."],
    },
    text: `Miałem przyjemność pracować z Karolem i mogę z pełnym przekonaniem powiedzieć, że jest świetnym specjalistą oraz osobą, z którą po prostu bardzo dobrze się współpracuje.

Karol wyróżnia się bardzo dobrą znajomością frontendu, szczególnie TypeScriptu i Vue, a także dużą dbałością o jakość kodu, architekturę i doświadczenie użytkownika. Nie ogranicza się tylko do realizacji zadania — potrafi spojrzeć na problem szerzej, zaproponować dobre rozwiązanie i zadbać o to, aby było ono przemyślane, skalowalne i wygodne w dalszym rozwoju.

Bardzo cenię również jego podejście do współpracy. Karol jest komunikatywny, otwarty na dyskusję i zawsze można liczyć na jego pomoc czy merytoryczną opinię. Praca z nim jest komfortowa i przyjemna.

To osoba, która łączy solidne kompetencje techniczne z odpowiedzialnością, zaangażowaniem i bardzo dobrym podejściem do ludzi. Zdecydowanie uważam Karola za profesjonalistę w swoim fachu i z przyjemnością poleciłbym go każdemu zespołowi poszukującemu doświadczonego i wartościowego Developera.`,
  },
  {
    name: "Michał Sipiński",
    headline: "Frontend Developer",
    context: { en: "Currenda, different team", pl: "Currenda, inny zespół" },
    quotes: {
      en: ["Karol came to Currenda and built a modern component library the way it should be done…"],
      pl: ["Karol przyszedł do Currendy i stworzył nowoczesną bibliotekę komponentów tak jak to powinno się robić…"],
    },
    highlight: {
      en: "The time from a request to delivery is usually shorter than the meetings with the business about naming the services.",
      pl: "Czas od zgłoszenia potrzeby do realizacji zazwyczaj jest krótszy niż spotkania z biznesem na temat ustalania nazw usług.",
    },
    text: `Karol przyszedł do Currendy i stworzył nowoczesną bibliotekę komponentów tak jak to powinno się robić - zintegrowaną z Design System firmy, przyjemną w używaniu, rozszerzalną o niekiedy zbyt oryginalne pomysły projektantów i świetnie udokumentowaną.

Technicznie to magik w Typescript i Vue, a do tego mocno skupiony na tym, żeby interfejs był przyjazny użytkownikowi w praktyce, a nie tylko ładnie wyglądał na makiecie.

Co jednak jest dla mnie chyba najbardziej imponujące to szybkość dowożenia tematów. Czas od zgłoszenia potrzeby do realizacji zazwyczaj jest krótszy niż spotkania z biznesem na temat ustalania nazw usług. Nie mam też na myśli czasów AI, to jest doświadczenie z Karolem sprzed ery promptowania.

Oczywista rekomendacja, polecam.`,
  },
  {
    name: "Marta Probierz",
    headline: "Frontend Software Engineer II at Capital.com",
    context: { en: "Virtua, different team", pl: "Virtua, inny zespół" },
    text: `Pracowaliśmy z Karolem w jednej firmie przez prawie rok i była to dla mnie niezwykle inspirująca i pozytywna współpraca.

Karol to osoba o wszechstronnych umiejętnościach w obszarze frontendu. Jego zaangażowanie i pasja są nie do przecenienia.
Jednym z największych atutów Karola jest jego zdolność do efektywnej komunikacji i współpracy w zespole. Zawsze chętnie dzielił się swoją wiedzą i doświadczeniem. Ponadto cechuje go zdolność do podejmowania wyzwań i szybkiego rozwiązywania problemów.

Dodatkowo, Karol jest osobą pozytywną, pełną energii i wrażliwości na potrzeby innych. Zawsze służył pomocą, gdy ktoś jej potrzebował, co przyczyniało się do tworzenia przyjaznej atmosfery w zespole.

Wierzę, że każda firma z przyjemnością powita Karola w swoim zespole. Jego zdolności i pozytywne podejście do pracy sprawią, że stanie się cennym nabytkiem dla każdej organizacji.

Życzę Karolowi dalszych sukcesów w jego zawodowej karierze jako Frontend Developer. Jestem przekonana, że osiągnie wiele wspaniałych rzeczy i będzie inspiracją dla innych.`,
  },
  {
    name: "Angelika Chochorowska",
    headline: "Frontend Developer at Eviden",
    context: { en: "Virtua, same team", pl: "Virtua, ten sam zespół" },
    text: `Nieczęsto spotyka się tak utalentowanego Frontend Developera jak Karol. Pracowaliśmy w jednym zespole prawie 2 lata. W tym czasie, mogłam obserwować jak rozwija swoje kompetencje programistyczne. Już w trakcie stażu, dało się zauważyć, że Karol przywiązuje ogromną wagę do jakości swojego kodu. Jest on osobą wyraźnie zafascynowaną programowaniem, śledzi najnowsze frontendowe trendy, posiada ogromną wiedzę z zakresu HTML, CSS, JS i Vue, szybko rozwiązuje problemy.

Karol jest bardzo kreatywny, szybko zauważa możliwości refactoru istniejącego kodu, w swojej pracy jest staranny i stosuje dobre praktyki w pisaniu. Poza tym ma wysoce rozwinięty zmysł estetyczny i proponuje własne rozwiązania problemów. Karol chętnie dzieli się swoją wiedzą, pomaga innym. Poza tym ma świetne poczucie humoru, potrafi żartem rozładować atmosferę :)

Cieszę się, że miałam okazję współpracować z Karolem i uważam, że posiadanie go w swoim zespole, będzie spełnieniem marzeń każdego Team Lidera.`,
  },
];
