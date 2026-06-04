"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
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

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Bonanno Executive: Your Elite Personal Assistant in Italy | Assistente Personale d'Élite in Italia"
      description="EN: Navigate Italy with unparalleled ease. Bonanno Executive provides discerning clients with bespoke legal, real estate, transport, and concierge solutions. Experience seamless service and absolute discretion. | IT: Naviga l'Italia con una facilità senza pari. Bonanno Executive offre a clienti esigenti soluzioni su misura per questioni legali, immobiliari, di trasporto e concierge. Sperimenta un servizio impeccabile e la massima discrezione. | RU: Наслаждайтесь Италией с беспрецедентной легкостью. Bonanno Executive предоставляет взыскательным клиентам индивидуальные решения в области права, недвижимости, транспорта и консьерж-услуг. Оцените безупречный сервис и абсолютную конфиденциальность. | UA: Насолоджуйтесь Італією з безпрецедентною легкістю. Bonanno Executive надає вимогливим клієнтам індивідуальні рішення у сфері права, нерухомості, транспорту та консьєрж-послуг. Оцініть бездоганний сервіс та абсолютну конфіденційність."
      testimonials={[
        {
          name: "Alessandro V.",
          handle: "@AVilla",
          testimonial: "Bonanno Executive transformed my relocation to Milan. Every detail, from legal to real estate, was handled with unmatched professionalism and speed. Truly a white-glove service. | IT: Bonanno Executive ha trasformato il mio trasferimento a Milano. Ogni dettaglio, dal legale all'immobiliare, è stato gestito con professionalità e velocità ineguagliabili. Un servizio veramente di lusso.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/senior-businessman-with-arms-crossed-outside-modern-office-building_1139-1077.jpg",
          imageAlt: "Smiling man in a suit",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/hotel-receptionist-work_23-2149661580.jpg?_wi=1",
          imageAlt: "elegant businesswoman portrait smile",
        },
      ]}
      buttons={[
        {
          text: "EN: Request Consultation | IT: Richiedi Consulenza | RU: Запросить консультацию | UA: Замовити консультацію",
          href: "/contact",
        },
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
          text: "EN: Learn More | IT: Scopri di più | RU: Узнать больше | UA: Дізнатися більше",
          href: "/about",
        },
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
          title: "EN: Documents & Legal | IT: Documenti e Legale | RU: Документы и право | UA: Документи та право",
          description: "EN: From residence permits to legal appeals, we manage all your critical documentation needs. | IT: Dai permessi di soggiorno ai ricorsi legali, gestiamo tutte le vostre esigenze documentali critiche. | RU: От видов на жительство до юридических апелляций, мы управляем всеми вашими критически важными потребностями в документации. | UA: Від посвідок на проживання до юридичних апеляцій, ми керуємо всіма вашими критично важливими потребами в документації.",
          bentoComponent: "reveal-icon",
          icon: FileText,
          imageSrc: "http://img.b2bpic.net/free-photo/two-excited-business-colleagues-listening-partners_74855-1676.jpg",
          imageAlt: "professional office interior luxury",
        },
        {
          title: "EN: Real Estate | IT: Immobiliare | RU: Недвижимость | UA: Нерухомість",
          description: "EN: Expert guidance through buying, selling, and managing luxury properties in Italy. | IT: Guida esperta attraverso l'acquisto, la vendita e la gestione di proprietà di lusso in Italia. | RU: Экспертное сопровождение при покупке, продаже и управлении элитной недвижимостью в Италии. | UA: Експертне супровід при купівлі, продажу та управлінні елітною нерухомістю в Італії.",
          bentoComponent: "reveal-icon",
          icon: Home,
          imageSrc: "http://img.b2bpic.net/free-photo/hotel-receptionist-work_23-2149661580.jpg?_wi=3",
          imageAlt: "professional office interior luxury",
        },
        {
          title: "EN: Cars & Transport | IT: Auto e Trasporti | RU: Автомобили и транспорт | UA: Автомобілі та транспорт",
          description: "EN: Seamless vehicle acquisition, registration, and luxury chauffeur services. | IT: Acquisizione, immatricolazione e servizi di autista di lusso senza interruzioni. | RU: Беспрепятственное приобретение, регистрация транспортных средств и услуги роскошного шофера. | UA: Безперешкодне придбання, реєстрація транспортних засобів та послуги розкішного шофера.",
          bentoComponent: "reveal-icon",
          icon: Car,
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-showing-document-her-partner-restaurant_23-2147876711.jpg",
          imageAlt: "professional office interior luxury",
        },
        {
          title: "EN: Concierge Service | IT: Servizio di Concierge | RU: Консьерж-сервис | UA: Консьєрж-сервіс",
          description: "EN: Personalized support for appointments, bookings, and exclusive experiences. | IT: Supporto personalizzato per appuntamenti, prenotazioni ed esperienze esclusive. | RU: Персонализированная поддержка для записи, бронирования и эксклюзивных впечатлений. | UA: Персоналізована підтримка для запису, бронювання та ексклюзивних вражень.",
          bentoComponent: "reveal-icon",
          icon: Briefcase,
          imageSrc: "http://img.b2bpic.net/free-photo/ai-generated-modern-styled-entryway_23-2150692319.jpg",
          imageAlt: "professional office interior luxury",
        },
      ]}
      title="EN: Our Core Expertise | IT: Le Nostre Competenze Chiave | RU: Наши основные компетенции | UA: Наші основні компетенції"
      description="EN: Bonanno Executive covers all essential aspects of living and operating in Italy with unparalleled professionalism. | IT: Bonanno Executive copre tutti gli aspetti essenziali del vivere e operare in Italia con professionalità ineguagliabile. | RU: Bonanno Executive охватывает все основные аспекты жизни и ведения деятельности в Италии с беспрецедентным профессионализмом. | UA: Bonanno Executive охоплює всі основні аспекти життя та ведення діяльності в Італії з безпрецедентним професіоналізмом."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",
          value: "99%",
          title: "EN: Client Satisfaction | IT: Soddisfazione del Cliente | RU: Удовлетворенность клиентов | UA: Задоволеність клієнтів",
          description: "EN: Our unwavering dedication to client needs. | IT: La nostra incrollabile dedizione alle esigenze del cliente. | RU: Наша непоколебимая преданность потребностям клиентов. | UA: Наша непохитна відданість потребам клієнтів.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-friendly-handshake_74855-1542.jpg",
          imageAlt: "Smiling executive clients",
        },
        {
          id: "2",
          value: "15+",
          title: "EN: Years of Expertise | IT: Anni di Esperienza | RU: Лет опыта | UA: Років досвіду",
          description: "EN: A legacy of refined service in Italy. | IT: Un'eredità di servizio raffinato in Italia. | RU: Наследие изысканного обслуживания в Италии. | UA: Спадщина вишуканого обслуговування в Італії.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-company-team-working_23-2149145163.jpg",
          imageAlt: "Vintage clock representing years of experience",
        },
        {
          id: "3",
          value: "Nationwide",
          title: "EN: Italian Coverage | IT: Copertura Italiana | RU: По всей Италии | UA: По всій Італії",
          description: "EN: Seamless support across all major Italian regions. | IT: Supporto continuo in tutte le principali regioni italiane. | RU: Бесперебойная поддержка во всех основных регионах Италии. | UA: Безперебійна підтримка у всіх основних регіонах Італії.",
          imageSrc: "http://img.b2bpic.net/free-photo/colorful-rainbow-appearing-sky-nature-landscape_23-2151521520.jpg",
          imageAlt: "Map of Italy with highlighted regions",
        },
      ]}
      title="EN: Our Commitment to Excellence | IT: Il Nostro Impegno per l'Eccellenza | RU: Наша приверженность совершенству | UA: Наша відданість досконалості"
      description="EN: Trust, experience, and comprehensive coverage underpin every service we provide. | IT: Fiducia, esperienza e copertura completa sono alla base di ogni servizio che forniamo. | RU: Доверие, опыт и всесторонний охват лежат в основе каждой услуги, которую мы предоставляем. | UA: Довіра, досвід та всебічне покриття лежать в основі кожної послуги, яку ми надаємо."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          title: "EN: Unmatched Efficiency | IT: Efficienza Ineguagliabile | RU: Непревзойденная эффективность | UA: Неперевершена ефективність",
          quote: "EN: Bonanno Executive provided an exceptionally smooth process for my property acquisition in Tuscany. Their attention to detail and swift execution truly set them apart. Highly recommended for anyone seeking premium service. | IT: Bonanno Executive ha fornito un processo eccezionalmente fluido per l'acquisizione della mia proprietà in Toscana. La loro attenzione ai dettagli e la rapida esecuzione li distinguono veramente. Altamente raccomandato per chiunque cerchi un servizio premium. | RU: Bonanno Executive обеспечил исключительно гладкий процесс приобретения моей собственности в Тоскане. Их внимание к деталям и быстрое выполнение действительно отличают их. Настоятельно рекомендую всем, кто ищет услуги премиум-класса. | UA: Bonanno Executive забезпечив винятково гладкий процес придбання моєї власності в Тоскані. Їхня увага до деталей та швидке виконання справді відрізняють їх. Настійно рекомендую всім, хто шукає послуги преміум-класу.",
          name: "Marco Rossi",
          role: "CEO, Rossi Holdings",
          imageSrc: "http://img.b2bpic.net/free-photo/positive-confident-businessman-posing-outside_74855-1183.jpg",
          imageAlt: "Marco Rossi, CEO, Rossi Holdings",
        },
        {
          id: "2",
          title: "EN: Absolute Discretion | IT: Massima Discrezione | RU: Абсолютная конфиденциальность | UA: Абсолютна конфіденційність",
          quote: "EN: For sensitive legal matters, discretion is paramount. Bonanno Executive handled my case with the utmost privacy and professionalism, delivering results beyond expectation. A trusted partner. | IT: Per questioni legali delicate, la discrezione è fondamentale. Bonanno Executive ha gestito il mio caso con la massima riservatezza e professionalità, fornendo risultati che hanno superato le aspettative. Un partner di fiducia. | RU: Для деликатных юридических вопросов конфиденциальность имеет первостепенное значение. Bonanno Executive справился с моим делом с максимальной конфиденциальностью и профессионализмом, превзойдя все ожидания. Надежный партнер. | UA: Для делікатних юридичних питань конфіденційність має першорядне значення. Bonanno Executive впорався з моєю справою з максимальною конфіденційністю та професіоналізмом, перевершивши всі очікування. Надійний партнер.",
          name: "Sofia Lombardi",
          role: "Private Investor",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-businessman-with-folded-arms-looking-camera_23-2147955314.jpg",
          imageAlt: "Sofia Lombardi, Private Investor",
        },
        {
          id: "3",
          title: "EN: Seamless Integration | IT: Integrazione Perfetta | RU: Бесшовное внедрение | UA: Безшовна інтеграція",
          quote: "EN: Relocating to Rome was effortless thanks to Bonanno Executive. From securing my ideal apartment to managing all residency documents, their support was invaluable. Truly made Italy feel like home. | IT: Il trasferimento a Roma è stato semplice grazie a Bonanno Executive. Dall'ottenimento del mio appartamento ideale alla gestione di tutti i documenti di residenza, il loro supporto è stato inestimabile. Hanno davvero fatto sentire l'Italia come casa. | RU: Переезд в Рим прошел без усилий благодаря Bonanno Executive. От получения моей идеальной квартиры до управления всеми документами на проживание, их поддержка была бесценной. Они действительно помогли почувствовать Италию как дом. | UA: Переїзд до Риму пройшов без зусиль завдяки Bonanno Executive. Від отримання моєї ідеальної квартири до управління всіма документами на проживання, їхня підтримка була неоціненною. Вони справді допомогли відчути Італію як дім.",
          name: "David Chen",
          role: "Tech Entrepreneur",
          imageSrc: "http://img.b2bpic.net/free-photo/short-haired-pretty-woman-brown-bra-light-blue-shirts-laughs-cozy-atmosphere-outside_197531-18158.jpg",
          imageAlt: "David Chen, Tech Entrepreneur",
        },
        {
          id: "4",
          title: "EN: Beyond Expectations | IT: Oltre le Aspettative | RU: Превосходя ожидания | UA: Перевершуючи очікування",
          quote: "EN: Our family's needs are diverse, from securing rare classic cars to private event planning. Bonanno Executive consistently goes above and beyond, offering solutions we didn't even know were possible. An indispensable partner. | IT: Le esigenze della nostra famiglia sono diverse, dall'ottenimento di rare auto d'epoca alla pianificazione di eventi privati. Bonanno Executive supera costantemente le aspettative, offrendo soluzioni che non sapevamo nemmeno fossero possibili. Un partner indispensabile. | RU: Потребности нашей семьи разнообразны, от приобретения редких классических автомобилей до организации частных мероприятий. Bonanno Executive постоянно превосходит ожидания, предлагая решения, о которых мы даже не подозревали. Незаменимый партнер. | UA: Потреби нашої родини різноманітні, від придбання рідкісних класичних автомобілів до планування приватних заходів. Bonanno Executive постійно перевершує очікування, пропонуючи рішення, про які ми навіть не підозрювали. Незамінний партнер.",
          name: "Sergei Orlov",
          role: "Family Office Director",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-muscular-caucasian-male-dresses-white-shirt-near-window-morning_613910-6365.jpg",
          imageAlt: "Sergei Orlov, Family Office Director",
        },
        {
          id: "5",
          title: "EN: Masterful Logistics | IT: Logistica Magistrale | RU: Мастерская логистика | UA: Майстерна логістика",
          quote: "EN: Managing international transport and documentation for our business operations in Italy used to be a challenge. Bonanno Executive turned it into a seamless process. Their logistical expertise is truly masterful. | IT: Gestire il trasporto internazionale e la documentazione per le nostre operazioni commerciali in Italia era una sfida. Bonanno Executive l'ha trasformato in un processo senza interruzioni. La loro esperienza logistica è davvero magistrale. | RU: Управление международными перевозками и документацией для наших деловых операций в Италии раньше было проблемой. Bonanno Executive превратил это в бесперебойный процесс. Их логистический опыт поистине виртуозен. | UA: Управління міжнародними перевезеннями та документацією для наших ділових операцій в Італії раніше було викликом. Bonanno Executive перетворив це на безперебійний процес. Їхній логістичний досвід справді майстерний.",
          name: "Maria Popova",
          role: "Operations Manager, Global Corp",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-using-tablet-celebrating-success-outdoor-cafe_1262-18867.jpg",
          imageAlt: "Maria Popova, Operations Manager, Global Corp",
        },
      ]}
      title="EN: Voices of Our Esteemed Clients | IT: Le Voci dei Nostri Stimati Clienti | RU: Отзывы наших уважаемых клиентов | UA: Відгуки наших шановних клієнтів"
      description="EN: Discover why high-net-worth individuals and businesses trust Bonanno Executive for their most critical needs in Italy. | IT: Scoprite perché individui e aziende con alto patrimonio si affidano a Bonanno Executive per le loro esigenze più critiche in Italia. | RU: Узнайте, почему состоятельные частные лица и компании доверяют Bonanno Executive решение своих самых важных задач в Италии. | UA: Дізнайтеся, чому заможні приватні особи та компанії довіряють Bonanno Executive вирішення своїх найважливіших потреб в Італії."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Luxury Hotel Group",
        "Private Wealth Bank",
        "International Law Firm",
        "Boutique Real Estate",
        "Exclusive Automotive Club",
        "VIP Concierge Network",
        "Corporate Advisory Firm",
      ]}
      title="EN: Trusted by Discerning Clients and Partners | IT: Scelto da Clienti e Partner Esigenti | RU: Нам доверяют взыскательные клиенты и партнеры | UA: Нам довіряють вимогливі клієнти та партнери"
      description="EN: Our network of trusted associations underscores our commitment to excellence and unparalleled service delivery. | IT: La nostra rete di associazioni di fiducia sottolinea il nostro impegno per l'eccellenza e la fornitura di servizi senza pari. | RU: Наша сеть доверенных партнеров подчеркивает нашу приверженность совершенству и предоставлению беспрецедентных услуг. | UA: Наша мережа довірених партнерів підкреслює нашу прихильність досконалості та наданню безпрецедентних послуг."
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
