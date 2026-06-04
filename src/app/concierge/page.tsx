"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import { Briefcase, Calendar, Utensils, Plane, Heart, ShoppingCart, Shield, Star, Home, Car, FileText } from "lucide-react";

export default function ConciergePage() {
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
          name: "Home",          id: "/"},
        {
          name: "Documents",          id: "/documents"},
        {
          name: "Real Estate",          id: "/real-estate"},
        {
          name: "Cars",          id: "/cars"},
        {
          name: "Concierge",          id: "/concierge"},
        {
          name: "Contact",          id: "/contact"},
      ]}
      brandName="Bonanno Executive"
    />
  </div>

  <div id="concierge-services" data-section="concierge-services">
    <FeatureCardTwentySix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="EN: Bespoke Concierge Solutions | IT: Soluzioni Concierge Su Misura | RU: Индивидуальные консьерж-решения | UA: Індивідуальні консьєрж-рішення"
      description="EN: Experience personalized assistance for every aspect of your life in Italy, from exclusive access to essential support. | IT: Sperimenta un'assistenza personalizzata per ogni aspetto della tua vita in Italia, dall'accesso esclusivo al supporto essenziale. | RU: Ощутите индивидуальную помощь во всех аспектах вашей жизни в Италии, от эксклюзивного доступа до необходимой поддержки. | UA: Відчуйте індивідуальну допомогу в кожному аспекті вашого життя в Італії, від ексклюзивного доступу до необхідної підтримки."
      features={[
        {
          title: "EN: Personalized Itineraries | IT: Itinerari Personalizzati | RU: Персональные маршруты | UA: Персоналізовані маршрути",          description: "EN: Custom-designed travel plans, cultural tours, and unique experiences tailored to your preferences. | IT: Piani di viaggio personalizzati, tour culturali ed esperienze uniche su misura per le tue preferenze. | RU: Индивидуальные планы путешествий, культурные туры и уникальные впечатления, адаптированные к вашим предпочтениям. | UA: Індивідуально розроблені маршрути подорожей, культурні тури та унікальні враження, адаптовані до ваших уподобань.",          imageSrc: "https://img.b2bpic.net/free-photo/woman-holding-map-looking-away_23-2150865427.jpg?_wi=1",          imageAlt: "Woman holding a map planning itinerary",          buttonIcon: Calendar,
          buttonHref: "/contact"
        },
        {
          title: "EN: Exclusive Event Access | IT: Accesso a Eventi Esclusivi | RU: Эксклюзивный доступ к мероприятиям | UA: Ексклюзивний доступ до подій",          description: "EN: VIP access to fashion shows, art exhibitions, sporting events, and private gatherings across Italy. | IT: Accesso VIP a sfilate di moda, mostre d'arte, eventi sportivi e raduni privati in tutta Italia. | RU: VIP-доступ к модным показам, художественным выставкам, спортивным мероприятиям и частным встречам по всей Италии. | UA: VIP-доступ до показів мод, художніх виставок, спортивних подій та приватних зустрічей по всій Італії.",          imageSrc: "https://img.b2bpic.net/free-photo/group-well-dressed-friends-at-luxury-gala-event_23-2149591038.jpg?_wi=1",          imageAlt: "People at a gala event",          buttonIcon: Briefcase,
          buttonHref: "/contact"
        },
        {
          title: "EN: Dining & Entertainment Bookings | IT: Prenotazioni Ristoranti e Intrattenimento | RU: Бронирование ресторанов и развлечений | UA: Бронювання ресторанів та розваг",          description: "EN: Reservations at Michelin-starred restaurants, private chef services, and prime seating for cultural performances. | IT: Prenotazioni in ristoranti stellati Michelin, servizi di chef privato e posti privilegiati per spettacoli culturali. | RU: Бронирование в ресторанах, отмеченных звездами Мишлен, услуги частного шеф-повара и лучшие места на культурных представлениях. | UA: Бронювання в ресторанах, відзначених зірками Мішлен, послуги приватного шеф-кухаря та найкращі місця на культурних виставах.",          imageSrc: "https://img.b2bpic.net/free-photo/wine-glasses-arrangement_23-2149792036.jpg?_wi=1",          imageAlt: "Fine dining table setting",          buttonIcon: Utensils,
          buttonHref: "/contact"
        },
        {
          title: "EN: Travel & Accommodation | IT: Viaggi e Alloggi | RU: Путешествия и размещение | UA: Подорожі та проживання",          description: "EN: Organization of luxury transfers, private jet charters, yacht rentals, and securing exclusive villas and hotels. | IT: Organizzazione di trasferimenti di lusso, noleggio jet privati, yacht e assicurazione di ville e hotel esclusivi. | RU: Организация роскошных трансферов, чартерных рейсов на частных самолетах, аренда яхт и бронирование эксклюзивных вилл и отелей. | UA: Організація розкішних трансферів, чартерних рейсів на приватних літаках, оренда яхт та бронювання ексклюзивних вілл та готелів.",          imageSrc: "https://img.b2bpic.net/free-photo/woman-sitting-next-airplane-window-flying-plane_23-2150865510.jpg?_wi=1",          imageAlt: "Woman looking out of a private jet window",          buttonIcon: Plane,
          buttonHref: "/contact"
        },
        {
          title: "EN: Health & Wellness Coordination | IT: Coordinamento Salute e Benessere | RU: Координация здоровья и благополучия | UA: Координація здоров'я та благополуччя",          description: "EN: Access to top medical specialists, private clinics, spa retreats, and personalized fitness programs. | IT: Accesso ai migliori specialisti medici, cliniche private, ritiri benessere e programmi di fitness personalizzati. | RU: Доступ к ведущим медицинским специалистам, частным клиникам, спа-курортам и персонализированным фитнес-программам. | UA: Доступ до провідних медичних спеціалістів, приватних клінік, спа-ретритів та персоналізованих фітнес-програм.",          imageSrc: "https://img.b2bpic.net/free-photo/beautiful-brunette-spa-salon_23-2149591011.jpg?_wi=1",          imageAlt: "Woman relaxing at a spa",          buttonIcon: Heart,
          buttonHref: "/contact"
        },
        {
          title: "EN: Luxury Shopping Assistance | IT: Assistenza per Shopping di Lusso | RU: Помощь в роскошном шопинге | UA: Допомога у розкішному шопінгу",          description: "EN: Personal shoppers, exclusive boutique access, and sourcing of rare and high-value items. | IT: Personal shopper, accesso a boutique esclusive e ricerca di articoli rari e di alto valore. | RU: Персональные шоперы, эксклюзивный доступ к бутикам и поиск редких и дорогостоящих товаров. | UA: Персональні шопери, ексклюзивний доступ до бутіків та пошук рідкісних та дорогих товарів.",          imageSrc: "https://img.b2bpic.net/free-photo/woman-posing-with-colorful-shopping-bags_23-2148784189.jpg?_wi=1",          imageAlt: "Woman holding shopping bags",          buttonIcon: ShoppingCart,
          buttonHref: "/contact"
        },
        {
          title: "EN: Security & VIP Protection | IT: Sicurezza e Protezione VIP | RU: Безопасность и VIP-защита | UA: Безпека та VIP-захист",          description: "EN: Discreet and professional security services, including personal bodyguards and secure transport. | IT: Servizi di sicurezza discreti e professionali, inclusi guardie del corpo personali e trasporto sicuro. | RU: Сдержанные и профессиональные услуги безопасности, включая личных телохранителей и безопасный транспорт. | UA: Стримані та професійні послуги безпеки, включаючи особистих охоронців та безпечний транспорт.",          imageSrc: "https://img.b2bpic.net/free-photo/security-agent-guarding-vip-event_23-2149028912.jpg?_wi=1",          imageAlt: "Security agent at an event",          buttonIcon: Shield,
          buttonHref: "/contact"
        },
        {
          title: "EN: Special Requests & Custom Services | IT: Richieste Speciali e Servizi Personalizzati | RU: Специальные запросы и индивидуальные услуги | UA: Спеціальні запити та індивідуальні послуги",          description: "EN: Whatever your unique need, our team is dedicated to fulfilling it with creativity and efficiency. | IT: Qualunque sia la tua esigenza unica, il nostro team è dedicato a soddisfarla con creatività ed efficienza. | RU: Какой бы ни была ваша уникальная потребность, наша команда стремится удовлетворить ее с творчеством и эффективностью. | UA: Якою б не була ваша унікальна потреба, наша команда прагне задовольнити її з творчістю та ефективністю.",          imageSrc: "https://img.b2bpic.net/free-photo/concierge-service-bell_23-2149591019.jpg?_wi=1",          imageAlt: "Concierge bell and elegant hands",          buttonIcon: Star,
          buttonHref: "/contact"
        }
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "EN: Home | IT: Home | RU: Главная | UA: Головна",              href: "/"},
            {
              label: "EN: Documents | IT: Documenti | RU: Документы | UA: Документи",              href: "/documents"},
            {
              label: "EN: Real Estate | IT: Immobiliare | RU: Недвижимость | UA: Нерухомість",              href: "/real-estate"},
          ],
        },
        {
          items: [
            {
              label: "EN: Cars | IT: Auto | RU: Автомобили | UA: Автомобілі",              href: "/cars"},
            {
              label: "EN: Concierge | IT: Concierge | RU: Консьерж | UA: Консьєрж",              href: "/concierge"},
            {
              label: "EN: Contact | IT: Contatti | RU: Контакты | UA: Контакти",              href: "/contact"},
          ],
        },
        {
          items: [
            {
              label: "LinkedIn",              href: "https://linkedin.com"},
            {
              label: "Instagram",              href: "https://instagram.com"},
            {
              label: "Telegram",              href: "https://t.me/bonannoexecutive"},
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
