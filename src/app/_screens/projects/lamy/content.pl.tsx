import type { en } from "@/app/_screens/projects/lamy/content.en";
import Link from "@/shared/Link";
import { COMPANY_URL } from "@/app/_screens/projects/lamy/links";

export const pl: typeof en = {
  store: {
    title: "O sklepie",
    body: (
      <p>
        <Link href={COMPANY_URL}>Lamy</Link> to niemiecki producent piór wiecznych i innych przyborów do
        pisania. W czasie mojej pracy przy projekcie jego sklep internetowy działał na Magento, z
        osobnymi wersjami dla wielu krajów. Dziś niemiecki sklep oferuje ponad 200 produktów w ponad 1000 wariantów,
        takich jak kolory i grubości stalówek.
      </p>
    ),
  },

  role: {
    title: "Moja rola",
    body: (
      <>
        <p>
          Przez około półtora roku utrzymywałem i rozwijałem sklepy dla pięciu krajów: Niemiec, Francji, Hiszpanii,
          Portugalii i Australii. Była to praca fullstack z naciskiem na frontend.
        </p>
        <p>
          Po naszej stronie było trzech developerów, a zarządzanie produktem leżało po stronie Lamy. Z klientem
          współpracowaliśmy bezpośrednio, po angielsku.
        </p>
      </>
    ),
    alts: {
      christmasCard: "Odręcznie napisana po angielsku kartka świąteczna: Drogi Karolu, dziękujemy za Twoją świetną pracę dla Lamy w 2022 roku! Bez Twojego wsparcia w projekcie UX/UI nie dałybyśmy rady! Cieszymy się na kolejny rok i następne ekscytujące projekty dla Lamy! Wesołych Świąt i szczęśliwego Nowego Roku, Miriam i Nadine",
    },
    caption:
      "Kartka świąteczna od Lamy z 2022 roku: „Bez Twojego wsparcia w projekcie UX/UI nie dałybyśmy rady!”",
  },

  technology: {
    title: "Technologia i wydajność",
    body: (
      <>
        <p>
          Sklepy korzystały z motywu Luma w Magento. Na frontendzie pracowałem z Less, Knockout i jQuery, a na
          backendzie z PHP.
        </p>
        <p>
          Częścią pracy było przyspieszanie sklepów. Na podstawie Lighthouse i Core Web Vitals optymalizowałem obrazy,
          głównie przez konwersję do WebP, dodałem lazy loading i ograniczyłem liczbę skryptów ładowanych przez
          poszczególne strony.
        </p>
      </>
    ),
  },
};
