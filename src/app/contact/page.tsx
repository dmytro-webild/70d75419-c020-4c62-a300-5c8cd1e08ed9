"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import { MapPin, Mail, Phone, MessageCircle, Send, PlusCircle } from "lucide-react";

export const metadata = {
    title: "Contact Bonanno Executive | Get in Touch for Elite Services in Italy",    description: "Reach out to Bonanno Executive for inquiries regarding legal, real estate, transport, documentation, and concierge services in Italy. Contact us via form, WhatsApp, Telegram, Viber, email, phone, or visit our office.",    keywords: ["contact Bonanno Executive, personal assistant Italy, legal help Italy, real estate agent Italy, luxury transport Italy, concierge contact, Bonanno Executive office, WhatsApp Italy, Telegram Italy, Viber Italy"],
    openGraph: {
      title: "Contact Bonanno Executive | Get in Touch for Elite Services in Italy",      description: "Reach out to Bonanno Executive for inquiries regarding legal, real estate, transport, documentation, and concierge services in Italy.",      url: "https://www.bonannoexecutive.com/contact",      siteName: "Bonanno Executive",      images: [
        {
          url: "http://img.b2bpic.net/free-photo/hotel-receptionist-work_23-2149661580.jpg",          alt: "Contact us at Bonanno Executive"
        }
      ],
      type: "website"
    },
    twitter: {
      card: "summary_large_image",      title: "Contact Bonanno Executive | Get in Touch for Elite Services in Italy",      description: "Reach out to Bonanno Executive for inquiries regarding legal, real estate, transport, documentation, and concierge services in Italy.",      images: [
        "http://img.b2bpic.net/free-photo/hotel-receptionist-work_23-2149661580.jpg"
      ]
    },
    robots: {
      index: true,
      follow: true
    }
};

export default function ContactPage() {
    const handleFormSubmit = (email: string) => {
        console.log("Contact form submitted with email:", email);
        // Implement actual form submission logic here (e.g., API call)
        alert("Thank you for your message! We will get back to you shortly.");
    };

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
                            { name: "Contact", id: "/contact" }
                        ]}
                        brandName="Bonanno Executive"
                    />
                </div>

                <div id="contact-main" data-section="contact-main">
                    <ContactSplit
                        tag="GET IN TOUCH"
                        title="Connect with Bonanno Executive"
                        description="We are here to assist you with all your elite personal assistance needs in Italy. Reach out to us through the form below or via any of our direct contact options."
                        background={{ variant: 'radial-gradient' }}
                        useInvertedBackground={false}
                        imageSrc="http://img.b2bpic.net/free-photo/young-man-wearing-headphones-writing-something-his-notebook_1098-19349.jpg?_wi=1"
                        imageAlt="Elegant office setting with phone and laptop"
                        mediaAnimation="slide-up"
                        mediaPosition="right"
                        inputPlaceholder="Your Message or Inquiry"
                        buttonText="Send Message"
                        termsText="By sending a message, you agree to our Privacy Policy."
                        onSubmit={handleFormSubmit}
                    />
                </div>
                
                <section id="additional-contacts" className="py-20 bg-[var(--background)]">
                  <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                      <div className="flex flex-col items-center text-center p-6 rounded-lg shadow-lg bg-[var(--card)] animate-fade-in-up">
                          <MapPin className="h-10 w-10 text-[var(--primary-cta)] mb-4" />
                          <h3 className="text-xl font-semibold mb-2">Office Location</h3>
                          <p className="text-[var(--foreground)] mb-4">Via Roma, 123<br/>00100 Rome, Italy</p>
                          <a href="https://maps.app.goo.gl/YourGoogleMapsLinkHere" target="_blank" rel="noopener noreferrer" className="text-[var(--secondary-cta)] hover:underline">View on Google Maps</a>
                      </div>
                      <div className="flex flex-col items-center text-center p-6 rounded-lg shadow-lg bg-[var(--card)] animate-fade-in-up delay-100">
                          <Mail className="h-10 w-10 text-[var(--primary-cta)] mb-4" />
                          <h3 className="text-xl font-semibold mb-2">Email Us</h3>
                          <a href="mailto:info@bonannoexecutive.com" className="text-[var(--foreground)] hover:underline">info@bonannoexecutive.com</a>
                      </div>
                      <div className="flex flex-col items-center text-center p-6 rounded-lg shadow-lg bg-[var(--card)] animate-fade-in-up delay-200">
                          <Phone className="h-10 w-10 text-[var(--primary-cta)] mb-4" />
                          <h3 className="text-xl font-semibold mb-2">Call Us</h3>
                          <a href="tel:+39061234567" className="text-[var(--foreground)] hover:underline">+39 06 1234 567</a>
                      </div>
                      <div className="flex flex-col items-center text-center p-6 rounded-lg shadow-lg bg-[var(--card)] animate-fade-in-up delay-300">
                          <MessageCircle className="h-10 w-10 text-[var(--primary-cta)] mb-4" />
                          <h3 className="text-xl font-semibold mb-2">WhatsApp</h3>
                          <a href="https://wa.me/39061234567" target="_blank" rel="noopener noreferrer" className="text-[var(--foreground)] hover:underline">Message us on WhatsApp</a>
                      </div>
                      <div className="flex flex-col items-center text-center p-6 rounded-lg shadow-lg bg-[var(--card)] animate-fade-in-up delay-400">
                          <Send className="h-10 w-10 text-[var(--primary-cta)] mb-4" />
                          <h3 className="text-xl font-semibold mb-2">Telegram</h3>
                          <a href="https://t.me/bonannoexecutive" target="_blank" rel="noopener noreferrer" className="text-[var(--foreground)] hover:underline">Chat on Telegram</a>
                      </div>
                      <div className="flex flex-col items-center text-center p-6 rounded-lg shadow-lg bg-[var(--card)] animate-fade-in-up delay-500">
                          <PlusCircle className="h-10 w-10 text-[var(--primary-cta)] mb-4" />
                          <h3 className="text-xl font-semibold mb-2">Viber</h3>
                          <a href="viber://chat?number=+39061234567" target="_blank" rel="noopener noreferrer" className="text-[var(--foreground)] hover:underline">Message us on Viber</a>
                      </div>
                  </div>
                </section>

                <div id="footer" data-section="footer">
                    <FooterLogoEmphasis
                        columns={[
                            { items: [{ label: "EN: Home | IT: Home | RU: Главная | UA: Головна", href: "/" }, { label: "EN: Documents | IT: Documenti | RU: Документы | UA: Документи", href: "/documents" }, { label: "EN: Real Estate | IT: Immobiliare | RU: Недвижимость | UA: Нерухомість", href: "/real-estate" }] },
                            { items: [{ label: "EN: Cars | IT: Auto | RU: Автомобили | UA: Автомобілі", href: "/cars" }, { label: "EN: Concierge | IT: Concierge | RU: Консьерж | UA: Консьєрж", href: "/concierge" }, { label: "EN: Contact | IT: Contatti | RU: Контакты | UA: Контакти", href: "/contact" }] },
                            { items: [{ label: "LinkedIn", href: "https://linkedin.com" }, { label: "Instagram", href: "https://instagram.com" }, { label: "Telegram", href: "https://t.me/bonannoexecutive" }] }
                        ]}
                        logoText="Bonanno Executive"
                    />
                </div>
            </ReactLenis>
        </ThemeProvider>
    );
}