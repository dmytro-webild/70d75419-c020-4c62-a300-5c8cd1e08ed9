"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import TextAbout from '@/components/sections/about/TextAbout';
import { Briefcase, Car, FileText, Home } from "lucide-react";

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
          name: "English",          id: "/"
        },
        {
          name: "Русский",          id: "/ru"
        },
        {
          name: "Italiano",          id: "/it"
        }
      ]}
      brandName="Bonanno Executive"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Bonanno Executive: Your Elite Personal Assistant in Italy | Assistente Personale d'Élite in Italia"
      description="EN: Navigate Italy with unparalleled ease. Bonanno Executive provides discerning clients with bespoke legal, real estate, transport, and concierge solutions. Experience seamless service and absolute discretion. | IT: Naviga l'Italia con una facilità senza pari. Bonanno Executive offre a clienti esigenti soluzioni su misura per questioni legali, immobiliari, di trasporto e concierge. Sperimenta un servizio impeccabile e la massima discrezione. | RU: Наслаждайтесь Италией с беспрецедентной легкостью. Bonanno Executive предоставляет взыскательным клиентам индивидуальные решения в области права, недвижимости, транспорта и консьерж-услуг. Оцените безупречный сервис и абсолютную конфиденциальность. | UA: Насолоджуйтесь Італією з безпрецедентною легкістю. Bonanno Executive надає вимогливим клієнтам індивідуальні рішення у сфері права, нерухомості, транспорту та консьєрж-послуг. Оцініть бездоганний сервіс та абсолютну конфіденційність."
      testimonials={[
        {
          name: "Alessandro V.",          handle: "@AVilla",          testimonial: "Bonanno Executive transformed my relocation to Milan. Every detail, from legal to real estate, was handled with unmatched professionalism and speed. Truly a white-glove service. | IT: Bonanno Executive ha trasformato il mio trasferimento a Milano. Ogni dettaglio, dal legale all'immobiliare, è stato gestito con professionalità e velocità ineguagliabili. Un servizio veramente di lusso.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/senior-businessman-with-arms-crossed-outside-modern-office-building_1139-1077.jpg",          imageAlt: "Smiling man in a suit"
        },
        {
          name: "Maria S.",          handle: "@MSmith",          testimonial: "Bonanno Executive's team ensured my complex real estate transaction was seamless and stress-free. Their attention to detail and proactive communication were outstanding. Highly recommend their services for anyone in Italy. | IT: Il team di Bonanno Executive ha reso la mia complessa transazione immobiliare fluida e senza stress. La loro attenzione ai dettagli e la comunicazione proattiva sono state eccezionali. Consiglio vivamente i loro servizi a chiunque in Italia.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/hotel-receptionist-work_23-2149661580.jpg?_wi=1",          imageAlt: "elegant businesswoman portrait smile"
        }
      ]}
      buttons={[
        {
          text: "EN: Request Consultation | IT: Richiedi Consulenza | RU: Запросить консультацию | UA: Замовити консультацію",          href: "/contact"
        }
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/hotel-receptionist-work_23-2149661580.jpg?_wi=2"
      imageAlt="Luxury Italian villa with a personal assistant managing details"
      showBlur={true}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="EN: Unrivaled Expertise for Your Italian Endeavors | IT: Competenza Ineguagliabile per le Vostre Iniziative Italiane | RU: Непревзойденный опыт для ваших начинаний в Италии | UA: Неперевершений досвід для ваших починань в Італії"
      buttons={[
        {
          text: "EN: Learn More | IT: Scopri di più | RU: Узнать больше | UA: Дізнатися більше",          href: "/about"
        }
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBento
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "EN: Documents & Legal | IT: Documenti e Legale | RU: Документы и право | UA: Документи та право",          description: "EN: From residence permits to legal appeals, we manage all your critical documentation needs. | IT: Dai permessi di soggiorno ai ricorsi legali, gestiamo tutte le vostre esigenze documentali critiche. | RU: От видов на жительство до юридических апелляций, мы управляем всеми вашими критически важными потребностями в документации. | UA: Від посвідок на проживання до юридичних потреб в документації.",          bentoComponent: "reveal-icon",          icon: FileText
        },
        {
          title: "EN: Real Estate | IT: Immobiliare | RU: Недвижимость | UA: Нерухомість",          description: "EN: Expert guidance through buying, selling, and managing luxury properties in Italy. | IT: Guida esperta attraverso l'acquisto, la vendita e la gestione di proprietà di lusso in Italia. | RU: Экспертное сопровождение при покупке, продаже и управлении элитной недвижимостью в Италии. | UA: Експертне супровід при купівлі, продажу та управлінні елітною нерухомістю в Італії.",          bentoComponent: "reveal-icon",          icon: Home
        },
        {
          title: "EN: Cars & Transport | IT: Auto e Trasporti | RU: Автомобили и транспорт | UA: Автомобілі та транспорт",          description: "EN: Seamless vehicle acquisition, registration, and luxury chauffeur services. | IT: Acquisizione, immatricolazione e servizi di autista di lusso senza interruzioni. | RU: Беспрепятственное приобретение, регистрация транспортных средств и услуги роскошного шофера. | UA: Безперешкодне придбання, реєстрація транспортних засобів та послуги розкішного шофера.",          bentoComponent: "reveal-icon",          icon: Car
        },
        {
          title: "EN: Concierge Service | IT: Servizio di Concierge | RU: Консьерж-сервис | UA: Консьєрж-сервіс",          description: "EN: Personalized support for appointments, bookings, and exclusive experiences. | IT: Supporto personalizzato per appuntamenti, prenotazioni ed esperienze esclusive. | RU: Персонализированная поддержка для записи, бронирования и эксклюзивных впечатлений. | UA: Персоналізована підтримка для запису, бронювання та ексклюзивних вражень.",          bentoComponent: "reveal-icon",          icon: Briefcase
        }
      ]}
      title="EN: Our Core Expertise | IT: Le Nostre Competenze Chiave | RU: Наши основные компетенции | UA: Наші основні компетенції"
      description="EN: Bonanno Executive covers all essential aspects of living and operating in Italy with unparalleled professionalism. | IT: Bonanno Executive copre tutti gli aspetti essenziali del vivere e operare in Italia con professionalità ineguagliabile. | RU: Bonanno Executive охватывает все основные аспекты жизни и ведения деятельности в Италии с беспрецедентным профессионализмом. | UA: Bonanno Executive охоплює всі основні аспекти життя та ведення діяльності в Італії з безпрецедентным профессионализмом."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",          value: "99%",          title: "EN: Client Satisfaction | IT: Soddisfazione del Cliente | RU: Удовлетворенность клиентов | UA: Задоволеність клієнтів",          description: "EN: Our unwavering dedication to client needs. | IT: La nostra incrollabile dedizione alle esigenze del cliente. | RU: Наша непоколебимая преданность потребностям клиентов. | UA: Наша непохитна відданість потребам клієнтів.",          imageSrc: "http://img.b2bpic.net/free-photo/closeup-friendly-handshake_74855-1542.jpg",          imageAlt: "Smiling executive clients"
        },
        {
          id: "2",          value: "15+",          title: "EN: Years of Expertise | IT: Anni di Esperienza | RU: Лет опыта | UA: Років досвіду",          description: "EN: A legacy of refined service in Italy. | IT: Un'eredità di servizio raffinato in Italia. | RU: Наследие изысканного обслуживания в Италии. | UA: Спадщина вишуканого обслуговування в Італії.",          imageSrc: "http://img.b2bpic.net/free-photo/close-up-company-team-working_23-2149145163.jpg",          imageAlt: "Vintage clock representing years of experience"
        },
        {
          id: "3",          value: "Nationwide",          title: "EN: Italian Coverage | IT: Copertura Italiana | RU: По всей Италии | UA: По всій Італії",          description: "EN: Seamless support across all major Italian regions. | IT: Supporto continuo in tutte le principali regioni italiane. | RU: Бесперебойная поддержка во всех основных регионах Италии. | UA: Безперебійна підтримка у всіх основних регіонах Італії.",          imageSrc: "http://img.b2bpic.net/free-photo/colorful-rainbow-appearing-sky-nature-landscape_23-2151521520.jpg",          imageAlt: "Map of Italy with highlighted regions"
        }
      ]}
      title="EN: Our Commitment to Excellence | IT: Il Nostro Impegno per l'Eccellenza | RU: Наша приверженность совершенству | UA: Наша відданість досконалості"
      description="EN: Trust, experience, and comprehensive coverage underpin every service we provide. | IT: Fiducia, esperienza e copertura completa sono alla base di ogni servizio che forniamo. | RU: Доверие, опыт и всесторонний охват лежат в основе каждой услуги, которую мы предоставляем. | UA: Довіра, досвід та всебічне покриття лежать в основі кожної послуги, яку ми надаємо."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      useInvertedBackground={false}
      textboxLayout="default"
      title="EN: What Our Clients Say | IT: Le Voci dei Nostri Clienti | RU: Отзывы наших клиентов | UA: Відгуки наших клієнтів"
      description="EN: See how Bonanno Executive provides exceptional results for discerning clients. | IT: Scoprite come Bonanno Executive offre risultati eccezionali a clienti esigenti. | RU: Узнайте, как Bonanno Executive обеспечивает исключительные результаты для взыскательных клиентов. | UA: Дізнайтеся, how Bonanno Executive provides exceptional results for discerning clients."
      testimonials={[
        {
          id: "1",          name: "Marco Rossi",          role: "CEO",          company: "Rossi Holdings",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/positive-confident-businessman-posing-outside_74855-1183.jpg",          imageAlt: "Marco Rossi, CEO, Rossi Holdings"
        },
        {
          id: "2",          name: "Sofia Lombardi",          role: "Private Investor",          company: "Self-employed",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-businessman-with-folded-arms-looking-camera_23-2147955314.jpg",          imageAlt: "Sofia Lombardi, Private Investor"
        },
        {
          id: "3",          name: "David Chen",          role: "Tech Entrepreneur",          company: "Innovate Corp",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/short-haired-pretty-woman-brown-bra-light-blue-shirts-laughs-cozy-atmosphere-outside_197531-18158.jpg",          imageAlt: "David Chen, Tech Entrepreneur"
        },
        {
          id: "4",          name: "Sergei Orlov",          role: "Family Office Director",          company: "Orlov Family Office",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-muscular-caucasian-male-dresses-white-shirt-near-window-morning_613910-6365.jpg",          imageAlt: "Sergei Orlov, Family Office Director"
        }
      ]}
      gridVariant="uniform-all-items-equal"
      animationType="opacity"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Luxury Hotel Group",        "Private Wealth Bank",        "International Law Firm"
      ]}
      title="EN: Trusted Partnerships | IT: Partner Fidati | RU: Надежные партнеры | UA: Надійні партнери"
      description="EN: Collaborating with leading names to deliver excellence. | IT: Collaboriamo con nomi di spicco per offrire eccellenza. | RU: Сотрудничаем с ведущими компаниями для достижения совершенства. | UA: Співпрацюємо з провідними компаніями для досягнення досконалості."
      showCard={false}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "EN: Home | IT: Home | RU: Главная | UA: Головна",              href: "/"
            }
          ]
        },
        {
          items: [
            {
              label: "LinkedIn",              href: "https://linkedin.com"
            },
            {
              label: "Telegram",              href: "https://t.me/bonannoexecutive"
            }
          ]
        }
      ]}
      logoText="Bonanno Executive"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
