import { Clock, Mail, Phone } from "lucide-react";

export const HEADER_LINKS = [
  {
    label: "होम",
    href: "/",
  },
  {
    label: "हमारे बारे में",
    href: "/about",
  },
  {
    label: "सेवा सुविधाएं",
    href: "/care-services",
  },
  {
    label: "मूल्य सूची",
    href: "/pricing",
  },
  {
    label: "संपर्क करें",
    href: "/contact-us",
  },
];

export const CONTACT_INFO = [
  {
    icon: Phone,
    title: "फोन नंबर",
    value: [
      "9560497379 ",
      " 9162724570"
    ],
  },
  {
    icon: Mail,
    title: "ईमेल पता",
    value: "support@yourcompany.com",
  },
  {
    icon: Clock,
    title: "कार्य समय",
    value: "सोम–शुक्र, सुबह 9 बजे–शाम 5 बजे",
  },
];
