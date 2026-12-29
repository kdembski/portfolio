import { LuMail } from "react-icons/lu";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { LINKEDIN_URL } from "@/shared/links";

// Lucide set (lu) has no brand logos, so GitHub/LinkedIn come from Font Awesome (fa6).
export const contacts = [
  { href: "mailto:krldembski@gmail.com", label: "Email", value: "krldembski@gmail.com", icon: LuMail },
  { href: "https://github.com/kdembski", label: "GitHub", value: "kdembski", icon: FaGithub },
  { href: LINKEDIN_URL, label: "LinkedIn", value: "karol-dembski", icon: FaLinkedin },
] as const;
