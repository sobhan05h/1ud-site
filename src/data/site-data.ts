/**
 * 1UD — site content (single source of truth).
 *
 * Original source: the previous site's assets/js/site-data.js.
 * Persian text is preserved as the original `fa` value. The `en` values are
 * professional English translations. Items marked "CONFIRM" in CONTENT_REVIEW.md
 * need your verification before launch.
 */
import type { SiteData } from "./types";

export const siteData: SiteData = {
  brand: {
    name: "1UD",
    shortName: "1UD",
    domain: "1ud.ir",
    url: "https://1ud.ir",
    logo: "/images/brand/1ud-logo.webp",
    tagline: { fa: "مهندسی آینده.", en: "Engineering the Future." },
    positioning: {
      fa: "استودیوی پیشرفته فناوری دیجیتال و مهندسی نرم‌افزار",
      en: "Premium Digital Technology & Software Engineering Studio",
    },
  },

  hero: {
    badge: { fa: "آماده همکاری در پروژه‌های ویژه", en: "Available for select projects" },
    headline: { fa: "مهندسی آینده.", en: "Engineering the Future." },
    supporting: { fa: "هوش. مهندسی. نوآوری.", en: "Intelligence. Engineering. Innovation." },
    intro: {
      fa: "1UD ایده‌های پیچیده را از طریق مهندسی نرم‌افزار، هوش مصنوعی و راهکارهای مبتنی بر داده، به تجربه‌های دیجیتال هوشمند تبدیل می‌کند.",
      en: "1UD transforms complex ideas into intelligent digital experiences through software engineering, artificial intelligence, and data-driven solutions.",
    },
    founderLabel: { fa: "بنیان‌گذار", en: "Founder" },
    founderName: { fa: "سبحان", en: "Sobhan" },
    founderRole: {
      fa: "توسعه‌دهنده نرم‌افزار و پژوهشگر هوش مصنوعی و پردازش داده",
      en: "Software Developer and AI & Data Processing Researcher",
    },
    founderBio: {
      fa: "دانشجوی مهندسی کامپیوتر و توسعه‌دهنده Python با چندین تجربه عملی در برنامه‌نویسی، توسعه Backend، تحلیل داده و علم داده. علاقه‌مند به طراحی و پیاده‌سازی راهکارهای نرم‌افزاری مقیاس‌پذیر و تبدیل داده‌ها به بینش‌های کاربردی.",
      en: "Computer engineering student and Python developer with hands-on experience in programming, backend development, data analysis, and data science. Focused on designing and implementing scalable software solutions and turning data into practical insights.",
    },
    founderAvatar: "",
    stats: [
      { id: "st0", value: { fa: "+۲۵", en: "25+" }, label: { fa: "پروژه موفق", en: "successful projects" } },
      { id: "st1", value: { fa: "+۳ سال", en: "3+ years" }, label: { fa: "تجربه تخصصی", en: "professional experience" } },
      { id: "st2", value: { fa: "۱۰۰٪", en: "100%" }, label: { fa: "رضایت کارفرما", en: "client satisfaction" } },
      { id: "st3", value: { fa: "۲۴/۷", en: "24/7" }, label: { fa: "پشتیبانی فنی", en: "technical support" } },
    ],
  },

  about: {
    title: { fa: "درباره من و داستان 1UD", en: "About Me and the 1UD Story" },
    subtitle: { fa: "بخش کوتاهی از توانمندی‌ها", en: "A brief overview of capabilities" },
    paragraphs: [
      {
        fa: "من توسعه نرم‌افزار را فراتر از نوشتن کد می‌دانم. رویکرد من بر پایه درک دقیق مسئله، طراحی راهکار مناسب و پیاده‌سازی اصولی شکل گرفته است.",
        en: "I see software development as more than writing code. My approach is built on understanding the problem precisely, designing the right solution, and implementing it with discipline.",
      },
      {
        fa: "در هر پروژه تلاش می‌کنم ابتدا نیازهای واقعی را شناسایی کنم، سپس با انتخاب ابزارها و معماری مناسب، راهکاری توسعه دهم که علاوه بر پاسخ‌گویی به نیاز فعلی، قابلیت توسعه و نگهداری در آینده را نیز داشته باشد.",
        en: "In every project I first identify the real requirements, then choose the right tools and architecture to build a solution that meets today's needs while remaining extensible and maintainable.",
      },
      {
        fa: "برای من، کیفیت کد، عملکرد سیستم، ساختار داده‌ها و تجربه کاربر، بخش‌های جدایی‌ناپذیر یک محصول نرم‌افزاری هستند.",
        en: "For me, code quality, system performance, data structures, and user experience are inseparable parts of a software product.",
      },
    ],
    principles: [
      {
        id: "p0",
        title: "Problem-Oriented Thinking",
        text: {
          fa: "تمرکز بر حل مسئله، نه صرفاً پیاده‌سازی قابلیت‌ها.",
          en: "Focus on solving the actual problem, not just implementing features.",
        },
      },
      {
        id: "p1",
        title: "Clean & Maintainable Code",
        text: { fa: "نوشتن کدی ساختارمند، قابل‌فهم و توسعه‌پذیر.", en: "Writing structured, readable, and extensible code." },
      },
      {
        id: "p2",
        title: "Data-Driven Decisions",
        text: {
          fa: "استفاده از داده و تحلیل برای تصمیم‌گیری دقیق‌تر.",
          en: "Using data and analysis to make more precise decisions.",
        },
      },
      {
        id: "p3",
        title: "Scalable Solutions",
        text: {
          fa: "طراحی راهکارهایی با قابلیت توسعه و پاسخ‌گویی به نیازهای آینده.",
          en: "Designing solutions that can grow and adapt to future needs.",
        },
      },
      {
        id: "p4",
        title: "Continuous Learning",
        text: {
          fa: "یادگیری مستمر و استفاده از فناوری‌های متناسب با هر مسئله.",
          en: "Continuous learning, and choosing the technology that fits each problem.",
        },
      },
    ],
  },

  services: [
    {
      id: "sv0",
      slug: "data-science-machine-learning",
      title: { fa: "علم داده و یادگیری ماشین", en: "Data Science & Machine Learning" },
      description: {
        fa: "تحلیل داده‌های پیچیده، آماده‌سازی داده برای مدل‌سازی و استفاده از الگوریتم‌های یادگیری ماشین برای کشف الگوها و توسعه راهکارهای پیش‌بینی‌محور.",
        en: "Analysis of complex datasets, data preparation for modeling, and machine learning algorithms that uncover patterns and power predictive solutions.",
      },
      tags: ["Statistical Analysis", "Data Preprocessing", "Machine Learning"],
    },
    {
      id: "sv1",
      slug: "python-development",
      title: { fa: "توسعه با Python", en: "Python Development" },
      description: {
        fa: "توسعه راهکارهای نرم‌افزاری با Python، از طراحی منطق برنامه تا پیاده‌سازی سیستم‌های کاربردی و خودکارسازی فرایندها.",
        en: "Software solutions built with Python, from designing program logic to implementing practical systems and automating processes.",
      },
      tags: ["Python", "OOP", "Software Development", "Automation"],
    },
    {
      id: "sv2",
      slug: "data-analytics",
      title: { fa: "تحلیل داده", en: "Data Analytics" },
      description: {
        fa: "استخراج، پاک‌سازی و تحلیل داده‌ها برای شناسایی الگوها، بررسی عملکرد و تبدیل داده‌های خام به اطلاعات قابل‌استفاده در تصمیم‌گیری.",
        en: "Extracting, cleaning, and analyzing data to identify patterns, evaluate performance, and turn raw data into decision-ready information.",
      },
      tags: ["Pandas", "NumPy", "SQL", "Matplotlib", "Data Visualization"],
    },
    {
      id: "sv3",
      slug: "database-design-management",
      title: { fa: "طراحی و مدیریت پایگاه داده", en: "Database Design & Management" },
      description: {
        fa: "طراحی ساختارهای مناسب برای ذخیره‌سازی و مدیریت داده‌ها، بهینه‌سازی دسترسی به اطلاعات و ایجاد ساختارهای قابل‌اعتماد برای سیستم‌های نرم‌افزاری.",
        en: "Designing structures for storing and managing data, optimizing access to information, and building reliable foundations for software systems.",
      },
      tags: ["MongoDB", "SQL", "Data Modeling", "Database Management"],
    },
  ],

  skills: [
    { id: "sk0", name: "Python Development", category: { fa: "بک‌اند و ابزار", en: "Backend & Tools" }, level: 95, badge: { fa: "ارشد", en: "Senior" } },
    { id: "sk1", name: "Data Analytics & Visualization", category: { fa: "تحلیل داده", en: "Data Analytics" }, level: 90, badge: { fa: "حرفه‌ای", en: "Professional" } },
    { id: "sk2", name: "Data Science & Machine Learning", category: { fa: "علم داده", en: "Data Science" }, level: 98, badge: { fa: "حرفه‌ای", en: "Professional" } },
    { id: "sk3", name: "Scikit-learn", category: { fa: "علم داده", en: "Data Science" }, level: 92, badge: { fa: "حرفه‌ای", en: "Professional" } },
    { id: "sk4", name: "Database & Infrastructure", category: { fa: "ذخیره داده", en: "Data Storage" }, level: 90, badge: { fa: "پیشرفته", en: "Advanced" } },
    { id: "sk5", name: "Technical Skills", category: { fa: "بینایی ماشین", en: "Computer Vision" }, level: 90, badge: { fa: "پیشرفته", en: "Advanced" } },
    { id: "sk6", name: "Git, Docker & Linux", category: { fa: "بک‌اند و ابزار", en: "Backend & Tools" }, level: 86, badge: { fa: "پیشرفته", en: "Advanced" } },
    { id: "sk7", name: "Software Development", category: { fa: "طراحی نرم‌افزار", en: "Software Design" }, level: 94, badge: { fa: "پیشرفته", en: "Advanced" } },
  ],

  projects: [
    {
      id: "pr0",
      slug: "khrazie-elsa",
      title: { fa: "خرازی السا", en: "Khrazie Elsa" },
      category: { fa: "وب اپلیکیشن · فروشگاه آنلاین", en: "Web Application · E-commerce" },
      description: {
        fa: "سایت فروشگاهی خرازی السا.",
        en: "Online store for Khrazie Elsa, a haberdashery (sewing notions) retailer.",
      },
      tags: ["React", "JavaScript", "Python (FastAPI)", "MongoDB"],
      kinds: ["web"],
      year: "1405",
      image: "/images/projects/khrazie-elsa.webp",
      liveUrl: "https://kharazielsa.ir",
      repoUrl: "https://github.com/sobhan05h/",
    },
    {
      id: "pr1",
      slug: "face-recognition-system",
      title: { fa: "سیستم تشخیص چهره", en: "Face Recognition System" },
      category: { fa: "بینایی ماشین", en: "Computer Vision" },
      description: {
        fa: "سیستم تشخیص چهره برای ثبت حضور و غیاب از طریق بینایی ماشین و محاسبه میزان ساعات کارکرد.",
        en: "A face recognition system for attendance tracking using computer vision, including working-hours calculation.",
      },
      tags: ["Python", "OpenCV", "Streamlit"],
      kinds: ["vision"],
      year: "1405",
      image: "/images/projects/face-recognition-system.webp",
      liveUrl: "https://sobhan05h.github.io/1ud-site/",
      repoUrl: "https://github.com/sobhan05h",
    },
    {
      id: "pr2",
      slug: "class-insight",
      title: { fa: "پلتفرم ClassInsight", en: "ClassInsight Platform" },
      category: { fa: "وب اپلیکیشن · تحلیل آموزشی", en: "Web Application · Educational Analytics" },
      description: {
        fa: "داشبورد مانیتورینگ و تحلیل داده‌های لحظه‌ای با رابط کاربری زیبا، طراحی‌شده برای پردازش سریع داده‌ها و تصمیم‌گیری بهتر در مدیریت یک موسسه آموزشی.",
        en: "A monitoring and real-time analytics dashboard with a refined interface, built for fast data processing and better management decisions in an educational institute.",
      },
      tags: ["Streamlit", "Python", "MongoDB", "Scikit-learn"],
      kinds: ["web", "data"],
      year: "1404",
      image: "/images/projects/class-insight.webp",
      liveUrl: "https://sobhan05h.github.io/1ud-site/",
      repoUrl: "https://sobhan05h.github.io/1ud-site/",
    },
  ],

  experiences: [
    {
      id: "ex0",
      role: { fa: "توسعه‌دهنده ارشد و موسس 1UD", en: "Senior Developer & Founder, 1UD" },
      company: { fa: "1ud.ir (فریلنس و پروژه‌های اختصاصی)", en: "1ud.ir (freelance & independent projects)" },
      description: {
        fa: "طراحی و اجرای چندین پروژه وب‌سایت، پنل‌های مدیریتی (ERP / CRM) و اپلیکیشن‌های تحت وب.",
        en: "Design and delivery of several websites, management panels (ERP / CRM), and web applications.",
      },
      from: "1405",
      to: "present",
    },
    {
      id: "ex1",
      role: { fa: "دستیار کدنویسی علم داده", en: "Data Science Coding Assistance" },
      company: { fa: "موسسه انفورماتیک بین الملل", en: "International Informatics Institute" },
      description: {
        fa: "رفع اشکال و کمک به دانشجویان دوره علم داده.",
        en: "Debugging support and coding assistance for students in the Data Science course.",
      },
      from: "1404",
      to: "present",
    },
    {
      id: "ex2",
      role: { fa: "شروع مسیر برنامه‌نویسی", en: "Beginning of the Programming Journey" },
      company: {
        fa: "پروژه‌های متن‌باز - شخصی - آموزشی - دانشگاهی",
        en: "Open-source, personal, educational & academic projects",
      },
      description: {
        fa: "یادگیری عمیق ساختمان داده‌ها، الگوریتم‌ها، برنامه‌نویسی پایتون و ساخت ابزارهای کاربردی تحت وب.",
        en: "In-depth study of data structures, algorithms, and Python programming, along with building practical web-based tools.",
      },
      from: "1401",
      to: "1404",
    },
  ],

  universe: [
    {
      id: "software",
      label: { fa: "مهندسی نرم‌افزار", en: "Software Engineering" },
      text: {
        fa: "معماری اپلیکیشن‌های قابل نگهداری و مقیاس‌پذیر با کد تمیز، تست و کنترل نسخه.",
        en: "Architecting maintainable, scalable applications with clean code, testing, and version control.",
      },
    },
    {
      id: "ai",
      label: { fa: "هوش مصنوعی", en: "Artificial Intelligence" },
      text: {
        fa: "مدل‌های یادگیری ماشین و قابلیت‌های هوشمند، از نمونه اولیه تا یکپارچه‌سازی در محصول.",
        en: "Machine learning models and intelligent features, from prototype to production integration.",
      },
    },
    {
      id: "data-science",
      label: { fa: "علم داده", en: "Data Science" },
      text: {
        fa: "آماده‌سازی داده، مهندسی ویژگی و مدل‌سازی آماری برای ساخت پیش‌بینی‌های قابل اتکا.",
        en: "Data preparation, feature engineering, and statistical modeling for reliable predictions.",
      },
    },
    {
      id: "analytics",
      label: { fa: "تحلیل داده", en: "Data Analytics" },
      text: {
        fa: "تبدیل داده‌های خام به داشبورد، گزارش و شاخص‌هایی که تصمیم‌گیری را هدایت می‌کنند.",
        en: "Turning raw data into dashboards, reports, and metrics that guide decisions.",
      },
    },
    {
      id: "automation",
      label: { fa: "خودکارسازی", en: "Automation" },
      text: {
        fa: "کاهش کارهای تکراری با اسکریپت‌ها و خط‌لوله‌های پردازشی قابل‌اعتماد.",
        en: "Reducing repetitive work with reliable scripts and processing pipelines.",
      },
    },
    {
      id: "databases",
      label: { fa: "سیستم‌های پایگاه داده", en: "Database Systems" },
      text: {
        fa: "طراحی ساختار داده، بهینه‌سازی کوئری و ذخیره‌سازی قابل‌اعتماد داده‌های اپلیکیشن.",
        en: "Schema design, query optimization, and reliable storage for application data.",
      },
    },
  ],

  contact: {
    email: "sobhan.h.2005@gmail.com",
    phone: "09919666206",
    telegram: "https://t.me/s_1ud",
    github: "https://github.com/sobhan05h",
    linkedin: "https://linkedin.com/sobhan-hoseinzadeh",
    location: { fa: "ایران | همکاری به‌صورت ریموت در سراسر جهان", en: "Iran | Remote collaboration worldwide" },
    footerNote: { fa: "تمامی حقوق برای وب‌سایت 1ud.ir محفوظ است. توسعه شده توسط تیم 1ud.", en: "All rights reserved for 1ud.ir. Developed by the 1ud team." },
  },
};
