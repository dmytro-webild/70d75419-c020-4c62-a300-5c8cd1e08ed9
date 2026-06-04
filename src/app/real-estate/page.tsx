"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Home } from "lucide-react";

export default function RealEstatePage() {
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
              { name: "Home", id: "/" },
              { name: "Documents", id: "/documents" },
              { name: "Real Estate", id: "/real-estate" },
              { name: "Cars", id: "/cars" },
              { name: "Concierge", id: "/concierge" },
              { name: "Contact", id: "/contact" },
            ]}
            brandName="Bonanno Executive"
          />
        </div>

        <div id="hero" data-section="hero">
          <HeroOverlayTestimonial
            title="EN: Elite Real Estate Services in Italy | IT: Servizi Immobiliari d'Élite in Italia | RU: Элитные услуги по недвижимости в Италии | UA: Елітні послуги з нерухомості в Італії"
            description="EN: Discover and secure your dream property in Italy with Bonanno Executive. We provide tailored services for buying, selling, and managing luxury real estate with unparalleled market insight and discretion. | IT: Scoprite e assicurate la vostra proprietà da sogno in Italia con Bonanno Executive. Offriamo servizi su misura per l'acquisto, la vendita e la gestione di immobili di lusso con un'impareggiabile conoscenza del mercato e discrezione. | RU: Откройте для себя и приобретите недвижимость вашей мечты в Италии с Bonanno Executive. Мы предоставляем индивидуальные услуги по покупке, продаже и управлению элитной недвижимостью с непревзойденным знанием рынка и конфиденциальностью. | UA: Відкрийте для себе та забезпечте нерухомість своєї мрії в Італії з Bonanno Executive. Ми надаємо індивідуальні послуги з купівлі, продажу та управління елітною нерухомістю з неперевершеним знанням ринку та конфіденційністю."
            testimonials={[
              {
                name: "David L.",                handle: "@DLux",                testimonial: "Bonanno Executive's expertise in Italian luxury real estate is exceptional. They found me the perfect villa and handled every detail with utmost professionalism. | IT: L'esperienza di Bonanno Executive nel settore immobiliare di lusso italiano è eccezionale. Mi hanno trovato la villa perfetta e hanno gestito ogni dettaglio con la massima professionalità.",                rating: 5,
                imageSrc: "http://img.b2bpic.net/free-photo/elegant-businessman-hotel-lobby_23-2149661570.jpg?_wi=1",                imageAlt: "Man in a suit in a luxury setting"
              }
            ]}
            buttons={[
              {
                text: "EN: Explore Properties | IT: Esplora Proprietà | RU: Изучить недвижимость | UA: Дослідити нерухомість",                href: "/contact"
              }
            ]}
            imageSrc="http://img.b2bpic.net/free-photo/luxury-villa-italy_23-2149021200.jpg?_wi=2"
            imageAlt="Italian luxury villa"
            showBlur={true}
          />
        </div>

        <div id="services" data-section="services">
          <FeatureCardMedia
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={false}
            title="EN: Tailored Real Estate Solutions | IT: Soluzioni Immobiliari Su Misura | RU: Индивидуальные решения по недвижимости | UA: Індивідуальні рішення з нерухомості"
            description="EN: Whether you're acquiring a new home, selling a cherished asset, or seeking expert property management, our services are designed to meet your specific needs. | IT: Che si tratti di acquistare una nuova casa, vendere un bene prezioso o cercare una gestione immobiliare esperta, i nostri servizi sono progettati per soddisfare le vostre esigenze specifiche. | RU: Независимо от того, приобретаете ли вы новый дом, продаете ценный актив или ищете экспертное управление недвижимостью, наши услуги разработаны для удовлетворения ваших конкретных потребностей. | UA: Незалежно від того, чи купуєте ви новий будинок, продаєте цінний актив або шукаєте експертне управління нерухомістю, наші послуги розроблені для задоволення ваших конкретних потреб."
            features={[
              {
                id: "re1",                title: "EN: Property Acquisition | IT: Acquisizione di Proprietà | RU: Приобретение недвижимости | UA: Придбання нерухомості",                description: "EN: Comprehensive support from market research and viewings to negotiation and final contract signing. | IT: Supporto completo dalla ricerca di mercato e visite alla negoziazione e alla firma finale del contratto. | RU: Комплексная поддержка от исследования рынка и просмотров до переговоров и окончательного подписания контракта. | UA: Комплексна підтримка від дослідження ринку та переглядів до переговорів та остаточного підписання контракту.",                tag: "Buying",                imageSrc: "http://img.b2bpic.net/free-photo/luxury-villa-italy_23-2149021200.jpg?_wi=1",                imageAlt: "Luxury villa"
              },
              {
                id: "re2",                title: "EN: Property Sales | IT: Vendita di Proprietà | RU: Продажа недвижимости | UA: Продаж нерухомості",                description: "EN: Strategic marketing, buyer qualification, and expert legal handling to ensure a smooth and profitable sale. | IT: Marketing strategico, qualificazione degli acquirenti e gestione legale esperta per garantire una vendita fluida e redditizia. | RU: Стратегический маркетинг, квалификация покупателей и экспертное юридическое сопровождение для обеспечения гладкой и прибыльной продажи. | UA: Стратегічний маркетинг, кваліфікація покупців та експертне юридичне супровід для забезпечення гладкого та прибуткового продажу.",                tag: "Selling",                imageSrc: "http://img.b2bpic.net/free-photo/real-estate-agent-presenting-house_23-2149123000.jpg?_wi=1",                imageAlt: "Real estate agent presenting a house"
              },
              {
                id: "re3",                title: "EN: Lease Agreements | IT: Contratti di Locazione | RU: Договоры аренды | UA: Договори оренди",                description: "EN: Drafting, review, and negotiation of residential and commercial lease agreements, protecting your interests. | IT: Redazione, revisione e negoziazione di contratti di locazione residenziali e commerciali, proteggendo i vostri interessi. | RU: Составление, проверка и согласование договоров аренды жилой и коммерческой недвижимости, защищающие ваши интересы. | UA: Складання, перегляд та узгодження договорів оренди житлової та комерційної нерухомості, що захищають ваші інтереси.",                tag: "Leasing",                imageSrc: "http://img.b2bpic.net/free-photo/signing-lease-agreement_23-2147854650.jpg?_wi=1",                imageAlt: "Signing lease agreement"
              },
              {
                id: "re4",                title: "EN: Property Management | IT: Gestione della Proprietà | RU: Управление недвижимостью | UA: Управління нерухомістю",                description: "EN: Full-service management for your Italian properties, including maintenance, tenant relations, and financial oversight. | IT: Gestione completa dei vostri immobili italiani, inclusa manutenzione, relazioni con gli inquilini e supervisione finanziaria. | RU: Полное управление вашей итальянской недвижимостью, включая обслуживание, отношения с арендаторами и финансовый надзор. | UA: Повне управління вашою італійською нерухомістю, включаючи обслуговування, відносини з орендарями та фінансовий нагляд.",                tag: "Management",                imageSrc: "http://img.b2bpic.net/free-photo/modern-apartment-building_23-2148906020.jpg?_wi=1",                imageAlt: "Modern apartment building"
              },
              {
                id: "re5",                title: "EN: Investment Consultation | IT: Consulenza per Investimenti | RU: Инвестиционные консультации | UA: Інвестиційні консультації",                description: "EN: Expert advice on real estate investment opportunities in Italy, maximizing your portfolio's potential. | IT: Consulenza esperta sulle opportunità di investimento immobiliare in Italia, massimizzando il potenziale del vostro portafoglio. | RU: Экспертные консультации по инвестиционным возможностям в сфере недвижимости в Италии, максимизирующие потенциал вашего портфеля. | UA: Експертні консультації щодо інвестиційних можливостей у сфері нерухомості в Італії, що максимізують потенціал вашого портфеля.",                tag: "Investment",                imageSrc: "http://img.b2bpic.net/free-photo/financial-consultant_23-2148905980.jpg?_wi=1",                imageAlt: "Financial consultant"
              }
            ]}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterLogoEmphasis
            columns={[
              {
                items: [
                  { label: "EN: Home | IT: Home | RU: Главная | UA: Головна", href: "/" },
                  { label: "EN: Documents | IT: Documenti | RU: Документы | UA: Документи", href: "/documents" },
                  { label: "EN: Real Estate | IT: Immobiliare | RU: Недвижимость | UA: Нерухомість", href: "/real-estate" },
                ],
              },
              {
                items: [
                  { label: "EN: Cars | IT: Auto | RU: Автомобили | UA: Автомобілі", href: "/cars" },
                  { label: "EN: Concierge | IT: Concierge | RU: Консьерж | UA: Консьєрж", href: "/concierge" },
                  { label: "EN: Contact | IT: Contatti | RU: Контакты | UA: Контакти", href: "/contact" },
                ],
              },
              {
                items: [
                  { label: "LinkedIn", href: "https://linkedin.com" },
                  { label: "Instagram", href: "https://instagram.com" },
                  { label: "Telegram", href: "https://t.me/bonannoexecutive" },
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
