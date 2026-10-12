import { Navigation, Phone, type LucideIcon } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import type { IconType } from "react-icons";
import { getWhatsappUrl, mapsUrl, primaryPhone, type SiteContent } from "@/components/siteContent";

export type ContactAction = {
  key: "call" | "whatsapp" | "directions";
  label: string;
  href: string;
  external: boolean;
  Icon: LucideIcon | IconType;
  className: string;
};

// Colour pairs all meet WCAG AA contrast for white text or teal text on white.
export function getContactActions(actions: SiteContent["actions"]): ContactAction[] {
  return [
    {
      key: "call",
      label: actions.call,
      href: `tel:${primaryPhone.tel}`,
      external: false,
      Icon: Phone,
      className: "bg-teal-700 text-white hover:bg-teal-800 border-teal-700",
    },
    {
      key: "whatsapp",
      label: actions.whatsapp,
      href: getWhatsappUrl(actions.whatsappMessage),
      external: true,
      Icon: FaWhatsapp,
      className: "bg-green-700 text-white hover:bg-green-800 border-green-700",
    },
    {
      key: "directions",
      label: actions.directions,
      href: mapsUrl,
      external: true,
      Icon: Navigation,
      className: "bg-white text-teal-800 hover:bg-teal-50 border-teal-700",
    },
  ];
}

export function externalLinkProps(external: boolean) {
  return external ? { target: "_blank", rel: "noopener noreferrer" } : {};
}
