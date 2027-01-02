import { COMPANY_URL } from "@/app/_screens/projects/lamy/links";
import Link from "@/shared/Link";

export const en = {
  store: {
    title: "About the store",
    body: (
      <p>
        <Link href={COMPANY_URL}>Lamy</Link> is a German maker of fountain pens and other writing
        instruments. During my time on the project its online store ran on Magento, with separate
        versions for many countries. Today the German store lists more than 200 products in over 1,000 variants, such as
        colors and nib grades.
      </p>
    ),
  },

  role: {
    title: "My role",
    body: (
      <>
        <p>
          For about a year and a half I maintained and developed the stores for five countries: Germany, France,
          Spain, Portugal and Australia. It was fullstack work with a focus on the frontend.
        </p>
        <p>
          There were three developers on our side, while product management was on Lamy&apos;s side. We worked with
          the client directly, in English.
        </p>
      </>
    ),
    alts: {
      christmasCard: "Handwritten Christmas card: Dear Karol, Thank you for your great work for Lamy in 2022! Without your support on the UX/UI project we wouldn't have made it! We are looking forward to continuing next year with more exciting projects for Lamy! Have a merry Christmas and a happy new year, Miriam & Nadine",
    },
    caption:
      "A Christmas card from Lamy, 2022: “Without your support on the UX/UI project we wouldn't have made it!”",
  },

  technology: {
    title: "Technology and performance",
    body: (
      <>
        <p>
          The stores used Magento&apos;s Luma theme. On the frontend I worked with Less, Knockout and jQuery, and on
          the backend with PHP.
        </p>
        <p>
          Part of the work was making the stores faster. Guided by Lighthouse and Core Web Vitals, I optimized
          images, mainly by converting them to WebP, added lazy loading and limited the JavaScript loaded on each
          page to the scripts it needs.
        </p>
      </>
    ),
  },
};
