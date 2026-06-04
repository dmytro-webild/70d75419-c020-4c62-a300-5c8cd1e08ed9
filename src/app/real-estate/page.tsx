"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';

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

        <div id="real-estate-services" data-section="real-estate-services">
          <FeatureCardTwentyEight
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={false}
            title="Exclusive Real Estate Services in Italy"
            description="Tailored solutions for buying, selling, and managing luxury properties across Italy."
            features={[
              { id: "1", title: "Luxury Property Search & Acquisition", subtitle: "Identifying and securing exclusive properties tailored to your desires.", category: "Buying", value: "Market Access" },
              { id: "2", title: "Legal Due Diligence", subtitle: "Thorough legal checks to ensure smooth and secure property transactions.", category: "Legal Aspects", value: "Risk Mitigation" },
              { id: "3", title: "Negotiation & Contract Management", subtitle: "Expert negotiation and handling of all contractual agreements.", category: "Buying/Selling", value: "Deal Optimization" },
              { id: "4", title: "Property Management & Maintenance", subtitle: "Comprehensive management services for your Italian residence.", category: "Post-Acquisition", value: "Asset Care" },
              { id: "5", title: "Rental & Leasing Services", subtitle: "Assistance with renting out properties or finding high-end rentals.", category: "Investment/Living", value: "Rental Solutions" }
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
