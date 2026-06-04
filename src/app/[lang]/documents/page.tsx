"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { useLocale, useTranslations } from 'next-intl';

export default function DocumentsPage() {
  const locale = useLocale();
  const t = useTranslations('DocumentsPage');
  const tNav = useTranslations('Navigation');
  const tFooter = useTranslations('Footer');

  const navItems = [
    { name: tNav('home'), id: `/${locale}/` },
    { name: tNav('documents'), id: `/${locale}/documents` },
    { name: tNav('realEstate'), id: `/${locale}/real-estate` },
    { name: tNav('cars'), id: `/${locale}/cars` },
    { name: tNav('concierge'), id: `/${locale}/concierge` },
    { name: tNav('contact'), id: `/${locale}/contact` },
  ];

  const footerColumns = [
    {
      items: [
        { label: tFooter('home'), href: `/${locale}/` },
        { label: tFooter('documents'), href: `/${locale}/documents` },
        { label: tFooter('realEstate'), href: `/${locale}/real-estate` },
      ],
    },
    {
      items: [
        { label: tFooter('cars'), href: `/${locale}/cars` },
        { label: tFooter('concierge'), href: `/${locale}/concierge` },
        { label: tFooter('contact'), href: `/${locale}/contact` },
      ],
    },
    {
      items: [
        { label: "LinkedIn", href: "https://linkedin.com" },
        { label: "Instagram", href: "https://instagram.com" },
        { label: "Telegram", href: "https://t.me/bonannoexecutive" },
      ],
    },
  ];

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
          <NavbarStyleApple navItems={navItems} brandName="Bonanno Executive" />
        </div>
        <main className="min-h-screen py-20 flex flex-col items-center justify-center">
          <h1 className="text-4xl font-bold">{t('title')}</h1>
          <p className="text-lg mt-4">{t('description')}</p>
        </main>
        <div id="footer" data-section="footer">
          <FooterLogoEmphasis columns={footerColumns} logoText="Bonanno Executive" />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
