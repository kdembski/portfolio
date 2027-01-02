import type { en } from "@/app/_screens/projects/design-system/content.en";
import Token from "@/app/_screens/projects/design-system/Token";

export const pl: typeof en = {
  problem: {
    title: "Problem",
    body: (
      <p>
        Każdy projekt w firmie miał własną bibliotekę komponentów, budowaną i utrzymywaną osobno, więc ten sam przycisk
        czy tabela powstawały od nowa w każdym produkcie. Design i frontend coraz bardziej się rozjeżdżały. Spójności
        komponentów w Figmie i w kodzie trzeba było pilnować ręcznie, a każdy produkt potrzebował własnego wariantu
        stylów, więc jedna zmiana w przycisku oznaczała poprawki w wielu miejscach i wszędzie wkradały się drobne różnice.
      </p>
    ),
  },

  role: {
    title: "Moja rola",
    body: (
      <p>
        Zbudowałem design system w Currendzie od podstaw (2023 - obecnie): tokeny, bibliotekę komponentów, komponenty i
        plugin do Figmy, API, CLI i serwer MCP. Blisko współpracowałem z projektantami i frontend developerami i podejmowałem
        kluczowe decyzje, na przykład co powinno zostać nowym komponentem, jak implementować funkcje i kiedy wydać nową
        wersję.
      </p>
    ),
  },

  tokens: {
    title: "Tokeny jako jedyne źródło prawdy",
    body: (
      <p>
        Każda decyzja wizualna jest zapisana w tokenach, które są podzielone na trzy warstwy. Dwie globalne to warstwa
        brandowa, z surowymi wartościami takimi jak paleta kolorów, odstępy i typografia (
        <Token>global/color/primary/primary70</Token>), oraz warstwa semantyczna, która nazywa ich przeznaczenie (
        <Token>global/color/onSurface/primaryOnSurface</Token>). Warstwa komponentów odwołuje się do tokenów semantycznych
        według wariantu, typu, rozmiaru i stanu, na przykład{" "}
        <Token>button/color/solid/primary/enabled/bgColor</Token>. Tokeny są przechowywane w object storage we własnym
        formacie opartym na JSON i wersjonowane niezależnie od biblioteki komponentów, więc style i logika komponentów mogą
        zmieniać się osobno.
      </p>
    ),
    alts: {
      tokensPalette: "Warstwa brandowa: paleta koloru głównego z innymi wartościami dla każdego mode'u",
      tokensButton: "Warstwa komponentów: tokeny kolorów komponentu Button odwołujące się do tokenów semantycznych dla każdego mode'u",
      tokensInput: "Warstwa komponentów: tokeny kolorów komponentu Text Field odwołujące się do tokenów semantycznych dla każdego mode'u",
      tokensNotification: "Warstwa komponentów: tokeny kolorów komponentu Alert odwołujące się do tokenów semantycznych dla każdego mode'u",
    },
    caption:
      "Tokeny w Figma Variables, jedna kolumna na mode: paleta brandowa, a potem tokeny komponentów Button, Text Field i Alert. Kliknij zrzut ekranu, żeby go powiększyć.",
  },

  figma: {
    title: "Komponenty w Figmie",
    body: (
      <p>
        Każdy komponent w kodzie ma swój odpowiednik w Figmie. Każdy jest zbudowany z wariantów dla rozmiaru, typu, wariantu
        i stanu, a każda właściwość wizualna jest powiązana z tokenami komponentu. Przełączenie mode&apos;u zmienia wygląd całego
        projektu na inny produkt, więc projektanci pracują dokładnie na tym, co dostarcza frontend.
      </p>
    ),
    alts: {
      figmaList: "Projekt w Figmie z opublikowanymi plikami komponentów, jeden plik na komponent",
      figmaButton: "Warianty komponentu Button w Figmie: solid, outlined i text w każdym typie i stanie",
      figmaButtonIcon: "Warianty komponentu Button z samą ikoną w Figmie, w każdym typie i stanie",
      figmaPopup: "Warianty komponentu Popup w Figmie, zwykły i z akcentem ostrzegawczym",
      figmaNotification: "Warianty komponentu Alert w Figmie dla każdego statusu",
      figmaChip: "Warianty komponentu Chip w Figmie w każdym stanie",
      figmaTextField: "Warianty komponentu Text Field w Figmie: aktywny, wypełniony, wyłączony i z błędem",
      figmaDatePicker: "Komponent Date Picker w Figmie z wybranym dniem, dniem dzisiejszym i dniami wyłączonymi",
    },
    caption:
      "Opublikowane pliki komponentów w Figmie, a potem Button, Button z samą ikoną, Popup, Alert, Chip, Text Field i Date Picker, zbudowane z tych samych tokenów co kod.",
  },

  plugin: {
    title: "Plugin do Figmy",
    body: (
      <>
        <p>
          Plugin łączy Figmę z resztą design systemu. Konwertuje Figma Variables do własnego formatu tokenów opartego na
          JSON i pozwala projektantom przeglądać w nim tokeny dokładnie w takiej postaci, w jakiej zostaną opublikowane.
        </p>
        <p>
          Przed publikacją plugin porównuje lokalną wersję w Figmie z opublikowaną i wypisuje różnice, więc projektanci
          dokładnie wiedzą, jakie zmiany wysyłają. Następnie tokeny są walidowane i publikowane jako nowa wersja. Z tego
          samego pluginu publikuje się też zestawy ikon, również z listą zmian do wcześniejszego przejrzenia.
        </p>
        <p>
          Cały plugin jest napisany w React i Tailwind CSS, na bazie biblioteki <Token>create-figma-plugin</Token>.
        </p>
      </>
    ),
  },

  api: {
    title: "API i CLI",
    body: (
      <p>
        API i CLI znajdują się w jednym monorepo, razem ze wspólną paczką core. API w Expressie przechowuje w object storage
        każdą wersję tokenów każdego komponentu, waliduje je i udostępnia z podziałem na mode&apos;y. CLI zawiera komendy do
        inicjalizacji design systemu, aktualizacji wersji tokenów i budowania stylów komponentów. Aplikacje przypinają wersje
        tokenów dla każdego komponentu osobno, więc zmiana w designie trafia do nich celowo, nigdy przypadkiem.
      </p>
    ),
  },

  library: {
    title: "Biblioteka komponentów i Storybook",
    body: (
      <p>
        Biblioteka jest napisana w Vue 3 i TypeScripcie na bazie Vuetify 3. Każdy komponent korzysta wyłącznie ze stylów
        wygenerowanych na bazie tokenów. Storybook dokumentuje każdy komponent: ma interaktywny playground, pełne API propsów i
        przykłady użycia. Przykłady obejmują wygląd komponentów, czyli wszystkie warianty, typy i rozmiary, a także wiele
        sposobów, w jakie komponenty są używane w docelowych aplikacjach.
      </p>
    ),
    alts: {
      storybook: "Strona komponentu Text Editor w Storybooku z tabelą propsów",
      exampleButton: "Przykład użycia komponentu Button: siatka wariantów, typów i rozmiarów",
      exampleAsidePanel: "Przykład użycia komponentu Aside Panel: nawigacja z zagnieżdżonymi grupami, ikonami i licznikami",
      exampleTabs: "Przykład użycia komponentu Tabs: pionowe zakładki obok panelu z treścią",
      exampleSelect: "Przykład użycia komponentu Select: otwarta lista opcji z awatarami i ikonami informacji",
      exampleTimeline: "Przykład użycia komponentu Timeline: wpisy z datami oznaczone awatarem, kropką i ikoną, jeden z etykietą i jeden z przyciskiem",
      exampleAlert: "Przykład użycia komponentu Alert: alerty solid w każdym kolorze, z ikoną i przyciskiem zamknięcia",
    },
    caption:
      "Storybook: komponenty pogrupowane w kategorie, każdy z playgroundem i typowaną tabelą propsów, oraz przykłady użycia: wygląd komponentu Button, Aside Panel z zagnieżdżoną nawigacją, pionowe Tabs, Select z awatarami, Timeline i alerty solid.",
  },

  playground: {
    title: "Playground",
    body: (
      <p>
        Playground to aplikacja w Vue 3, w której każdy może napisać komponent w przeglądarce, na dowolnej wydanej wersji
        biblioteki i z dowolnym mode&apos;em, i od razu zobaczyć efekt. Developerzy odtwarzają w niej błędy znalezione w swoich
        aplikacjach, projektanci sprawdzają, jak konkretny wariant komponentu wygląda na frontendzie, a modele AI testują
        przypadki brzegowe podczas developmentu i przed wydaniami. Istnieje też wersja bez interfejsu, która kompiluje kod
        design systemu do jednego samodzielnego pliku HTML, stworzona z myślą o budowaniu prototypów przez modele AI.
      </p>
    ),
    alts: {
      playgroundButton: "Playground z kilkoma liniami kodu Vue po lewej i wyrenderowanym przyciskiem po prawej",
      playground: "Playground z kodem Vue po lewej i wyrenderowanym dashboardem po prawej",
    },
    caption:
      "Playground w najprostszym, podstawowym użyciu z jednym komponentem Button, a potem cały dashboard zbudowany wyłącznie z komponentów design systemu.",
  },

  mcp: {
    title: "Serwer MCP",
    body: (
      <>
        <p>
          Serwer MCP daje modelom AI wiedzę potrzebną do budowania interfejsów z design systemem. Dla każdego komponentu
          dostarcza pełną dokumentację: propsy, sloty, emity i przykłady użycia.
        </p>
        <p>
          Udostępnia też wytyczne, jak ogólnie korzystać z design systemu. Udokumentowane przykłady użycia mają
          pierwszeństwo przed dowolnym własnym użyciem komponentu, a stylowanie ma ustaloną kolejność:
        </p>
        <ol className="flex list-decimal flex-col gap-2 pl-6">
          <li>
            Podstawowe propsy, takie jak <Token>variant</Token>, <Token>size</Token> i <Token>type</Token>.
          </li>
          <li>
            Szczegółowe propsy, takie jak <Token>color</Token> i <Token>bg-color</Token>.
          </li>
          <li>Własne style dopiero na końcu: najpierw klasy utility, potem blok stylów.</li>
        </ol>
      </>
    ),
  },

  testing: {
    title: "Testy, walidacja i kontrola AI",
    body: (
      <p>
        Design system ma cały zestaw narzędzi, które pilnują standardów i walidują zmiany: od walidacji tokenów (nazewnictwo,
        kontrast i nie tylko), przez reguły ESLint i typowane propsy, po testy jednostkowe, integracyjne i regresji
        wizualnej. Razem z wytycznymi udostępnianymi przez serwer MCP utrzymują kod frontendowy generowany przez AI w ścisłych
        ramach.
      </p>
    ),
  },

  result: {
    title: "Efekt",
    body: (
      <>
        <p>
          Od pierwszego wydania w marcu 2024 biblioteka doczekała się 165 wersji i urosła do ponad 50 komponentów w 5
          wizualnych mode&apos;ach, używanych w 6 firmowych aplikacjach.
        </p>
        <p>
          Frontend i Figma pozostają zsynchronizowane dzięki wersjonowanym tokenom. Nowy wariant stylów to nowy Figma
          Mode, a nie nowy kod, zmiany w designie trafiają do aplikacji jedną komendą CLI, a zespół może prototypować z
          AI na prawdziwych komponentach.
        </p>
      </>
    ),
  },
};
