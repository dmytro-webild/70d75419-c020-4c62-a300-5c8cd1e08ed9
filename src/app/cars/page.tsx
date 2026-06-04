"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import { Car, FileText, Settings, Key, Home, Briefcase } from "lucide-react";

export default function CarsPage() {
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

  <div id="cars-services" data-section="cars-services">
    <FeatureCardTwentySix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="EN: Our Exclusive Car Services | IT: I Nostri Esclusivi Servizi Auto | RU: Наши эксклюзивные автомобильные услуги | UA: Наші ексклюзивні автомобільні послуги"
      description="EN: From luxury vehicle acquisition to comprehensive maintenance, we ensure your automotive needs are met with precision and discretion. | IT: Dall'acquisizione di veicoli di lusso alla manutenzione completa, garantiamo che le vostre esigenze automobilistiche siano soddisfatte con precisione e discrezione. | RU: От приобретения роскошных автомобилей до комплексного обслуживания, мы гарантируем точное и конфиденциальное удовлетворение ваших автомобильных потребностей. | UA: Від придбання розкішних автомобілів до комплексного обслуговування, ми гарантуємо точне та конфіденційне задоволення ваших автомобільних потреб."
      features={[
        {
          title: "EN: Luxury Vehicle Acquisition | IT: Acquisizione Veicoli di Lusso | RU: Приобретение роскошных автомобилей | UA: Придбання розкішних автомобілів",          description: "EN: Expert assistance in sourcing and purchasing high-end vehicles, ensuring a seamless and discreet process. | IT: Assistenza esperta nella ricerca e nell'acquisto di veicoli di lusso, garantendo un processo fluido e discreto. | RU: Экспертная помощь в поиске и покупке элитных автомобилей, обеспечивающая беспрепятственный и конфиденциальный процесс. | UA: Експертна допомога у пошуку та придбанні висококласних автомобілів, що забезпечує безперебійний та конфіденційний процес.",          imageSrc: "https://img.b2bpic.net/free-photo/side-view-red-sport-car-parked-city-street-day_23-2150865489.jpg?_wi=1",          imageAlt: "Luxury red sports car",          buttonIcon: Car,
          buttonHref: "/contact"
        },
        {
          title: "EN: Registration & Documentation | IT: Immatricolazione e Documentazione | RU: Регистрация и документация | UA: Реєстрація та документація",          description: "EN: Complete handling of vehicle registration, insurance, and all necessary legal documentation in Italy. | IT: Gestione completa dell'immatricolazione, dell'assicurazione e di tutta la documentazione legale necessaria in Italia. | RU: Полное оформление регистрации транспортных средств, страховки и всей необходимой юридической документации в Италии. | UA: Повне оформлення реєстрації транспортних засобів, страховки та всієї необхідної юридичної документації в Італії.",          imageSrc: "https://img.b2bpic.net/free-photo/registration-document-car-keys-paperwork-desk_23-2149028886.jpg?_wi=1",          imageAlt: "Car registration documents and keys",          buttonIcon: FileText,
          buttonHref: "/contact"
        },
        {
          title: "EN: Maintenance & Servicing | IT: Manutenzione e Assistenza | RU: Обслуживание и сервис | UA: Обслуговування та сервіс",          description: "EN: Coordination of premium maintenance, repairs, and annual inspections with trusted service providers. | IT: Coordinamento di manutenzione, riparazioni e ispezioni annuali premium con fornitori di servizi di fiducia. | RU: Координация премиального обслуживания, ремонта и ежегодных инспекций с проверенными поставщиками услуг. | UA: Координація преміального обслуговування, ремонту та щорічних інспекцій з перевіреними постачальниками послуг.",          imageSrc: "https://img.b2bpic.net/free-photo/mechanic-work-car-garage_23-2149028876.jpg?_wi=1",          imageAlt: "Car being serviced in a garage",          buttonIcon: Settings,
          buttonHref: "/contact"
        },
        {
          title: "EN: Luxury Chauffeur Services | IT: Servizi Autista di Lusso | RU: Услуги роскошного шофера | UA: Послуги розкішного шофера",          description: "EN: Professional and discreet chauffeurs for your business, leisure, and special event transport needs. | IT: Autisti professionisti e discreti per le vostre esigenze di trasporto aziendali, di svago e per eventi speciali. | RU: Профессиональные и дискретные шоферы для ваших деловых, развлекательных и транспортных потребностей для особых мероприятий. | UA: Професійні та дискретні шофери для ваших ділових, розважальних та транспортних потреб для особливих заходів.",          imageSrc: "https://img.b2bpic.net/free-photo/elegant-businesswoman-sitting-backseat-car_23-2148784180.jpg?_wi=1",          imageAlt: "Woman in a luxury car with a chauffeur",          buttonIcon: Key,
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
