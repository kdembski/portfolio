import { FaLinkedin } from "react-icons/fa6";
import { LINKEDIN_URL } from "@/shared/links";
import type { Locale } from "@/shared/i18n/locale";

const labels = { en: "View on LinkedIn", pl: "Zobacz na LinkedInie" };

export default function LinkedinRecommendationsLink({ locale }: { locale: Locale }) {
  return (
    <a
      href={`${LINKEDIN_URL}/details/recommendations/`}
      className="inline-flex items-center gap-2 text-sm font-medium underline"
    >
      <FaLinkedin size={16} aria-hidden className="text-[#0A66C2] dark:text-[#4A9BE8]" />
      {labels[locale]}
    </a>
  );
}
