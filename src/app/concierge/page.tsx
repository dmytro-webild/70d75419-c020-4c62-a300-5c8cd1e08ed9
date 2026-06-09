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

  <div id="concierge-services" data-section="concierge-services">
    <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={false}
      title="Индивидуальные консьерж-решения"
      description="Ощутите индивидуальную помощь во всех аспектах вашей жизни в Италии, от эксклюзивного доступа до необходимой поддержки."
      features={[
        {
          title: "Персональные маршруты",          description: "Индивидуальные планы путешествий, культурные туры и уникальные впечатления, адаптированные к вашим предпочтениям.",          imageSrc: "https://img.b2bpic.net/free-photo/woman-holding-map-looking-away_23-2150865427.jpg?_wi=1",          imageAlt: "Woman holding a map planning itinerary",          buttonIcon: Calendar,
          buttonHref: "/contact"
        },
        {
          title: "Эксклюзивный доступ к мероприятиям",          description: "VIP-доступ к модным показам, художественным выставкам, спортивным мероприятиям и частным встречам по всей Италии.",          imageSrc: "https://img.b2bpic.net/free-photo/group-well-dressed-friends-at-luxury-gala-event_23-2149591038.jpg?_wi=1",          imageAlt: "People at a gala event",          buttonIcon: Briefcase,
          buttonHref: "/contact"
        },
        {
          title: "Бронирование ресторанов и развлечений",          description: "Бронирование в ресторанах, отмеченных звездами Мишлен, услуги частного шеф-повара и лучшие места на культурных представлениях.",          imageSrc: "https://img.b2bpic.net/free-photo/wine-glasses-arrangement_23-2149792036.jpg?_wi=1",          imageAlt: "Fine dining table setting",          buttonIcon: Utensils,
          buttonHref: "/contact"
        },
        {
          title: "Путешествия и размещение",          description: "Организация роскошных трансферов, чартерных рейсов на частных самолетах, аренда яхт и бронирование эксклюзивных вилл и отелей.",          imageSrc: "https://img.b2bpic.net/free-photo/woman-sitting-next-airplane-window-flying-plane_23-2150865510.jpg?_wi=1",          imageAlt: "Woman looking out of a private jet window",          buttonIcon: Plane,
          buttonHref: "/contact"
        },
        {
          title: "Координация здоровья и благополучия",          description: "Доступ к ведущим медицинским специалистам, частным клиникам, спа-курортам и персонализированным фитнес-программам.",          imageSrc: "https://img.b2bpic.net/free-photo/beautiful-brunette-spa-salon_23-2149591011.jpg?_wi=1",          imageAlt: "Woman relaxing at a spa",          buttonIcon: Heart,
          buttonHref: "/contact"
        },
        {
          title: "Помощь в роскошном шопинге",          description: "Персональные шоперы, эксклюзивный доступ к бутикам и поиск редких и дорогостоящих товаров.",          imageSrc: "https://img.b2bpic.net/free-photo/woman-posing-with-colorful-shopping-bags_23-2148784189.jpg?_wi=1",          imageAlt: "Woman holding shopping bags",          buttonIcon: ShoppingCart,
          buttonHref: "/contact"
        },
        {
          title: "Безопасность и VIP-защита",          description: "Сдержанные и профессиональные услуги безопасности, включая личных телохранителей и безопасный транспорт.",          imageSrc: "https://img.b2bpic.net/free-photo/security-agent-guarding-vip-event_23-2149028912.jpg?_wi=1",          imageAlt: "Security agent at an event",          buttonIcon: Shield,
          buttonHref: "/contact"
        },
        {
          title: "Специальные запросы и индивидуальные услуги",          description: "Какой бы ни была ваша уникальная потребность, наша команда стремится удовлетворить ее с творчеством и эффективностью.",          imageSrc: "https://img.b2bpic.net/free-photo/concierge-service-bell_23-2149591019.jpg?_wi=1",          imageAlt: "Concierge bell and elegant hands",          buttonIcon: Star,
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
