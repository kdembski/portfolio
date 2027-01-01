import type { en } from "@/app/_screens/projects/price-monitor/content.en";
import { ADMIN_REPO_URL, SCRAPER_REPO_URL, SERVER_REPO_URL } from "@/app/_screens/projects/price-monitor/links";

export const pl: typeof en = {
  idea: {
    title: "Pomysł",
    body: (
      <p>
        Ten sam produkt może kosztować w jednym sklepie Amazon znacznie mniej niż w pozostałych albo na krótko spaść
        dużo poniżej swojej zwykłej ceny. Pomysł polega na automatycznym wychwytywaniu takich momentów: system przez całą
        dobę obserwuje dziesiątki milionów produktów w wielu krajach i wybiera ceny, które się wyróżniają. Większości
        niskich cen i tak nie warto wykorzystywać, dlatego AI porównuje każdą obiecującą z ofertami polskich sklepów.
        Dzięki temu docierają do mnie tylko okazje z realną szansą na zysk, póki są jeszcze dostępne.
      </p>
    ),
  },

  role: {
    title: "Moja rola",
    body: (
      <p>
        Prywatny projekt (2024 - obecnie), który w całości zaprojektowałem, zbudowałem i utrzymuję: scrapery, backend,
        panel administracyjny, analizę AI i serwery, na których to wszystko działa. Dziś monitoruje około 45 milionów
        produktów w 10 sklepach Amazon i wykonuje ponad 100 milionów zapytań dziennie.
      </p>
    ),
  },

  architecture: {
    title: "Architektura",
    body: (
      <p>
        System składa się z trzech aplikacji: <a href={SCRAPER_REPO_URL} className="underline">scrapera</a>,{" "}
        <a href={SERVER_REPO_URL} className="underline">serwera</a> i{" "}
        <a href={ADMIN_REPO_URL} className="underline">panelu administracyjnego</a>. Scrapery są bezstanowe. Pobierają
        zadania z serwera, odsyłają wyniki i niczego nie przechowują lokalnie, więc zwiększenie mocy oznacza uruchomienie
        kolejnego kontenera. Serwer to modularne API w Expressie z Prismą i MySQL, a osobny proces worker wykonuje zadania
        cykliczne, dzięki czemu raporty, czyszczenie danych i kopie zapasowe nie obciążają procesu, który odbiera ceny.
      </p>
    ),
  },

  scraping: {
    title: "Scraping",
    body: (
      <>
        <p>
          <a href={SCRAPER_REPO_URL} className="underline">Jeden kod w TypeScripcie</a> obsługuje cztery serwisy i kilka
          trybów. Dwa działają bez przerwy: jeden przegląda listy w kategoriach, żeby odkrywać nowe produkty, a drugi
          sprawdza cenę każdego znanego produktu w każdym kraju. Pozostałe działają na żądanie i pobierają szczegóły
          produktów albo przeszukują polskie sklepy, gdy poprosi o to serwer. Scrapery są rozproszone w sieci sześciu
          serwerów.
        </p>
        <p>
          Przy tej skali liczy się każdy bajt i każde połączenie. Zapytania idą przez ponownie używane połączenia HTTP/2,
          bezpośrednio lub przez rotujące proxy, a pobieranie kończy się, gdy tylko dotrze potrzebna część strony. Każdy
          kraj ma własne trasy z priorytetami i trasą zapasową, a trasa, która zaczyna zawodzić, jest automatycznie
          wstrzymywana. Częstotliwość zapytań, współbieżność i wielkość paczek ustawia się na serwerze, a działające
          scrapery przejmują zmiany w ciągu minuty, bez restartu.
        </p>
      </>
    ),
  },

  storage: {
    title: "Przechowywanie miliardów cen",
    body: (
      <>
        <p>
          Baza zawiera około 2 miliardów cen. Nowy wiersz powstaje tylko wtedy, gdy cena się zmieni, w przeciwnym razie
          ostatni jest jedynie oznaczany jako ponownie widziany. Wyniki przychodzą w paczkach z kluczem idempotencji, więc
          paczka powtórzona po błędzie sieci nie zapisze się dwa razy, a jedna nieprawidłowa cena nie odrzuca pozostałych.
          Stare dane są cyklicznie usuwane.
        </p>
        <p>
          Reguły wykluczeń nie wpuszczają do kolejki akcesoriów, części zamiennych i innych mało wartościowych produktów.
          Mają własną, niewielką składnię z alternatywami, symbolami wieloznacznymi i wyjątkami, a zmieniona reguła jest
          ponownie dopasowywana tylko do produktów, na które może mieć wpływ.
        </p>
      </>
    ),
  },

  anomalies: {
    title: "Wykrywanie anomalii",
    body: (
      <p>
        Każdą zapisaną cenę sprawdzają w tle dwa detektory. Detektor odstających krajów przelicza ceny na jedną walutę i
        porównuje najtańszy kraj z ważoną medianą pozostałych. Detektor spadków porównuje nową cenę z najniższą
        wcześniejszą. Progi, zakresy cen i kanały docelowe to reguły przechowywane w bazie, więc można je dostrajać bez
        wdrożenia. Trafienie jest od razu wysyłane na Discorda albo najpierw przechodzi przez weryfikację okazji przez AI,
        a odstający kraj jest zgłaszany ponownie dopiero wtedy, gdy cena spadnie jeszcze bardziej.
      </p>
    ),
  },

  dealCheck: {
    title: "Weryfikacja okazji przez AI",
    body: (
      <>
        <p>
          Weryfikacja szacuje, ile produkt jest naprawdę wart w Polsce i czy da się go odsprzedać z zyskiem. Działa jako
          pipeline trzech modeli Claude, z których każdy został dobrany do swojego zadania:
        </p>
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            Sonnet czyta szczegóły produktu i pisze zapytania, które scrapery uruchamiają na Ceneo, Skąpcu i Allegro.
          </li>
          <li>Haiku porównuje zdjęcia produktów i odrzuca oferty, które przedstawiają coś innego.</li>
          <li>
            Opus wybiera oferty tego samego produktu, ustala wielkości opakowań, ocenia każde dopasowanie i podaje własną
            wycenę.
          </li>
        </ul>
        <p>
          Modele nigdy nie podejmują ostatecznej decyzji. Ich odpowiedzi mają ścisły schemat JSON, a zwykły, przetestowany
          kod zamienia je na cenę sprzedaży, zysk, zwrot i werdykt: kupuj, może albo nie. Tylko dwa pierwsze trafiają na
          Discorda, co odfiltrowuje około 80% sprawdzonych alertów. Modele działają bez żadnych narzędzi i bez dostępu do
          sekretów serwera, więc instrukcje ukryte na pobranej stronie nie mogą niczego uruchomić ani spowodować wycieku
          danych. Każda weryfikacja jest zapisywana razem ze źródłami i uzasadnieniem, dzięki czemu łatwo prześledzić błędne
          werdykty i ulepszać prompty.
        </p>
      </>
    ),
    alts: {
      dealAlert: "Alert na Discordzie z werdyktem „może” dla zestawu markerów: ceny Amazon w pięciu krajach, szacowana wartość w Polsce i dwie dopasowane oferty z Allegro",
      allegroOffer: "Oferta tego samego zestawu markerów na Allegro za 119 zł",
    },
    caption:
      "Alert na Discordzie dla zestawu markerów za 44,89 zł, wycenionego na 125,20 zł, i jedna z ofert Allegro, na których oparto wycenę.",
  },

  adminPanel: {
    title: "Panel administracyjny",
    body: (
      <p>
        <a href={ADMIN_REPO_URL} className="underline">Panel w Angularze</a>, zbudowany z użyciem sygnałów, NgRx SignalStore
        i Angular Material, pokazuje, co robi system. Widok ogólny obejmuje sprawdzone produkty, nowe i usunięte produkty
        oraz wysłane anomalie. Widok scraperów pokazuje stan i obciążenie każdego z nich, a także liczbę prób na produkt,
        odsetek captchy i błędów, zmarnowane zapytania i transfer.
      </p>
    ),
  },

  operations: {
    title: "Testy, wdrożenia i utrzymanie ze wsparciem AI",
    body: (
      <>
        <p>
          Trzy repozytoria pokrywa ponad 2000 automatycznych testów, od jednostkowych, przez integracyjne na prawdziwym
          MySQL w kontenerze, po testy end-to-end scrapera na fałszywym sklepie. Każdy push na główną gałąź przechodzi przez
          CI, a potem jest automatycznie wdrażany za pomocą Docker Compose.
        </p>
        <p>
          Repozytoria zawierają też skille dla agentów AI. Agent z dostępem tylko do odczytu do danych produkcyjnych może
          przeprowadzić pełną kontrolę stanu systemu, wyjaśnić spadek przepustowości albo przejrzeć wcześniejsze werdykty.
          Potrafi też przygotować szkice reguł wykluczeń i przetestować je na produkcyjnym mechanizmie dopasowywania.
        </p>
      </>
    ),
  },

  result: {
    title: "Efekt",
    body: (
      <p>
        System, który działa przez całą dobę i sprawdza dziesiątki milionów cen dziennie. Weryfikacja przez AI zawęża alerty
        do kilkudziesięciu okazji dziennie, każdej z wyceną i ofertami, na których się opiera. Moc, reguły wykrywania i limity
        scrapowania można zmieniać w trakcie działania.
      </p>
    ),
  },
};
