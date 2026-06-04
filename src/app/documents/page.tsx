"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="small"
        sizing="largeSizeMediumTitles"
        background="blurBottom"
        cardStyle="soft-shadow"
        primaryButtonStyle="flat"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "/",
        },
        {
          name: "Documents",
          id: "/documents",
        },
        {
          name: "Real Estate",
          id: "/real-estate",
        },
        {
          name: "Cars",
          id: "/cars",
        },
        {
          name: "Concierge",
          id: "/concierge",
        },
        {
          name: "Contact",
          id: "/contact",
        },
      ]}
      brandName="Bonanno Executive"
    />
  </div>

  <div id="documents-services" data-section="documents-services">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={false}
      products={[
        {
          id: "docs-1",
          name: "EN: Legalisation of documents (Apostille) | IT: Legalizzazione documenti (Apostille) | RU: Легализация документов (Апостиль) | UA: Легалізація документів (Апостиль)",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/person-taking-driver-s-license-exam_23-2149891380.jpg",
          imageAlt: "Documents with Apostille seal",
        },
        {
          id: "docs-2",
          name: "EN: Residence permit (ВНЖ) | IT: Permesso di soggiorno (ВНЖ) | RU: Вид на жительство (ВНЖ) | UA: Посвідка на проживання (ВНЖ)",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/visa-application-composition-with-american-flag_23-2149117793.jpg",
          imageAlt: "Italian residence permit card",
        },
        {
          id: "docs-3",
          name: "EN: Citizenship | IT: Cittadinanza | RU: Гражданство | UA: Громадянство",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/visa-application-travel-form-concept_53876-122710.jpg",
          imageAlt: "Italian flag and citizenship documents",
        },
        {
          id: "docs-4",
          name: "EN: Driving license exchange | IT: Scambio patente di guida | RU: Обмен водительского удостоверения | UA: Обмін водійського посвідчення",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/person-using-wax-seal-graduation-diploma-certificate_23-2148769702.jpg",
          imageAlt: "Italian and foreign driving licenses",
        },
        {
          id: "docs-5",
          name: "EN: Document translation | IT: Traduzione documenti | RU: Перевод документов | UA: Переклад документів",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/scenery-designers-work_23-2149741794.jpg",
          imageAlt: "Translated legal documents",
        },
        {
          id: "docs-6",
          name: "EN: Legal appeals | IT: Ricorsi legali | RU: Правовые апелляции | UA: Правові апеляції",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hand-holding-marker_23-2148542354.jpg",
          imageAlt: "Gavel and law books",
        },
        {
          id: "docs-7",
          name: "EN: Legal consulting | IT: Consulenza legale | RU: Юридические консультации | UA: Юридичні консультації",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/hand-with-pen-application-form_1232-2477.jpg",
          imageAlt: "Lawyer consulting client",
        },
        {
          id: "docs-8",
          name: "EN: Codice fiscale (tax code) | IT: Codice fiscale (codice fiscale) | RU: Codice fiscale (налоговый код) | UA: Codice fiscale (податковий код)",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/dictionary-definition-word_93675-128780.jpg",
          imageAlt: "Italian tax code document",
        },
        {
          id: "docs-9",
          name: "EN: Tessera sanitaria (health card) | IT: Tessera sanitaria (tessera sanitaria) | RU: Tessera sanitaria (медицинская карта) | UA: Tessera sanitaria (медична картка)",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/visa-application-composition-with-france-spain-flag_23-2149117809.jpg",
          imageAlt: "Italian health insurance card",
        },
        {
          id: "docs-10",
          name: "EN: Residenza registration | IT: Registrazione residenza | RU: Регистрация по месту жительства | UA: Реєстрація місця проживання",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/showroom-agent-showing-client-color-swatch-picking-hue-car-paint_482257-118292.jpg",
          imageAlt: "Italian residency certificate",
        },
        {
          id: "docs-11",
          name: "EN: SPID activation | IT: Attivazione SPID | RU: Активация SPID | UA: Активація SPID",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/green-cards-map-top-view_23-2149828143.jpg",
          imageAlt: "SPID digital identity login screen",
        },
        {
          id: "docs-12",
          name: "EN: Assistance with INPS, INAIL, Poste Italiane | IT: Assistenza con INPS, INAIL, Poste Italiane | RU: Помощь с INPS, INAIL, Poste Italiane | UA: Допомога з INPS, INAIL, Poste Italiane",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-man-signing-divorce-contract_23-2148536068.jpg",
          imageAlt: "Logos of INPS, INAIL, Poste Italiane",
        },
      ]}
      title="EN: Document & Legal Assistance | IT: Assistenza Documentale e Legale | RU: Документальная и правовая помощь | UA: Документальна та правова допомога"
      description="EN: Navigating Italian bureaucracy can be complex. We simplify every step for your peace of mind. | IT: Navigare nella burocrazia italiana può essere complesso. Semplifichiamo ogni passaggio per la vostra tranquillità. | RU: Навигация по итальянской бюрократии может быть сложной. Мы упрощаем каждый шаг для вашего спокойствия. | UA: Навігація по італійській бюрократії може бути складною. Ми спрощуємо кожен крок для вашого спокою."
    />
  </div>

  <div id="documents-contact-cta" data-section="documents-contact-cta">
      <TextAbout
      useInvertedBackground={false}
      title="EN: Need Assistance with Your Documents in Italy? | IT: Hai Bisogno di Assistenza per i Tuoi Documenti in Italia? | RU: Нужна помощь с документами в Италии? | UA: Потрібна допомога з документами в Італії?"
      buttons={[
        {
          text: "EN: Request a Consultation | IT: Richiedi una Consulenza | RU: Запросить консультацию | UA: Замовити консультацію",
          href: "/contact",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "EN: Home | IT: Home | RU: Главная | UA: Головна",
              href: "/",
            },
            {
              label: "EN: Documents | IT: Documenti | RU: Документы | UA: Документи",
              href: "/documents",
            },
            {
              label: "EN: Real Estate | IT: Immobiliare | RU: Недвижимость | UA: Нерухомість",
              href: "/real-estate",
            },
          ],
        },
        {
          items: [
            {
              label: "EN: Cars | IT: Auto | RU: Автомобили | UA: Автомобілі",
              href: "/cars",
            },
            {
              label: "EN: Concierge | IT: Concierge | RU: Консьерж | UA: Консьєрж",
              href: "/concierge",
            },
            {
              label: "EN: Contact | IT: Contatti | RU: Контакты | UA: Контакти",
              href: "/contact",
            },
          ],
        },
        {
          items: [
            {
              label: "LinkedIn",
              href: "https://linkedin.com",
            },
            {
              label: "Instagram",
              href: "https://instagram.com",
            },
            {
              label: "Telegram",
              href: "https://t.me/bonannoexecutive",
            },
          ],
        },
      ]}
      logoText="Bonanno Executive"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
