import type { en } from "@/app/_screens/projects/schronisko-bukowina/content.en";
import Link from "@/shared/Link";
import { STORE_URL } from "@/app/_screens/projects/schronisko-bukowina/links";

export const pl: typeof en = {
  store: {
    title: "O sklepie",
    body: (
      <p>
        <Link href={STORE_URL}>Schronisko Bukowina</Link> to polska firma spożywcza, która prowadzi
        restaurację i sklep internetowy z własnymi przetworami i daniami gotowymi, włoskimi produktami i zestawami
        prezentowymi. Dziś w sklepie jest około 7000 produktów, a według firmy obsługuje on do 3000 paczek dziennie.
      </p>
    ),
  },

  role: {
    title: "Moja rola",
    body: (
      <p>
        Był to zupełnie nowy sklep z gotowym projektem graficznym. Samodzielnie zbudowałem cały frontend, od strony
        głównej, przez listy i strony produktów, po proces zamówienia, i utrzymywałem go po uruchomieniu. Zespół
        składał się z project managera i dwóch developerów.
      </p>
    ),
  },

  technology: {
    title: "Technologia i wydajność",
    body: (
      <>
        <p>
          Sklep działa na Magento z własnym motywem opartym na Hyvä, który zastępuje domyślny frontend Magento, Lumę,
          przez Tailwind CSS i Alpine.js. Wybraliśmy go, bo jest lżejszy i szybszy od Lumy, dzięki czemu świetnie pasował
          do sklepu tej wielkości.
        </p>
        <p>
          Dodatkowo, korzystając z Lighthouse i Core Web Vitals, jeszcze bardziej przyspieszyłem sklep. Obrazy są
          serwowane głównie w formacie WebP i ładowane leniwie, a każda strona ładuje tylko potrzebne jej skrypty.
        </p>
      </>
    ),
  },
};
