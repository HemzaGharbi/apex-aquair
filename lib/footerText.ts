import type { Lang } from "./i18n";

type FooterText = {
  about: string;
  servicesTitle: string;
  services: string[];
  supportTitle: string;
  faq: string;
  contact: string;
  emergency: string;
  legalTitle: string;
  mentions: string;
  privacy: string;
  security: string;
  terms: string;
  follow: string;
  rights: string;
};

export const footerText: Record<Lang, FooterText> = {
  fr: {
    about:
      "Installation, entretien et dépannage frigorifique et climatique, en mer comme à terre.",
    servicesTitle: "Services",
    services: ["Installation", "Dépannage", "Entretien", "Froid commercial"],
    supportTitle: "Support",
    faq: "FAQ",
    contact: "Contact",
    emergency: "Urgence WhatsApp",
    legalTitle: "Informations légales",
    mentions: "Mentions légales",
    privacy: "Politique de confidentialité",
    security: "Sécurité des données",
    terms: "Conditions générales",
    follow: "Suivez-nous",
    rights: "Tous droits réservés.",
  },
  en: {
    about:
      "Installation, maintenance and repair of HVAC and refrigeration, at sea and on land.",
    servicesTitle: "Services",
    services: [
      "Installation",
      "Repair",
      "Maintenance",
      "Commercial refrigeration",
    ],
    supportTitle: "Support",
    faq: "FAQ",
    contact: "Contact",
    emergency: "WhatsApp Emergency",
    legalTitle: "Legal",
    mentions: "Legal notice",
    privacy: "Privacy policy",
    security: "Data security",
    terms: "Terms & conditions",
    follow: "Follow us",
    rights: "All rights reserved.",
  },
  ru: {
    about:
      "Монтаж, обслуживание и ремонт систем кондиционирования и холода — на море и на суше.",
    servicesTitle: "Услуги",
    services: ["Монтаж", "Ремонт", "Обслуживание", "Коммерческий холод"],
    supportTitle: "Поддержка",
    faq: "Частые вопросы",
    contact: "Контакты",
    emergency: "Срочно в WhatsApp",
    legalTitle: "Правовая информация",
    mentions: "Юридическая информация",
    privacy: "Политика конфиденциальности",
    security: "Безопасность данных",
    terms: "Условия обслуживания",
    follow: "Мы в соцсетях",
    rights: "Все права защищены.",
  },
  ar: {
    about: "تركيب وصيانة وإصلاح التبريد والتكييف، في البحر والبر.",
    servicesTitle: "الخدمات",
    services: ["تركيب", "إصلاح", "صيانة دورية", "التبريد التجاري"],
    supportTitle: "الدعم",
    faq: "الأسئلة الشائعة",
    contact: "اتصل بنا",
    emergency: "طوارئ واتساب",
    legalTitle: "معلومات قانونية",
    mentions: "الإشعارات القانونية",
    privacy: "سياسة الخصوصية",
    security: "أمان البيانات",
    terms: "الشروط والأحكام",
    follow: "تابعنا",
    rights: "جميع الحقوق محفوظة.",
  },
};
