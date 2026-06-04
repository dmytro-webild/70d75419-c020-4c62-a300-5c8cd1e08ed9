"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';

export default function DocumentsPage() {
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

        <div id="documents-services" data-section="documents-services">
          <FeatureCardTwentyEight
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={false}
            title="Comprehensive English Document Services"
            description="Expert assistance for all your English document needs in Italy, from legal papers to personal records."
            features={[
              { id: "1", title: "Visa & Residency Applications", subtitle: "Expert guidance for obtaining Italian visas and residency permits.", category: "Personal Documents", value: "Strategic Planning" },
              { id: "2", title: "Work & Business Contracts", subtitle: "Drafting and reviewing employment and commercial agreements.", category: "Legal Documents", value: "Contract Management" },
              { id: "3", title: "Property Deeds & Transfers", subtitle: "Managing all documentation for real estate transactions.", category: "Real Estate", value: "Title Assurance" },
              { id: "4", title: "Business Registration", subtitle: "Assisting with company formation and legal registration in Italy.", category: "Corporate Documents", value: "Entity Formation" },
              { id: "5", title: "Marriage Certificates & Registrations", subtitle: "Handling all legal aspects of marriage documentation.", category: "Civil Status", value: "Civil Union Support" },
              { id: "6", title: "Birth Certificates & Citizenship", subtitle: "Support for birth registrations and Italian citizenship applications.", category: "Civil Status", value: "Ancestry Documentation" },
              { id: "7", title: "Divorce Decrees & Separation", subtitle: "Legal support and document management for marital separations.", category: "Legal Documents", value: "Family Law Support" },
              { id: "8", title: "Power of Attorney", subtitle: "Preparing and validating general and special powers of attorney.", category: "Legal Documents", value: "Legal Representation" },
              { id: "9", title: "Will & Estate Planning", subtitle: "Drafting wills and managing inheritance documentation.", category: "Estate Planning", value: "Legacy Protection" },
              { id: "10", title: "Apostille & Legalization Services", subtitle: "Ensuring international recognition of your Italian documents.", category: "International Documents", value: "Cross-Border Validation" },
              { id: "11", title: "Official Document Translations", subtitle: "Certified translations for legal and official purposes.", category: "Language Services", value: "Multilingual Support" },
              { id: "12", title: "Document Authentication & Notarization", subtitle: "Verifying the authenticity of documents with legal officials.", category: "Legal Compliance", value: "Official Verification" }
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
