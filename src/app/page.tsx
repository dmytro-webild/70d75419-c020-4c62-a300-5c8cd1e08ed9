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
      button={{
        text: "Українська",        href: "/ua"
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Bonanno Executive: Your Elite Personal Assistant in Italy"
      description="Navigate Italy with unparalleled ease. Bonanno Executive provides discerning clients with bespoke legal, real estate, transport, and concierge solutions. Experience seamless service and absolute discretion."
      testimonials={[
        {
          name: "Alessandro V.",          handle: "@AVilla",          testimonial: "Bonanno Executive transformed my relocation to Milan. Every detail, from legal to real estate, was handled with unmatched professionalism and speed. Truly a white-glove service.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/senior-businessman-with-arms-crossed-outside-modern-office-building_1139-1077.jpg",          imageAlt: "Smiling man in a suit"},
        {
          name: "Maria S.",          handle: "@MSmith",          testimonial: "Bonanno Executive's team ensured my complex real estate transaction was seamless and stress-free. Their attention to detail and proactive communication were outstanding. Highly recommend their services for anyone in Italy.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/hotel-receptionist-work_23-2149661580.jpg?_wi=1",          imageAlt: "elegant businesswoman portrait smile"},
      ]}
      buttons={[
        {
          text: "Request Consultation",          href: "/contact"},
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/hotel-receptionist-work_23-2149661580.jpg?_wi=2"
      imageAlt="Luxury Italian villa with a personal assistant managing details"
      showBlur={true}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Unrivaled Expertise for Your Italian Endeavors"
      buttons={[
        {
          text: "Learn More",          href: "/about"},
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
          title: "Documents & Legal",          description: "From residence permits to legal appeals, we manage all your critical documentation needs.",          bentoComponent: "reveal-icon",          icon: FileText,
        },
        {
          title: "Real Estate",          description: "Expert guidance through buying, selling, and managing luxury properties in Italy.",          bentoComponent: "reveal-icon",          icon: Home,
        },
        {
          title: "Cars & Transport",          description: "Seamless vehicle acquisition, registration, and luxury chauffeur services.",          bentoComponent: "reveal-icon",          icon: Car,
        },
        {
          title: "Concierge Service",          description: "Personalized support for appointments, bookings, and exclusive experiences.",          bentoComponent: "reveal-icon",          icon: Briefcase,
        },
      ]}
      title="Our Core Expertise"
      description="Bonanno Executive covers all essential aspects of living and operating in Italy with unparalleled professionalism."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",          value: "99%",          title: "Client Satisfaction",          description: "Our unwavering dedication to client needs.",          imageSrc: "http://img.b2bpic.net/free-photo/closeup-friendly-handshake_74855-1542.jpg",          imageAlt: "Smiling executive clients"},
        {
          id: "2",          value: "15+",          title: "Years of Expertise",          description: "A legacy of refined service in Italy.",          imageSrc: "http://img.b2bpic.net/free-photo/close-up-company-team-working_23-2149145163.jpg",          imageAlt: "Vintage clock representing years of experience"},
        {
          id: "3",          value: "Nationwide",          title: "Italian Coverage",          description: "Seamless support across all major Italian regions.",          imageSrc: "http://img.b2bpic.net/free-photo/colorful-rainbow-appearing-sky-nature-landscape_23-2151521520.jpg",          imageAlt: "Map of Italy with highlighted regions"},
      ]}
      title="Our Commitment to Excellence"
      description="Trust, experience, and comprehensive coverage underpin every service we provide."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",          title: "Unmatched Efficiency",          quote: "Bonanno Executive provided an exceptionally smooth process for my property acquisition in Tuscany. Their attention to detail and swift execution truly set them apart. Highly recommended for anyone seeking premium service.",          name: "Marco Rossi",          role: "CEO, Rossi Holdings",          imageSrc: "http://img.b2bpic.net/free-photo/positive-confident-businessman-posing-outside_74855-1183.jpg",          imageAlt: "Marco Rossi, CEO, Rossi Holdings"},
        {
          id: "2",          title: "Absolute Discretion",          quote: "For sensitive legal matters, discretion is paramount. Bonanno Executive handled my case with the utmost privacy and professionalism, delivering results beyond expectation. A trusted partner.",          name: "Sofia Lombardi",          role: "Private Investor",          imageSrc: "http://img.b2bpic.net/free-photo/portrait-businessman-with-folded-arms-looking-camera_23-2147955314.jpg",          imageAlt: "Sofia Lombardi, Private Investor"},
        {
          id: "3",          title: "Seamless Integration",          quote: "Relocating to Rome was effortless thanks to Bonanno Executive. From securing my ideal apartment to managing all residency documents, their support was invaluable. Truly made Italy feel like home.",          name: "David Chen",          role: "Tech Entrepreneur",          imageSrc: "http://img.b2bpic.net/free-photo/short-haired-pretty-woman-brown-bra-light-blue-shirts-laughs-cozy-atmosphere-outside_197531-18158.jpg",          imageAlt: "David Chen, Tech Entrepreneur"},
        {
          id: "4",          title: "Beyond Expectations",          quote: "Our family's needs are diverse, from securing rare classic cars to private event planning. Bonanno Executive consistently goes above and beyond, offering solutions we didn't even know were possible. An indispensable partner.",          name: "Sergei Orlov",          role: "Family Office Director",          imageSrc: "http://img.b2bpic.net/free-photo/handsome-muscular-caucasian-male-dresses-white-shirt-near-window-morning_613910-6365.jpg",          imageAlt: "Sergei Orlov, Family Office Director"},
        {
          id: "5",          title: "Masterful Logistics",          quote: "Managing international transport and documentation for our business operations in Italy used to be a challenge. Bonanno Executive turned it into a seamless process. Their logistical expertise is truly masterful.",          name: "Maria Popova",          role: "Operations Manager, Global Corp",          imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-using-tablet-celebrating-success-outdoor-cafe_1262-18867.jpg",          imageAlt: "Maria Popova, Operations Manager, Global Corp"},
      ]}
      title="Voices of Our Esteemed Clients"
      description="Discover why high-net-worth individuals and businesses trust Bonanno Executive for their most critical needs in Italy."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Luxury Hotel Group",        "Private Wealth Bank",        "International Law Firm",        "Boutique Real Estate",        "Exclusive Automotive Club",        "VIP Concierge Network",        "Corporate Advisory Firm"]}
      title="Trusted by Discerning Clients and Partners"
      description="Our network of trusted associations underscores our commitment to excellence and unparalleled service delivery."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Home",              href: "/"},
            {
              label: "Documents",              href: "/documents"},
            {
              label: "Real Estate",              href: "/real-estate"},
          ],
        },
        {
          items: [
            {
              label: "Cars",              href: "/cars"},
            {
              label: "Concierge",              href: "/concierge"},
            {
              label: "Contact",              href: "/contact"},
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
