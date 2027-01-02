import { FaLinkedin } from "react-icons/fa6";
import Link from "@/shared/Link";
import { LINKEDIN_URL } from "@/shared/links";
import type { Locale } from "@/shared/i18n/locale";

const labels = { en: "View on LinkedIn", pl: "Zobacz na LinkedInie" };

export default function LinkedinRecommendationsLink({ locale }: { locale: Locale }) {
  return (
    <Link size="sm" href={`${LINKEDIN_URL}/details/recommendations/`}>
      <FaLinkedin size={16} aria-hidden className="text-[#0A66C2] dark:text-[#4A9BE8]" />
      {labels[locale]}
    </Link>
  );
}
