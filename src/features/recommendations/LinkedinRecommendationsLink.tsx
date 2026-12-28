import { FaLinkedin } from "react-icons/fa6";
import { LINKEDIN_URL } from "@/shared/links";

export default function LinkedinRecommendationsLink() {
  return (
    <a
      href={`${LINKEDIN_URL}/details/recommendations/`}
      className="inline-flex items-center gap-2 text-sm font-medium underline"
    >
      <FaLinkedin size={16} aria-hidden className="text-[#0A66C2] dark:text-[#4A9BE8]" />
      View on LinkedIn
    </a>
  );
}
