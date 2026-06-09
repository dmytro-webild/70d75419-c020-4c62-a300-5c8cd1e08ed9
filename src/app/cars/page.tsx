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
          name: "Главная",          id: "/"},
        {
          name: "Документы",          id: "/documents"},
        {
          name: "Недвижимость",          id: "/real-estate"},
        {
          name: "Автомобили",          id: "/cars"},
        {
          name: "Консьерж",          id: "/concierge"},
        {
          name: "Контакты",          id: "/contact"},
      ]}
      brandName="Bonanno Executive"
    />
  </div>

  <div id="cars-services" data-section="cars-services">
    <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={false}
      title="Наши эксклюзивные автомобильные услуги"
      description="От приобретения роскошных автомобилей до комплексного обслуживания, мы гарантируем точное и конфиденциальное удовлетворение ваших автомобильных потребностей."
      features={[
        {
          title: "Приобретение роскошных автомобилей",          description: "Экспертная помощь в поиске и покупке элитных автомобилей, обеспечивающая беспрепятственный и конфиденциальный процесс.",          imageSrc: "https://img.b2bpic.net/free-photo/side-view-red-sport-car-parked-city-street-day_23-2150865489.jpg?_wi=1",          imageAlt: "Luxury red sports car",          buttonIcon: Car,
          buttonHref: "/contact"
        },
        {
          title: "Регистрация и документация",          description: "Полное оформление регистрации транспортных средств, страховки и всей необходимой юридической документации в Италии.",          imageSrc: "https://img.b2bpic.net/free-photo/registration-document-car-keys-paperwork-desk_23-2149028886.jpg?_wi=1",          imageAlt: "Car registration documents and keys",          buttonIcon: FileText,
          buttonHref: "/contact"
        },
        {
          title: "Обслуживание и сервис",          description: "Координация премиального обслуживания, ремонта и ежегодных инспекций с проверенными поставщиками услуг.",          imageSrc: "https://img.b2bpic.net/free-photo/mechanic-work-car-garage_23-2149028876.jpg?_wi=1",          imageAlt: "Car being serviced in a garage",          buttonIcon: Settings,
          buttonHref: "/contact"
        },
        {
          title: "Услуги роскошного шофера",          description: "Профессиональные и дискретные шоферы для ваших деловых, развлекательных и транспортных потребностей для особых мероприятий.",          imageSrc: "https://img.b2bpic.net/free-photo/elegant-businesswoman-sitting-backseat-car_23-2148784180.jpg?_wi=1",          imageAlt: "Woman in a luxury car with a chauffeur",          buttonIcon: Key,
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
              label: "Главная",              href: "/"},
            {
              label: "Документы",              href: "/documents"},
            {
              label: "Недвижимость",              href: "/real-estate"},
          ],
        },
        {
          items: [
            {
              label: "Автомобили",              href: "/cars"},
            {
              label: "Консьерж",              href: "/concierge"},
            {
              label: "Контакты",              href: "/contact"},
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
