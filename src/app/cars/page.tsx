"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';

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

        <div id="cars-services" data-section="cars-services">
          <FeatureCardTwentyEight
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={false}
            title="Premium Car & Transport Solutions in Italy"
            description="From luxury vehicle acquisition to seamless registration and chauffeuring, we handle all your automotive needs."
            features={[
              { id: "1", title: "Luxury Vehicle Acquisition", subtitle: "Sourcing and purchasing exclusive cars from private collections or dealerships.", category: "Buying", value: "Exclusive Access" },
              { id: "2", title: "Import & Registration Services", subtitle: "Managing all customs, import duties, and vehicle registration processes.", category: "Legal & Admin", value: "Hassle-Free Compliance" },
              { id: "3", title: "Private Driver & Chauffeur Services", subtitle: "Professional and discreet transport for all your travel needs.", category: "Transport", value: "Personalized Mobility" },
              { id: "4", title: "Maintenance & Logistics Management", subtitle: "Coordinating vehicle servicing, storage, and transportation.", category: "Post-Acquisition", value: "Fleet Care" }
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
