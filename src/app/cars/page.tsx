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

  <div id="cars-services" data-section="cars-services">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={false}
      products={[
        {
          id: "cars-1",
          name: "EN: Car buying and selling | IT: Acquisto e vendita auto | RU: Покупка и продажа автомобилей | UA: Купівля та продаж автомобілів",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-elegant-woman-car-salon_1157-21779.jpg",
          imageAlt: "Luxury car keys",
        },
        {
          id: "cars-2",
          name: "EN: Change of ownership (passaggio di proprietà) | IT: Passaggio di proprietà | RU: Изменение права собственности | UA: Зміна права власності",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-man-valet-holding-key_23-2149901404.jpg",
          imageAlt: "Car ownership transfer documents",
        },
        {
          id: "cars-3",
          name: "EN: Getting Italian license plates | IT: Ottenimento targhe italiane | RU: Получение итальянских номеров | UA: Отримання італійських номерів",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/financial-independent-woman-buying-new-car_23-2149571897.jpg",
          imageAlt: "Italian license plate",
        },
        {
          id: "cars-4",
          name: "EN: Insurance consulting | IT: Consulenza assicurativa | RU: Страховое консультирование | UA: Страхове консультування",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/delivery-guy-car-signing-document_23-2148546126.jpg",
          imageAlt: "Car insurance policy documents",
        },
      ]}
      title="EN: Premium Automotive Services in Italy | IT: Servizi Automobilistici Premium in Italia | RU: Премиум услуги по автомобилям в Италии | UA: Преміум послуги з автомобілів в Італії"
      description="EN: From seamless vehicle acquisition to complete registration and insurance solutions. | IT: Dall'acquisizione di veicoli senza problemi alla registrazione completa e alle soluzioni assicurative. | RU: От беспрепятственного приобретения транспортных средств до полного оформления и страховых решений. | UA: Від безперешкодного придбання транспортних засобів до повного оформлення та страхових рішень."
    />
  </div>

  <div id="cars-contact-cta" data-section="cars-contact-cta">
      <TextAbout
      useInvertedBackground={false}
      title="EN: Seeking to Manage Your Automotive Needs in Italy? | IT: Desideri Gestire le Tue Esigenze Automobilistiche in Italia? | RU: Хотите управлять своими автомобильными потребностями в Италии? | UA: Бажаєте керувати своїми автомобільними потребами в Італії?"
      buttons={[
        {
          text: "EN: Inquire About Services | IT: Informati sui Servizi | RU: Запросить информацию об услугах | UA: Запитати про послуги",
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
