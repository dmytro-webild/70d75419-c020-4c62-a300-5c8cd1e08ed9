"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { FileText } from "lucide-react";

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

        <div id="hero" data-section="hero">
          <HeroOverlayTestimonial
            title="EN: Specialized Document & Legal Services | IT: Servizi Documentali e Legali Specializzati | RU: Специализированные услуги по документам и праву | UA: Спеціалізовані послуги з документів та права"
            description="EN: Navigating complex Italian bureaucracy and legal requirements requires expert hands. Bonanno Executive provides comprehensive support for all your documentation and legal needs, ensuring compliance and peace of mind. | IT: Navigare la complessa burocrazia italiana e i requisiti legali richiede mani esperte. Bonanno Executive offre supporto completo per tutte le vostre esigenze documentali e legali, garantendo conformità e tranquillità. | RU: Навигация по сложной итальянской бюрократии и юридическим требованиям требует экспертных рук. Bonanno Executive предоставляет всестороннюю поддержку для всех ваших документационных и юридических потребностей, обеспечивая соблюдение норм и спокойствие. | UA: Навігація складною італійською бюрократією та правовими вимогами вимагає експертних рук. Bonanno Executive надає всебічну підтримку для всіх ваших документаційних та правових потреб, забезпечуючи відповідність та спокій."
            testimonials={[
              {
                name: "Giulia R.",                handle: "@GRossi",                testimonial: "Bonanno Executive made my Italian residency application incredibly smooth. Their legal team is highly knowledgeable and efficient. I highly recommend their services. | IT: Bonanno Executive ha reso la mia domanda di residenza italiana incredibilmente semplice. Il loro team legale è estremamente competente ed efficiente. Consiglio vivamente i loro servizi.",                rating: 5,
                imageSrc: "http://img.b2bpic.net/free-photo/confident-businesswoman-standing-office-hallway_23-2148710320.jpg?_wi=1",                imageAlt: "Smiling woman with documents"
              }
            ]}
            buttons={[
              {
                text: "EN: Enquire Now | IT: Richiedi Ora | RU: Запросить сейчас | UA: Запитати зараз",                href: "/contact"
              }
            ]}
            imageSrc="http://img.b2bpic.net/free-photo/legal-documents-with-wooden-gavel_23-2147895015.jpg?_wi=2"
            imageAlt="Legal documents with a gavel"
            showBlur={true}
          />
        </div>

        <div id="services" data-section="services">
          <FeatureCardMedia
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={false}
            title="EN: Our Comprehensive Document & Legal Services | IT: I Nostri Servizi Documentali e Legali Completi | RU: Наши комплексные услуги по документам и праву | UA: Наші комплексні послуги з документів та права"
            description="EN: From the simplest administrative task to complex legal appeals, our team ensures every detail is handled with precision and expertise. | IT: Dalla più semplice pratica amministrativa ai complessi ricorsi legali, il nostro team assicura che ogni dettaglio sia gestito con precisione e competenza. | RU: От простейших административных задач до сложных юридических апелляций, наша команда обеспечивает обработку каждой детали с точностью и экспертными знаниями. | UA: Від найпростіших адміністративних завдань до складних юридичних апеляцій, наша команда забезпечує обробку кожної деталі з точністю та експертними знаннями."
            features={[
              {
                id: "doc1",                title: "EN: Residence Permit Application | IT: Domanda di Permesso di Soggiorno | RU: Заявление на вид на жительство | UA: Заява на дозвіл на проживання",                description: "EN: Full assistance with obtaining or renewing your Italian residence permit, including document preparation and submission. | IT: Assistenza completa per l'ottenimento o il rinnovo del permesso di soggiorno italiano, inclusa la preparazione e la presentazione dei documenti. | RU: Полная помощь в получении или продлении вашего итальянского вида на жительство, включая подготовку и подачу документов. | UA: Повна допомога в отриманні або поновленні вашого італійського дозволу на проживання, включаючи підготовку та подання документів.",                tag: "Immigration",                imageSrc: "http://img.b2bpic.net/free-photo/document-signing_74855-3801.jpg?_wi=1",                imageAlt: "Signing documents",                buttons: [{ text: "EN: Enquire | IT: Richiedi | RU: Запросить | UA: Запитати", href: "/contact" }],
              },
              {
                id: "doc2",                title: "EN: Visa & Immigration Support | IT: Supporto Visti e Immigrazione | RU: Поддержка виз и иммиграции | UA: Підтримка віз та імміграції",                description: "EN: Expert guidance through the Italian visa application process for various purposes (e.g., business, work, family reunion). | IT: Guida esperta attraverso il processo di richiesta del visto italiano per vari scopi (es. affari, lavoro, ricongiungimento familiare). | RU: Экспертное руководство по процессу подачи заявления на итальянскую визу для различных целей (например, бизнес, работа, воссоединение семьи). | UA: Експертний супровід процесу подання заяви на італійську візу для різних цілей (наприклад, бізнес, робота, возз'єднання сім'ї).",                tag: "Immigration",                imageSrc: "http://img.b2bpic.net/free-photo/immigration-stamp_23-2147775535.jpg?_wi=1",                imageAlt: "Immigration stamp",                buttons: [{ text: "EN: Enquire | IT: Richiedi | RU: Запросить | UA: Запитати", href: "/contact" }],
              },
              {
                id: "doc3",                title: "EN: Legal Document Translation | IT: Traduzione Documenti Legali | RU: Перевод юридических документов | UA: Переклад юридичних документів",                description: "EN: Certified translations of legal documents (e.g., contracts, certificates) for official use in Italy and abroad. | IT: Traduzioni certificate di documenti legali (es. contratti, certificati) per uso ufficiale in Italia e all'estero. | RU: Сертифицированные переводы юридических документов (например, контрактов, свидетельств) для официального использования в Италии и за рубежом. | UA: Сертифіковані переклади юридичних документів (наприклад, контрактів, свідоцтв) для офіційного використання в Італії та за кордоном.",                tag: "Legal",                imageSrc: "http://img.b2bpic.net/free-photo/magnifying-glass-translation_23-2147761163.jpg?_wi=1",                imageAlt: "Magnifying glass over translated text",                buttons: [{ text: "EN: Enquire | IT: Richiedi | RU: Запросить | UA: Запитати", href: "/contact" }],
              },
              {
                id: "doc4",                title: "EN: Contract Review & Drafting | IT: Revisione e Redazione Contratti | RU: Проверка и составление договоров | UA: Перегляд та складання контрактів",                description: "EN: Expert review and drafting of various contracts, including real estate, employment, and commercial agreements. | IT: Revisione e redazione esperta di vari contratti, inclusi accordi immobiliari, di lavoro e commerciali. | RU: Экспертная проверка и составление различных договоров, включая договоры купли-продажи недвижимости, трудовые и коммерческие соглашения. | UA: Експертний перегляд та складання різних контрактів, включаючи угоди про нерухомість, зайнятість та комерційні угоди.",                tag: "Legal",                imageSrc: "http://img.b2bpic.net/free-photo/man-using-laptop-signing-contract_23-2147854655.jpg?_wi=1",                imageAlt: "Man signing a contract",                buttons: [{ text: "EN: Enquire | IT: Richiedi | RU: Запросить | UA: Запитати", href: "/contact" }],
              },
              {
                id: "doc5",                title: "EN: Business Registration | IT: Registrazione Aziendale | RU: Регистрация бизнеса | UA: Реєстрація бізнесу",                description: "EN: Streamlined process for registering new businesses or branches in Italy, ensuring full legal compliance. | IT: Processo snello per la registrazione di nuove attività o filiali in Italia, garantendo la piena conformità legale. | RU: Упрощенный процесс регистрации нового бизнеса или филиалов в Италии, обеспечивающий полное соблюдение законодательства. | UA: Оптимізований процес реєстрації нового бізнесу або філій в Італії, що забезпечує повну юридичну відповідність.",                tag: "Corporate",                imageSrc: "http://img.b2bpic.net/free-photo/business-registration_23-2148152066.jpg?_wi=1",                imageAlt: "Business registration form",                buttons: [{ text: "EN: Enquire | IT: Richiedi | RU: Запросить | UA: Запитати", href: "/contact" }],
              },
              {
                id: "doc6",                title: "EN: Tax ID (Codice Fiscale) Application | IT: Richiesta Codice Fiscale | RU: Заявка на налоговый номер | UA: Заявка на податковий номер",                description: "EN: Assistance with obtaining your Italian tax identification number, essential for residents and property owners. | IT: Assistenza per l'ottenimento del codice fiscale italiano, essenziale per residenti e proprietari di immobili. | RU: Помощь в получении вашего итальянского налогового идентификационного номера, необходимого для резидентов и владельцев недвижимости. | UA: Допомога в отриманні вашого італійського податкового ідентифікаційного номера, необхідного для резидентів та власників нерухомості.",                tag: "Administrative",                imageSrc: "http://img.b2bpic.net/free-photo/calculator-tax-form_23-2148419688.jpg?_wi=1",                imageAlt: "Calculator and tax form",                buttons: [{ text: "EN: Enquire | IT: Richiedi | RU: Запросить | UA: Запитати", href: "/contact" }],
              },
              {
                id: "doc7",                title: "EN: Notarization Services | IT: Servizi Notarili | RU: Нотариальные услуги | UA: Нотаріальні послуги",                description: "EN: Facilitation of notarization for deeds, agreements, and other official documents required by Italian law. | IT: Facilitazione della notarizzazione per atti, accordi e altri documenti ufficiali richiesti dalla legge italiana. | RU: Содействие нотариальному заверению актов, соглашений и других официальных документов, требуемых итальянским законодательством. | UA: Сприяння нотаріальному засвідченню актів, угод та інших офіційних документів, що вимагаються італійським законодавством.",                tag: "Legal",                imageSrc: "http://img.b2bpic.net/free-photo/old-paper-with-feather-and-ink_23-2147814763.jpg?_wi=1",                imageAlt: "Old paper with feather and ink",                buttons: [{ text: "EN: Enquire | IT: Richiedi | RU: Запросить | UA: Запитати", href: "/contact" }],
              },
              {
                id: "doc8",                title: "EN: Apostille & Legalization | IT: Apostille e Legalizzazione | RU: Апостиль и легализация | UA: Апостиль та легалізація",                description: "EN: Handling the entire process of obtaining Apostille or legalization for your documents to be recognized internationally. | IT: Gestione dell'intero processo di ottenimento dell'Apostille o della legalizzazione dei vostri documenti per essere riconosciuti a livello internazionale. | RU: Управление всем процессом получения апостиля или легализации ваших документов для международного признания. | UA: Управління усім процесом отримання апостилю або легалізації ваших документів для міжнародного визнання.",                tag: "International",                imageSrc: "http://img.b2bpic.net/free-photo/global-legal-documents_23-2147895027.jpg?_wi=1",                imageAlt: "Global legal documents",                buttons: [{ text: "EN: Enquire | IT: Richiedi | RU: Запросить | UA: Запитати", href: "/contact" }],
              },
              {
                id: "doc9",                title: "EN: Power of Attorney | IT: Procura | RU: Доверенность | UA: Довіреність",                description: "EN: Drafting and executing powers of attorney for various purposes, enabling remote management of affairs in Italy. | IT: Redazione ed esecuzione di procure per vari scopi, consentendo la gestione a distanza degli affari in Italia. | RU: Составление и оформление доверенностей для различных целей, позволяющее удаленно управлять делами в Италии. | UA: Складання та оформлення довіреностей для різних цілей, що дозволяє віддалено керувати справами в Італії.",                tag: "Legal",                imageSrc: "http://img.b2bpic.net/free-photo/legal-documents-signing_23-2148011116.jpg?_wi=1",                imageAlt: "Signing legal documents",                buttons: [{ text: "EN: Enquire | IT: Richiedi | RU: Запросить | UA: Запитати", href: "/contact" }],
              },
              {
                id: "doc10",                title: "EN: Property Due Diligence | IT: Due Diligence Immobiliare | RU: Проверка недвижимости | UA: Перевірка нерухомості",                description: "EN: Thorough legal and administrative checks on potential property acquisitions to ensure a secure investment. | IT: Controlli legali e amministrativi approfonditi su potenziali acquisizioni immobiliari per garantire un investimento sicuro. | RU: Тщательные юридические и административные проверки потенциальных приобретений недвижимости для обеспечения безопасных инвестиций. | UA: Ретельні юридичні та адміністративні перевірки потенційних придбань нерухомості для забезпечення безпечних інвестицій.",                tag: "Real Estate Legal",                imageSrc: "http://img.b2bpic.net/free-photo/magnifying-glass-real-estate_23-2148906000.jpg?_wi=1",                imageAlt: "Magnifying glass over real estate documents",                buttons: [{ text: "EN: Enquire | IT: Richiedi | RU: Запросить | UA: Запитати", href: "/contact" }],
              },
              {
                id: "doc11",                title: "EN: Driving License Conversion | IT: Conversione Patente di Guida | RU: Обмен водительских прав | UA: Обмін водійських прав",                description: "EN: Assistance with converting foreign driving licenses to Italian ones, navigating bureaucratic requirements. | IT: Assistenza per la conversione delle patenti di guida straniere in quelle italiane, navigando i requisiti burocratici. | RU: Помощь в обмене иностранных водительских прав на итальянские, преодолевая бюрократические требования. | UA: Допомога в обміні іноземних водійських прав на італійські, долаючи бюрократичні вимоги.",                tag: "Administrative",                imageSrc: "http://img.b2bpic.net/free-photo/drivers-license_23-2148505501.jpg?_wi=1",                imageAlt: "Driving license",                buttons: [{ text: "EN: Enquire | IT: Richiedi | RU: Запросить | UA: Запитати", href: "/contact" }],
              },
              {
                id: "doc12",                title: "EN: Civil Status Certificates | IT: Certificati di Stato Civile | RU: Свидетельства о гражданском состоянии | UA: Свідоцтва про цивільний стан",                description: "EN: Obtaining and legalizing birth, marriage, and death certificates for use in Italy or abroad. | IT: Ottenimento e legalizzazione di certificati di nascita, matrimonio e morte per uso in Italia o all'estero. | RU: Получение и легализация свидетельств о рождении, браке и смерти для использования в Италии или за рубежом. | UA: Отримання та легалізація свідоцтв про народження, шлюб та смерть для використання в Італії або за кордоном.",                tag: "Administrative",                imageSrc: "http://img.b2bpic.net/free-photo/birth-certificate_23-2148512214.jpg?_wi=1",                imageAlt: "Birth certificate",                buttons: [{ text: "EN: Enquire | IT: Richiedi | RU: Запросить | UA: Запитати", href: "/contact" }],
              },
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
