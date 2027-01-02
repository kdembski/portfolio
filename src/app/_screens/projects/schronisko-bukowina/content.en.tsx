import { STORE_URL } from "@/app/_screens/projects/schronisko-bukowina/links";
import Link from "@/shared/Link";

export const en = {
  store: {
    title: "About the store",
    body: (
      <p>
        <Link href={STORE_URL}>Schronisko Bukowina</Link> is a Polish food company that runs a
        restaurant and an online store with its own preserves and ready meals, Italian products and gift sets.
        Today the store lists around 7,000 products and, according to the company, handles up to 3,000 parcels a
        day.
      </p>
    ),
  },

  role: {
    title: "My role",
    body: (
      <p>
        It was a brand new store with a ready design. I built the entire frontend on my own, from the home page,
        through product lists and product pages, to the checkout, and maintained it after the launch. The team
        consisted of a project manager and two developers.
      </p>
    ),
  },

  technology: {
    title: "Technology and performance",
    body: (
      <>
        <p>
          The store runs on Magento with a custom theme based on Hyvä, which replaces Magento&apos;s default Luma
          frontend with Tailwind CSS and Alpine.js. We chose it because it is lighter and faster than Luma, which
          made it a great fit for a store of this size.
        </p>
        <p>
          On top of that, I used Lighthouse and Core Web Vitals to make the store even faster. Images are served
          mainly as WebP and loaded lazily, and each page loads only the scripts it needs.
        </p>
      </>
    ),
  },
};
