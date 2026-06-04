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

  <div id="concierge-services" data-section="concierge-services">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={false}
      products={[
        {
          id: "con-1",
          name: "EN: Appointment organization | IT: Organizzazione appuntamenti | RU: Организация встреч | UA: Організація зустрічей",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-colleagues-discussing-work_23-2149411517.jpg",
          imageAlt: "Calendar and luxury planner",
        },
        {
          id: "con-2",
          name: "EN: Service booking | IT: Prenotazione servizi | RU: Бронирование услуг | UA: Бронювання послуг",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-wedding-reception-room-with-sea-view-through-windows_637285-8612.jpg",
          imageAlt: "Luxury restaurant reservation",
        },
        {
          id: "con-3",
          name: "EN: Small errands | IT: Piccole commissioni | RU: Мелкие поручения | UA: Дрібні доручення",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-hand-holding-phone-with-menu_23-2149357871.jpg",
          imageAlt: "Personal assistant handling errands",
        },
        {
          id: "con-4",
          name: "EN: Interpretation services | IT: Servizi di interpretariato | RU: Услуги переводчика | UA: Послуги перекладача",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-cafe-using-sign-language_23-2148740291.jpg",
          imageAlt: "Interpreter during a business meeting",
        },
        {
          id: "con-5",
          name: "EN: Staff recruitment | IT: Reclutamento personale | RU: Подбор персонала | UA: Підбір персоналу",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/lateral-view-waiter-who-is-serving-dinner-two-pretty-friends-women-elegant-restaurant-with-perfect-view-from-window_8353-10574.jpg",
          imageAlt: "Professional interviewing candidate",
        },
        {
          id: "con-6",
          name: "EN: Airport transfers | IT: Trasferimenti aeroportuali | RU: Трансферы в аэропорт | UA: Трансфери в аеропорт",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/business-colleagues-evaluating-performance-indicators-within-company_482257-115886.jpg",
          imageAlt: "Luxury car arriving at airport",
        },
        {
          id: "con-7",
          name: "EN: Car with driver | IT: Auto con autista | RU: Автомобиль с водителем | UA: Автомобіль з водієм",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-woman-blue-pajamas-sitting-bed-using-smartphone-pointing-with-index-finger-it-smiling-cheerfully-bedroom-interior-light-background_141793-45495.jpg",
          imageAlt: "Chauffeur opening car door",
        },
        {
          id: "con-8",
          name: "EN: Yacht rental | IT: Noleggio yacht | RU: Аренда яхт | UA: Оренда яхт",
          price: "ENQUIRE",
          imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-female-support-phone-operator-speaking-consulting-office_176420-957.jpg",
          imageAlt: "Luxury yacht in Italian waters",
        },
      ]}
      title="EN: Elite Concierge Services in Italy | IT: Servizi Concierge d'Élite in Italia | RU: Элитный консьерж-сервис в Италии | UA: Елітний консьєрж-сервіс в Італії"
      description="EN: Personalized support for an elevated Italian lifestyle, managed with absolute discretion. | IT: Supporto personalizzato per uno stile di vita italiano elevato, gestito con assoluta discrezione. | RU: Персонализированная поддержка для элитного итальянского образа жизни, управляемая с абсолютной конфиденциальностью. | UA: Персоналізована підтримка для елітного італійського способу життя, керована з абсолютною конфіденційністю."
    />
  </div>

  <div id="concierge-contact-cta" data-section="concierge-contact-cta">
      <TextAbout
      useInvertedBackground={false}
      title="EN: Elevate Your Lifestyle with Our Concierge Services | IT: Eleva il Tuo Stile di Vita con i Nostri Servizi Concierge | RU: Повысьте свой уровень жизни с помощью нашего консьерж-сервиса | UA: Підніміть свій рівень життя за допомогою нашого консьєрж-сервісу"
      buttons={[
        {
          text: "EN: Arrange Bespoke Service | IT: Organizza un Servizio Su Misura | RU: Заказать индивидуальный сервис | UA: Замовити індивідуальний сервіс",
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
