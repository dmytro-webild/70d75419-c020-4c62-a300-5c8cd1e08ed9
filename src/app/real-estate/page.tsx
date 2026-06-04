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

  <div id="real-estate-services" data-section="real-estate-services">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={false}
      products={[
        {
          id: "re-1",
          name: "EN: Purchase support | IT: Supporto all'acquisto | RU: Поддержка при покупке | UA: Підтримка при покупці",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/elderly-person-paying-coffee-cup_482257-87199.jpg",
          imageAlt: "Luxury Italian villa exterior",
        },
        {
          id: "re-2",
          name: "EN: Rental management | IT: Gestione affitti | RU: Управление арендой | UA: Управління орендою",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-using-laptop-minimal-decorated-room_23-2150407639.jpg",
          imageAlt: "Keys to a rental property",
        },
        {
          id: "re-3",
          name: "EN: Property management | IT: Gestione proprietà | RU: Управление недвижимостью | UA: Управління нерухомістю",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/real-estate-agents-front-house_23-2147653357.jpg",
          imageAlt: "Professional property manager inspecting a house",
        },
        {
          id: "re-4",
          name: "EN: Property condition control | IT: Controllo condizione proprietà | RU: Контроль состояния собственности | UA: Контроль стану власності",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/concentrated-interracial-successful-coworkers-work-together-annual-economic-report_273609-18029.jpg",
          imageAlt: "Home inspector checking property details",
        },
        {
          id: "re-5",
          name: "EN: Concierge service for tenants | IT: Servizio concierge per inquilini | RU: Консьерж-сервис для арендаторов | UA: Консьєрж-сервіс для орендарів",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/cell-background-businessman-love-wall_1157-3868.jpg",
          imageAlt: "Concierge attending to a tenant's needs",
        },
      ]}
      title="EN: Exclusive Real Estate Services in Italy | IT: Servizi Immobiliari Esclusivi in Italia | RU: Эксклюзивные услуги по недвижимости в Италии | UA: Ексклюзивні послуги з нерухомості в Італії"
      description="EN: Your trusted partner for luxury property transactions and management across Italy. | IT: Il vostro partner di fiducia per transazioni e gestione di proprietà di lusso in tutta Italia. | RU: Ваш надежный партнер для сделок с элитной недвижимостью и управления ею по всей Италии. | UA: Ваш надійний партнер для операцій з елітною нерухомістю та управління нею по всій Італії."
    />
  </div>

  <div id="real-estate-contact-cta" data-section="real-estate-contact-cta">
      <TextAbout
      useInvertedBackground={false}
      title="EN: Ready to Explore Italian Property Opportunities? | IT: Pronto ad Esplorare Opportunità Immobiliari Italiane? | RU: Готовы изучить возможности недвижимости в Италии? | UA: Готові досліджувати можливості нерухомості в Італії?"
      buttons={[
        {
          text: "EN: Discuss Your Needs | IT: Discuti le Tue Esigenze | RU: Обсудить ваши потребности | UA: Обговорити ваші потреби",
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
