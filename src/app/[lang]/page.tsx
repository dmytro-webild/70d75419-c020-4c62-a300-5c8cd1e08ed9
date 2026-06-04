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
import { useLocale, useTranslations } from 'next-intl';

export default function LandingPage() {
  const locale = useLocale();
  const t = useTranslations('Index');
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
      <NavbarStyleApple
      navItems={navItems}
      brandName="Bonanno Executive"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title={t('hero.title')}
      description={t('hero.description')}
      testimonials={[
        {
          name: "Alessandro V.",          handle: "@AVilla",          testimonial: t('hero.testimonials.alessandro.testimonial'),          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/senior-businessman-with-arms-crossed-outside-modern-office-building_1139-1077.jpg",          imageAlt: "Smiling man in a suit"},
        {
          name: "Maria S.",          handle: "@MSmith",          testimonial: t('hero.testimonials.maria.testimonial'),          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/hotel-receptionist-work_23-2149661580.jpg?_wi=1",          imageAlt: "elegant businesswoman portrait smile"},
      ]}
      buttons={[
        {
          text: t('hero.buttons.consultation'),          href: `/${locale}/contact`},
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/hotel-receptionist-work_23-2149661580.jpg?_wi=2"
      imageAlt="Luxury Italian villa with a personal assistant managing details"
      showBlur={true}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title={t('about.title')}
      buttons={[
        {
          text: t('about.buttons.learnMore'),          href: `/${locale}/about`},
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
          title: t('features.documents.title'),          description: t('features.documents.description'),          bentoComponent: "reveal-icon",          icon: FileText,
        },
        {
          title: t('features.realEstate.title'),          description: t('features.realEstate.description'),          bentoComponent: "reveal-icon",          icon: Home,
        },
        {
          title: t('features.cars.title'),          description: t('features.cars.description'),          bentoComponent: "reveal-icon",          icon: Car,
        },
        {
          title: t('features.concierge.title'),          description: t('features.concierge.description'),          bentoComponent: "reveal-icon",          icon: Briefcase,
        },
      ]}
      title={t('features.title')}
      description={t('features.description')}
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",          value: "99%",          title: t('metrics.satisfaction.title'),          description: t('metrics.satisfaction.description'),          imageSrc: "http://img.b2bpic.net/free-photo/closeup-friendly-handshake_74855-1542.jpg",          imageAlt: "Smiling executive clients"},
        {
          id: "2",          value: "15+",          title: t('metrics.experience.title'),          description: t('metrics.experience.description'),          imageSrc: "http://img.b2bpic.net/free-photo/close-up-company-team-working_23-2149145163.jpg",          imageAlt: "Vintage clock representing years of experience"},
        {
          id: "3",          value: "Nationwide",          title: t('metrics.coverage.title'),          description: t('metrics.coverage.description'),          imageSrc: "http://img.b2bpic.net/free-photo/colorful-rainbow-appearing-sky-nature-landscape_23-2151521520.jpg",          imageAlt: "Map of Italy with highlighted regions"},
      ]}
      title={t('metrics.title')}
      description={t('metrics.description')}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",          title: t('testimonials.unmatchedEfficiency.title'),          quote: t('testimonials.unmatchedEfficiency.quote'),          name: "Marco Rossi",          role: "CEO, Rossi Holdings",          imageSrc: "http://img.b2bpic.net/free-photo/positive-confident-businessman-posing-outside_74855-1183.jpg",          imageAlt: "Marco Rossi, CEO, Rossi Holdings"},
        {
          id: "2",          title: t('testimonials.absoluteDiscretion.title'),          quote: t('testimonials.absoluteDiscretion.quote'),          name: "Sofia Lombardi",          role: "Private Investor",          imageSrc: "http://img.b2bpic.net/free-photo/portrait-businessman-with-folded-arms-looking-camera_23-2147955314.jpg",          imageAlt: "Sofia Lombardi, Private Investor"},
        {
          id: "3",          title: t('testimonials.seamlessIntegration.title'),          quote: t('testimonials.seamlessIntegration.quote'),          name: "David Chen",          role: "Tech Entrepreneur",          imageSrc: "http://img.b2bpic.net/free-photo/short-haired-pretty-woman-brown-bra-light-blue-shirts-laughs-cozy-atmosphere-outside_197531-18158.jpg",          imageAlt: "David Chen, Tech Entrepreneur"},
        {
          id: "4",          title: t('testimonials.beyondExpectations.title'),          quote: t('testimonials.beyondExpectations.quote'),          name: "Sergei Orlov",          role: "Family Office Director",          imageSrc: "http://img.b2bpic.net/free-photo/handsome-muscular-caucasian-male-dresses-white-shirt-near-window-morning_613910-6365.jpg",          imageAlt: "Sergei Orlov, Family Office Director"},
        {
          id: "5",          title: t('testimonials.masterfulLogistics.title'),          quote: t('testimonials.masterfulLogistics.quote'),          name: "Maria Popova",          role: "Operations Manager, Global Corp",          imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-using-tablet-celebrating-success-outdoor-cafe_1262-18867.jpg",          imageAlt: "Maria Popova, Operations Manager, Global Corp"},
      ]}
      title={t('testimonials.title')}
      description={t('testimonials.description')}
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        t('socialProof.names.hotelGroup'),
        t('socialProof.names.wealthBank'),
        t('socialProof.names.lawFirm'),
        t('socialProof.names.realEstate'),
        t('socialProof.names.automotiveClub'),
        t('socialProof.names.conciergeNetwork'),
        t('socialProof.names.advisoryFirm')
      ]}
      title={t('socialProof.title')}
      description={t('socialProof.description')}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={footerColumns}
      logoText="Bonanno Executive"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
