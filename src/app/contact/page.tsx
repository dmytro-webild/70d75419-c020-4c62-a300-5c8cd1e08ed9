"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';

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
          name: "Home",
          id: "/",
        },
        {
          name: "Documents",
          id: "/documents",
        },
        {
          name: "Real Estate",
          id: "/real-estate",
        },
        {
          name: "Cars",
          id: "/cars",
        },
        {
          name: "Concierge",
          id: "/concierge",
        },
        {
          name: "Contact",
          id: "/contact",
        },
      ]}
      brandName="Bonanno Executive"
    />
  </div>

  <div id="contact-form" data-section="contact-form">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="EN: Connect with Us | IT: Connettiti con Noi | RU: Свяжитесь с нами | UA: Зв'яжіться з нами"
      title="EN: Your Elite Assistant in Italy Awaits | IT: Il Tuo Assistente d'Élite in Italia Ti Aspetta | RU: Ваш элитный помощник в Италии ждет вас | UA: Ваш елітний помічник в Італії чекає на вас"
      description="EN: Reach out to Bonanno Executive for unparalleled personal assistance across Italy. We're here to manage your legal, real estate, transport, and concierge needs with discretion and efficiency. Fill out the form or use our direct contact options below. | IT: Contattate Bonanno Executive per un'assistenza personale ineguagliabile in tutta Italia. Siamo qui per gestire le vostre esigenze legali, immobiliari, di trasporto e concierge con discrezione ed efficienza. Compilate il modulo o utilizzate le nostre opzioni di contatto diretto qui sotto. | RU: Обратитесь в Bonanno Executive за беспрецедентной личной помощью по всей Италии. Мы здесь, чтобы управлять вашими юридическими, имущественными, транспортными и консьерж-потребностями с осмотрительностью и эффективностью. Заполните форму или используйте наши прямые контактные данные ниже. | UA: Зверніться до Bonanno Executive за неперевершеною особистою допомогою по всій Італії. Ми тут, щоб керувати вашими юридичними, майновими, транспортними та консьєрж-потребами з обачністю та ефективністю. Заповніть форму або скористайтеся нашими прямими контактними даними нижче."
      inputPlaceholder="Your Email"
      buttonText="EN: Send Message | IT: Invia Messaggio | RU: Отправить сообщение | UA: Надіслати повідомлення"
    />
  </div>

  <div id="faq-contact" data-section="faq-contact">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq1",
          title: "EN: What regions in Italy do you cover? | IT: Quali regioni d'Italia coprite? | RU: Какие регионы Италии вы обслуживаете? | UA: Які регіони Італії ви обслуговуєте?",
          content: "EN: We offer comprehensive personal assistant services across all major regions of Italy, including Lombardy (Milan), Lazio (Rome), Tuscany, Veneto (Venice), and Campania (Naples), ensuring nationwide coverage. | IT: Offriamo servizi completi di assistente personale in tutte le principali regioni d'Italia, tra cui Lombardia (Milano), Lazio (Roma), Toscana, Veneto (Venezia) e Campania (Napoli), garantendo una copertura nazionale. | RU: Мы предлагаем комплексные услуги личного помощника во всех основных регионах Италии, включая Ломбардию (Милан), Лацио (Рим), Тоскану, Венето (Венеция) и Кампанию (Неаполь), обеспечивая общенациональное покрытие. | UA: Ми пропонуємо комплексні послуги особистого помічника в усіх основних регіонах Італії, включаючи Ломбардію (Мілан), Лаціо (Рим), Тоскану, Венето (Венеція) та Кампанію (Неаполь), забезпечуючи загальнонаціональне покриття.",
        },
        {
          id: "faq2",
          title: "EN: How do you ensure client discretion and privacy? | IT: Come garantite la discrezione e la privacy del cliente? | RU: Как вы обеспечиваете конфиденциальность и приватность клиентов? | UA: Як ви забезпечуєте конфіденційність та приватність клієнтів?",
          content: "EN: Discretion is a cornerstone of our service. All client information and engagements are handled with the strictest confidentiality protocols, ensuring your privacy is always protected. Our team is trained in high-level data protection standards. | IT: La discrezione è un pilastro del nostro servizio. Tutte le informazioni e gli impegni del cliente sono gestiti con i più severi protocolli di riservatezza, garantendo che la vostra privacy sia sempre protetta. Il nostro team è formato secondo elevati standard di protezione dei dati. | RU: Конфиденциальность является краеугольным камнем нашего сервиса. Вся информация и взаимодействие с клиентами обрабатываются в соответствии со строжайшими протоколами конфиденциальности, обеспечивая постоянную защиту вашей приватности. Наша команда обучена высоким стандартам защиты данных. | UA: Конфіденційність є наріжним каменем нашого сервісу. Вся інформація та взаємодія з клієнтами обробляються відповідно до найсуворіших протоколів конфіденційності, забезпечуючи постійний захист вашої приватності. Наша команда навчена високим стандартам захисту даних.",
        },
        {
          id: "faq3",
          title: "EN: Can I get assistance in languages other than Italian? | IT: Posso ricevere assistenza in lingue diverse dall'italiano? | RU: Могу ли я получить помощь на других языках, кроме итальянского? | UA: Чи можу я отримати допомогу іншими мовами, крім італійської?",
          content: "EN: Absolutely. Our team includes multilingual professionals fluent in Russian, English, and Ukrainian, in addition to Italian. We ensure clear communication and support tailored to your preferred language. | IT: Assolutamente. Il nostro team include professionisti multilingue fluenti in russo, inglese e ucraino, oltre all'italiano. Garantiamo una comunicazione chiara e un supporto personalizzato nella vostra lingua preferita. | RU: Безусловно. В нашей команде работают многоязычные специалисты, свободно владеющие русским, английским и украинским языками, помимо итальянского. Мы обеспечиваем четкую связь и поддержку, адаптированную к вашему предпочтительному языку. | UA: Безумовно. Наша команда включає багатомовних фахівців, які вільно володіють російською, англійською та українською мовами, крім італійської. Ми забезпечуємо чітку комунікацію та підтримку, адаптовану до вашої бажаної мови.",
        },
        {
          id: "faq4",
          title: "EN: How do I request a quote or service? | IT: Come richiedo un preventivo o un servizio? | RU: Как запросить расценки или услугу? | UA: Як замовити розцінки чи послугу?",
          content: "EN: You can request a quote or service by filling out the contact form on our website, calling us directly, or reaching out via WhatsApp, Telegram, or Viber. Our team will promptly get back to you to discuss your specific needs. | IT: Puoi richiedere un preventivo o un servizio compilando il modulo di contatto sul nostro sito web, chiamandoci direttamente o contattandoci tramite WhatsApp, Telegram o Viber. Il nostro team ti ricontatterà prontamente per discutere le tue esigenze specifiche. | RU: Вы можете запросить расценки или услугу, заполнив контактную форму на нашем сайте, позвонив нам напрямую или связавшись с нами через WhatsApp, Telegram или Viber. Наша команда оперативно свяжется с вами, чтобы обсудить ваши конкретные потребности. | UA: Ви можете замовити розцінки або послугу, заповнивши контактну форму на нашому веб-сайті, зателефонувавши нам безпосередньо або зв'язавшись з нами через WhatsApp, Telegram або Viber. Наша команда оперативно зв'яжеться з вами, щоб обговорити ваші конкретні потреби.",
        },
        {
          id: "faq5",
          title: "EN: What types of clients do you typically serve? | IT: Che tipo di clienti servite tipicamente? | RU: Каких клиентов вы обычно обслуживаете? | UA: Яких клієнтів ви зазвичай обслуговуєте?",
          content: "EN: We primarily serve high-net-worth private clients and businesses that require specialized, discreet, and efficient assistance with legal, real estate, transport, documentation, concierge, and financial matters in Italy. | IT: Serviamo principalmente clienti privati e aziende con alto patrimonio che richiedono assistenza specializzata, discreta ed efficiente per questioni legali, immobiliari, di trasporto, documentazione, concierge e finanziarie in Italia. | RU: Мы в основном обслуживаем состоятельных частных клиентов и предприятия, которым требуется специализированная, конфиденциальная и эффективная помощь в юридических вопросах, недвижимости, транспорте, документации, консьерж-услугах и финансовых вопросах в Италии. | UA: Ми в основному обслуговуємо заможних приватних клієнтів та підприємства, яким потрібна спеціалізована, конфіденційна та ефективна допомога з юридичними питаннями, нерухомістю, транспортом, документацією, консьєрж-послугами та фінансовими питаннями в Італії.",
        },
      ]}
      title="EN: Frequently Asked Questions | IT: Domande Frequenti | RU: Часто задаваемые вопросы | UA: Поширені запитання"
      description="EN: Find quick answers to common inquiries about our elite personal assistant services. | IT: Trovate risposte rapide alle domande più comuni sui nostri servizi di assistente personale d'élite. | RU: Найдите быстрые ответы на часто задаваемые вопросы о наших элитных услугах личного помощника. | UA: Знайдіть швидкі відповіді на поширені запитання щодо наших елітних послуг особистого помічника."
      tag="EN: Support | IT: Supporto | RU: Поддержка | UA: Підтримка"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "EN: Home | IT: Home | RU: Главная | UA: Головна",
              href: "/",
            },
            {
              label: "EN: Documents | IT: Documenti | RU: Документы | UA: Документи",
              href: "/documents",
            },
            {
              label: "EN: Real Estate | IT: Immobiliare | RU: Недвижимость | UA: Нерухомість",
              href: "/real-estate",
            },
          ],
        },
        {
          items: [
            {
              label: "EN: Cars | IT: Auto | RU: Автомобили | UA: Автомобілі",
              href: "/cars",
            },
            {
              label: "EN: Concierge | IT: Concierge | RU: Консьерж | UA: Консьєрж",
              href: "/concierge",
            },
            {
              label: "EN: Contact | IT: Contatti | RU: Контакты | UA: Контакти",
              href: "/contact",
            },
          ],
        },
        {
          items: [
            {
              label: "LinkedIn",
              href: "https://linkedin.com",
            },
            {
              label: "Instagram",
              href: "https://instagram.com",
            },
            {
              label: "Telegram",
              href: "https://t.me/bonannoexecutive",
            },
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
