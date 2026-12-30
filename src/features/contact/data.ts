import { LuMail, LuPhone } from "react-icons/lu";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { LINKEDIN_URL } from "@/shared/links";

export const EMAIL = "krldembski@gmail.com";

// Lucide set (lu) has no brand logos, so GitHub/LinkedIn come from Font Awesome (fa6).
export const contacts = [
  { href: `mailto:${EMAIL}`, label: EMAIL, icon: LuMail },
  { href: "tel:+48732259105", label: "+48 732 259 105", icon: LuPhone },
  { href: "https://github.com/kdembski", label: "GitHub", icon: FaGithub },
  { href: LINKEDIN_URL, label: "LinkedIn", icon: FaLinkedin },
] as const;
