(() => {
  "use strict";

  const STORAGE_KEY = "portfolio-language";

  // =====================================
  // TRANSLATIONS
  // =====================================

  const translations = {
    // Navigation
    Home: "الرئيسية",
    About: "من أنا",
    "About Me": "نبذة عني",
    Skills: "المهارات",
    Projects: "المشاريع",
    Contact: "تواصل معي",
    Certificates: "الشهادات",
    "Download CV": "تحميل السيرة الذاتية",

    // Hero
    "PORTFOLIO — 2026": "معرض الأعمال — 2026",
    "CREATIVE DEVELOPER & DESIGNER": "مطورة ومصممة إبداعية",
    "HELLO, I'M": "مرحبًا، أنا",
    "Esraa Hamada": "إسراء حمادة",
    "Junior Full-Stack .NET Developer": "مطورة Full-Stack .NET مبتدئة",
    "I build digital experiences where clean code meets thoughtful design and creativity.":
      "أطور تجارب رقمية تجمع بين الكود النظيف والتصميم المدروس والإبداع.",
    "SCROLL TO EXPLORE ↓": "مرري للأسفل للاستكشاف ↓",

    // About
    "01 / ABOUT ME": "01 / نبذة عني",
    "A LITTLE INTRODUCTION": "تعرفوا عليّ أكثر",
    "BASED IN EGYPT": "مقيمة في مصر",
    "AVAILABLE FOR OPPORTUNITIES ❀": "متاحة لفرص العمل ❀",
    CODE: "برمجة",
    CREATIVITY: "إبداع",
    "GET TO KNOW ME": "تعرفوا عليّ",
    "More than just": "أكثر من مجرد",
    "writing code.": "كتابة الأكواد.",

    "I'm Esraa, a Junior Full-Stack .NET Developer who loves turning ideas into meaningful digital experiences.":
      "أنا إسراء، مطورة Full-Stack .NET مبتدئة، أحب تحويل الأفكار إلى تجارب رقمية مميزة وذات معنى.",

    "I graduated from the Faculty of Computers and Information, Suez Canal University, and completed the Full-Stack .NET with Angular training program at ITI.":
      "تخرجت من كلية الحاسبات والمعلومات بجامعة قناة السويس، وأتممت برنامج التدريب في تطوير Full-Stack باستخدام .NET وAngular في معهد تكنولوجيا المعلومات ITI.",

    "My technical journey focuses on building backend solutions using C#, ASP.NET Core, and SQL Server, while creating responsive and interactive interfaces with Angular and TypeScript.":
      "تركز رحلتي التقنية على بناء حلول Backend باستخدام C# وASP.NET Core وSQL Server، إلى جانب إنشاء واجهات تفاعلية ومتجاوبة باستخدام Angular وTypeScript.",

    "Beyond development, I enjoy visual design and exploring how colors, layouts, and small details can make digital products more engaging and enjoyable to use.":
      "وبعيدًا عن البرمجة، أستمتع بالتصميم البصري واستكشاف كيف يمكن للألوان وتنسيق العناصر والتفاصيل الصغيرة أن تجعل المنتجات الرقمية أكثر جاذبية ومتعة في الاستخدام.",

    "Backend Development": "تطوير الواجهات الخلفية",
    "ASP.NET Core & API Development": "تطوير ASP.NET Core وواجهات API",
    "Frontend Development": "تطوير الواجهات الأمامية",
    "Angular & Interactive Interfaces": "Angular والواجهات التفاعلية",
    "Creative Design": "التصميم الإبداعي",
    "Visual Thinking & User Experience": "التفكير البصري وتجربة المستخدم",
    "DISCOVER MY PROJECTS": "اكتشفي مشاريعي",

    // Skills
    "02 / MY EXPERTISE": "02 / خبراتي",
    "TOOLS I WORK WITH": "التقنيات والأدوات التي أستخدمها",
    "WHAT I BRING TO THE TABLE": "مهاراتي وما أقدمه",
    "My technical": "مهاراتي",
    "toolbox.": "التقنية.",

    "A combination of development skills, architectural knowledge, and creative thinking to build complete digital experiences.":
      "مزيج من مهارات البرمجة والمعرفة بهندسة البرمجيات والتفكير الإبداعي لبناء تجارب رقمية متكاملة.",

    "BACKEND DEVELOPMENT": "تطوير الواجهات الخلفية",
    "Building the": "بناء",
    "logic behind it.": "المنطق البرمجي.",
    "Developing secure and scalable backend solutions and RESTful APIs.":
      "تطوير حلول Backend آمنة وقابلة للتوسع، وإنشاء RESTful APIs بكفاءة.",

    "FRONTEND DEVELOPMENT": "تطوير الواجهات الأمامية",
    "Crafting the": "تصميم",
    "experience.": "التجربة.",
    "Creating responsive, interactive, and user-friendly interfaces.":
      "إنشاء واجهات متجاوبة وتفاعلية وسهلة الاستخدام.",

    "ARCHITECTURE & PRACTICES": "هندسة البرمجيات وأفضل الممارسات",
    "Writing clean": "كتابة أكواد",
    "and maintainable code.": "منظمة وسهلة الصيانة.",
    "Structuring applications with reusable components and maintainable architecture.":
      "تنظيم التطبيقات باستخدام مكونات قابلة لإعادة الاستخدام وهندسة برمجية تسهّل التطوير والصيانة.",

    "DATABASES & SERVICES": "قواعد البيانات والخدمات",
    "Managing data": "إدارة البيانات",
    "with purpose.": "بكفاءة.",
    "Working with relational and NoSQL databases and cloud-based services.":
      "التعامل مع قواعد البيانات العلائقية وقواعد بيانات NoSQL والخدمات السحابية.",

    "TOOLS & OTHER SKILLS": "الأدوات ومهارات إضافية",
    "Beyond the": "ما وراء",
    "code.": "الكود.",
    "Tools and additional technologies that support my development workflow.":
      "مجموعة من الأدوات والتقنيات الإضافية التي تدعم عملي في تطوير البرمجيات.",

    // Projects
    "04 / SELECTED WORK": "04 / أعمال مختارة",
    "A COLLECTION OF MY PROJECTS": "مجموعة من مشاريعي",
    "THINGS I'VE BUILT": "أعمال قمت بتطويرها",
    Selected: "مشاريع",
    "projects.": "مختارة.",

    "A collection of applications and digital experiences built with curiosity, creativity, and a passion for solving problems.":
      "مجموعة من التطبيقات والتجارب الرقمية التي طورتها بدافع الفضول والإبداع والشغف بإيجاد حلول للمشكلات.",

    "All Projects": "كل المشاريع",
    Frontend: "الواجهات الأمامية",
    Backend: "الواجهات الخلفية",
    "Full Stack": "تطوير متكامل",
    FRONTEND: "واجهة أمامية",
    BACKEND: "واجهة خلفية",
    "FULL STACK": "تطوير متكامل",
    "Live Demo": "معاينة المشروع",
    GitHub: "GitHub",

    "An elegant skincare brand experience featuring interactive sections, creative visual storytelling, and a carefully crafted product presentation.":
      "تجربة رقمية أنيقة لعلامة تجارية متخصصة في العناية بالبشرة، تضم أقسامًا تفاعلية وسردًا بصريًا إبداعيًا وعرضًا مميزًا للمنتجات.",

    "A responsive restaurant website with dynamic menus, product categories, offers, reviews, and an admin dashboard for content management.":
      "موقع مطعم متجاوب يضم قوائم طعام ديناميكية وتصنيفات للمنتجات وعروضًا وتقييمات، بالإضافة إلى لوحة تحكم لإدارة المحتوى.",

    "A modern landing page project focused on responsive layouts, visual presentation, and interactive frontend elements.":
      "مشروع Landing Page عصري يركز على التصميم المتجاوب والعرض البصري الجذاب وعناصر الواجهة الأمامية التفاعلية.",

    "A web-based examination interface designed to organize exam-related pages and provide a clear user experience.":
      "واجهة ويب لنظام امتحانات تهدف إلى تنظيم صفحات الاختبارات وتقديم تجربة استخدام واضحة وسهلة.",

    "A backend project exploring advanced Entity Framework Core concepts and database operations using ASP.NET Core.":
      "مشروع Backend يستعرض مفاهيم متقدمة في Entity Framework Core وعمليات التعامل مع قواعد البيانات باستخدام ASP.NET Core.",

    "An e-commerce backend built with N-Tier Architecture, Repository Pattern, Unit of Work, JWT authentication, cart management, and order processing.":
      "نظام Backend لمتجر إلكتروني يعتمد على N-Tier Architecture وRepository Pattern وUnit of Work، ويشمل المصادقة باستخدام JWT وإدارة سلة التسوق ومعالجة الطلبات.",

    "A RESTful API built with Clean Architecture and CQRS, featuring CRUD operations, JWT authentication, searching, and filtering.":
      "RESTful API تم تطويره باستخدام Clean Architecture وCQRS، ويتضمن عمليات CRUD والمصادقة باستخدام JWT بالإضافة إلى البحث والتصفية.",

    "A RESTful employee management API built with ASP.NET Core, Entity Framework Core, and SQL Server.":
      "RESTful API لإدارة الموظفين تم تطويره باستخدام ASP.NET Core وEntity Framework Core وSQL Server.",

    "An AI-powered fashion discovery platform for local brands, featuring text, image, and voice search. Contributed to the Angular frontend as part of the development team.":
      "منصة لاكتشاف الأزياء باستخدام الذكاء الاصطناعي، مخصصة للعلامات التجارية المحلية، وتوفر البحث باستخدام النصوص والصور والصوت. ساهمت في تطوير الواجهة الأمامية باستخدام Angular ضمن فريق العمل.",

    // Certificates
    "05 / CERTIFICATIONS": "05 / الشهادات",
    "LEARNING NEVER STOPS": "التعلم لا يتوقف أبدًا",
    "MILESTONES OF GROWTH": "محطات في رحلة التطور",
    Knowledge: "المعرفة",
    worth: "تستحق",
    "celebrating.": "الاحتفاء.",

    "Every certificate represents a new skill, a challenge overcome, and another step forward in my journey as a developer and creative thinker.":
      "تمثل كل شهادة مهارة جديدة اكتسبتها، وتحديًا تمكنت من تجاوزه، وخطوة إضافية في رحلتي كمطورة وصاحبة تفكير إبداعي.",

    "01 / DEVELOPMENT": "01 / تطوير البرمجيات",
    "02 / FRONTEND": "02 / الواجهات الأمامية",
    "03 / BACKEND": "03 / الواجهات الخلفية",
    "04 / DESIGN": "04 / التصميم",
    "INTENSIVE TRAINING": "تدريب مكثف",
    "Full-Stack .NET Development": "تطوير Full-Stack باستخدام .NET",
    "Information Technology Institute (ITI)": "معهد تكنولوجيا المعلومات (ITI)",
    "WEB DEVELOPMENT": "تطوير الويب",
    "HTML & CSS": "HTML وCSS",
    "ASP.NET Core": "ASP.NET Core",
    "CREATIVE DESIGN": "التصميم الإبداعي",
    "UI / UX Design": "تصميم واجهات وتجربة المستخدم",
    "Design & User Experience": "التصميم وتجربة المستخدم",
    "View Certificate": "عرض الشهادة",
    "View Full-Stack .NET Certificate": "عرض شهادة Full-Stack .NET",
    "View HTML and CSS Certificate": "عرض شهادة HTML وCSS",
    "View ASP.NET Core Certificate": "عرض شهادة ASP.NET Core",
    "View UI UX Design Certificate": "عرض شهادة تصميم UI/UX",

    // Contact
    "06 / LET'S CONNECT": "06 / لنتواصل معًا",
    "HAVE A PROJECT IN MIND?": "هل لديك مشروع في ذهنك؟",
    "GET IN TOUCH": "تواصل معي",
    "Let's create something": "لنصنع شيئًا",
    "meaningful.": "مميزًا وله معنى.",

    "Have an idea, a project, or just want to say hello? I'd love to hear from you.":
      "هل لديك فكرة أو مشروع، أو ترغب فقط في إلقاء التحية؟ يسعدني التواصل معك والاستماع إليك.",

    "01 — EMAIL ME": "01 — راسلني عبر البريد",
    "Send me a message.": "أرسل لي رسالة.",
    "I'll get back to you as soon as possible.": "سأرد عليك في أقرب وقت ممكن.",
    "YOUR NAME": "الاسم",
    "Your name": "اكتب اسمك",
    "YOUR EMAIL": "البريد الإلكتروني",
    SUBJECT: "الموضوع",
    "What's this about?": "ما موضوع رسالتك؟",
    "YOUR MESSAGE": "رسالتك",
    "Tell me about your idea...": "أخبرني عن فكرتك...",
    "Send Message": "إرسال الرسالة",

    "02 — WHATSAPP": "02 — واتساب",
    "Prefer a quick chat?": "تفضل محادثة سريعة؟",
    "Let's skip the formalities. Write your message and reach me directly on WhatsApp.":
      "دعنا نتجاوز الرسميات! اكتب رسالتك وتواصل معي مباشرة عبر WhatsApp.",
    "Hi Esraa! I'd love to discuss...": "مرحبًا إسراء! أود مناقشة...",
    "Send via WhatsApp": "إرسال عبر واتساب",
    "OR REACH ME DIRECTLY": "أو تواصل معي مباشرة",

    // Footer
    "Building digital experiences where technology meets creativity.":
      "أبني تجارب رقمية تلتقي فيها التكنولوجيا بالإبداع.",
    "BASED IN EGYPT — AVAILABLE WORLDWIDE":
      "مقيمة في مصر — متاحة للعمل من أي مكان",
    EXPLORE: "استكشف",
    "LET'S CONNECT": "لنتواصل",
    Email: "البريد الإلكتروني",
    "ALL RIGHTS RESERVED.": "جميع الحقوق محفوظة.",
    "DESIGNED & DEVELOPED WITH": "تم التصميم والتطوير بكل",
    "BACK TO TOP ↑": "العودة للأعلى ↑",

    // Certificate Modal
    "Certificate Preview": "معاينة الشهادة",
    "CERTIFICATE PREVIEW": "معاينة الشهادة",
    "CLICK OUTSIDE TO CLOSE": "اضغطي خارج النافذة للإغلاق",
    "Close certificate": "إغلاق الشهادة",

    // Theme and Language
    "Switch to dark mode": "التبديل إلى الوضع الداكن",
    "Switch to light mode": "التبديل إلى الوضع الفاتح",
    "Switch language": "تغيير اللغة",
    PORTFOLIO: "معرض الأعمال",
    "LET'S TALK": "لنتحدث",

    "AVAILABLE FOR CREATIVE OPPORTUNITIES": "متاحة للفرص الإبداعية",
    "WELCOME TO MY CREATIVE SPACE": "أهلًا بكِ في مساحتي الإبداعية",

    "Two sides.": "جانبان.",
    "One creative mind.": "عقل إبداعي واحد.",

    "THE LOGICAL SIDE": "الجانب المنطقي",
    "THE CREATIVE SIDE": "الجانب الإبداعي",

    "EXPLORE MY CODE": "اكتشفي أعمالي البرمجية",
    "EXPLORE MY DESIGNS": "اكتشفي تصميماتي",

    "DEVELOPED WITH LOGIC": "طُوّر بالمنطق",
    "DESIGNED WITH LOVE": "صُمّم بحب",

    "Where logic meets imagination, and technology meets creativity.":
      "حيث يلتقي المنطق بالخيال، والتكنولوجيا بالإبداع.",

    "MADE OF CODE & CREATIVITY.": "صُنع من البرمجة والإبداع.",
    "Bringing ideas to life through visual storytelling and creative design.":
      "تحويل الأفكار إلى واقع من خلال السرد البصري والتصميم الإبداعي.",

    "Turning ideas into functional digital experiences through code.":
      "تحويل الأفكار إلى تجارب رقمية عملية وتفاعلية من خلال البرمجة.",

    CODING: "البرمجة",
    DESIGN: "التصميم",

    "CODING.": "البرمجة.",
    "DESIGN.": "التصميم.",

    CODING: "البرمجة",
    DESIGN: "التصميم",
    Home: "الرئيسية",
    About: "من أنا",
    "My Works": "أعمالي",
    Contact: "تواصل معي",

    "Let's Talk": "لنتحدث",

    "CREATIVE PORTFOLIO — 2026": "معرض الأعمال الإبداعية — 2026",
    "AVAILABLE FOR CREATIVE PROJECTS": "متاحة للمشاريع الإبداعية",

    "WELCOME TO MY CREATIVE WORLD": "أهلًا بكِ في عالمي الإبداعي",

    "I DON'T JUST": "أنا لا أكتفي بـ",
    "DESIGN.": "التصميم.",
    "I CREATE": "أنا أصنع",
    "FEELINGS.": "المشاعر.",

    "Turning little ideas into meaningful visual experiences.":
      "أحوّل الأفكار الصغيرة إلى تجارب بصرية مليئة بالمعنى.",
    "A creative mind with a love for colors, details and beautiful things.":
      "عقل مبدع يحب الألوان والتفاصيل وكل الأشياء الجميلة.",

    "Explore My Work": "استكشفي أعمالي",
    "Get To Know Me": "تعرّفي عليّ",

    "DESIGNING WITH": "أصمم بـ",
    "LOVE & PURPOSE": "الحب والهدف",

    "CREATIVE MIND • DESIGN LOVER • CREATIVE MIND •":
      "عقل مبدع • عاشقة للتصميم • عقل مبدع •",

    "GRAPHIC DESIGNER & VISUAL STORYTELLER": "مصممة جرافيك وصانعة قصص بصرية",
    "SCROLL TO EXPLORE": "مرري لاكتشاف المزيد",
    "MADE BY ESRAA HAMADA © 2026": "تصميم إسراء حمادة © 2026",
    "Featured Project": "المشروع المميز",
    "Creative Skills": "المهارات الإبداعية",
    "01 / GET TO KNOW ME": "01 / تعرفي عليّ",
    "A LITTLE ABOUT THE CREATIVE MIND": "نبذة عن العقل المبدع",

    THINK: "فكّري",
    CREATE: "ابتكري",
    "REPEAT.": "وكرري.",

    "MADE OF": "مصنوعة من",
    IDEAS: "الأفكار",
    "AND A LITTLE MAGIC ❀": "وقليل من السحر ❀",

    CREATIVITY: "الإبداع",
    "HAS NO LIMITS ⬈": "بلا حدود ⬈",

    "HELLO, I'M ESRAA!": "مرحبًا، أنا إسراء!",

    "A MIND FULL OF": "عقل مليء بـ",
    COLORS: "الألوان",
    "& ENDLESS": "و",
    "IDEAS.": "الأفكار التي لا تنتهي.",

    "I'm Esraa, a creative designer who loves turning ideas into visual stories. I enjoy exploring colors, playing with typography, and bringing little details together to create something meaningful and memorable.":
      "أنا إسراء، مصممة إبداعية أحب تحويل الأفكار إلى حكايات بصرية. أستمتع باستكشاف الألوان واللعب بالخطوط وجمع التفاصيل الصغيرة لصناعة شيء مميز لا يُنسى.",

    "For me, design is more than making things look beautiful. It's about expressing a feeling, telling a story, and creating an experience that people can connect with.":
      "بالنسبة لي، التصميم أكثر من مجرد جعل الأشياء جميلة؛ إنه وسيلة للتعبير عن إحساس، وحكاية قصة، وصناعة تجربة يستطيع الناس التواصل معها.",

    "Visual Storytelling": "السرد البصري",
    "Brand Identity": "الهوية البصرية",
    "Graphic Design": "التصميم الجرافيكي",
    "Creative Thinking": "التفكير الإبداعي",

    "Creating with curiosity & passion": "أبتكر بشغف وفضول",

    Curiosity: "الفضول",
    "Always exploring new ideas.": "أستكشف الأفكار الجديدة دائمًا.",

    Creativity: "الإبداع",
    "Finding beauty in the details.": "أجد الجمال في التفاصيل.",

    Purpose: "الهدف",
    "Designing with meaning.": "أصمم بهدف ومعنى.",

    // =====================================
    // VELORA — FEATURED PROJECT
    // =====================================

    // Section Intro
    "02 / FEATURED PROJECT": "02 / المشروع المميز",
    "A BRAND IDENTITY STORY": "قصة هوية بصرية متكاملة",
    "PRESENTING MY CREATIVE WORLD": "أقدم لكم عالمي الإبداعي",

    "A LITTLE": "عالم من",
    MORE: "الجمال",

    "A colorful identity created to bring beauty, warmth and personality into everyday rituals.":
      "هوية مليئة بالألوان، صُممت لتضيف الجمال والدفء والشخصية إلى تفاصيل يومنا.",

    "BRAND IDENTITY — 2026": "تصميم هوية بصرية — 2026",

    // Main Visual
    "THE WORLD OF VELORA": "عالم VELORA",
    "THE BRAND MARK ❀": "الشعار الرئيسي ❀",
    "BEAUTY IN EVERY DETAIL": "الجمال في كل تفصيلة",

    // Brand Story
    "01 / THE CONCEPT": "01 / فكرة البراند",
    "Not just skincare.": "مش مجرد منتجات عناية.",
    "A whole mood.": "دي حالة ومود كامل.",

    "VELORA is a skincare and candle brand built around a playful, colorful and warm visual identity. From product labels to packaging and stationery, every detail was designed to create a memorable brand experience.":
      "VELORA هو براند للعناية بالبشرة والشموع، صُممت هويته البصرية بروح مرحة وألوان مبهجة ولمسات دافئة. من ليبلز المنتجات إلى التغليف والمطبوعات، كل تفصيلة اتصممت علشان تقدم تجربة متكاملة ومميزة.",

    "MADE WITH": "اتصمم بكل",
    "& CREATIVITY ❀": "حب وإبداع ❀",

    // Products
    "02 / THE PRODUCTS": "02 / المنتجات",
    "Little details.": "تفاصيل صغيرة.",
    "Big personality.": "وشخصية كبيرة.",

    Cleanser: "غسول البشرة",
    Moisturizer: "مرطب البشرة",
    Candle: "الشمعة",
    "Serum & Packaging": "السيرم والتغليف",

    "PRODUCT LABEL DESIGN": "تصميم ليبل المنتج",
    "CANDLE LABEL DESIGN": "تصميم ليبل الشمعة",
    "PRODUCT & PACKAGING DESIGN": "تصميم المنتج والتغليف",

    // Packaging
    "03 / PACKAGING EXPERIENCE": "03 / تجربة التغليف",
    "Unwrap the": "افتحي",
    "magic.": "عالم من السحر.",

    "Packaging that makes every little moment feel like a gift.":
      "تغليف يحوّل كل تفصيلة صغيرة إلى هدية مميزة.",

    "GIFT BOX": "بوكس الهدايا",
    "GIFT BAG": "شنطة الهدايا",
    "WRAPPING PAPER": "ورق التغليف",
    "BRAND STICKERS": "استيكرات البراند",

    // Stationery
    "04 / BRAND STATIONERY": "04 / مطبوعات الهوية",
    "Made to be": "تفاصيل تفضل",
    "remembered.": "في الذاكرة.",

    "Business Card": "كارت البيزنس",
    "Thank You Card": "كارت الشكر",

    // Social Media
    "05 / DIGITAL PRESENCE": "05 / الحضور الرقمي",
    "A brand that": "براند له",
    "speaks visually.": "شخصية بصرية.",

    "Bringing the VELORA personality to life through social media.":
      "نقل شخصية VELORA إلى عالم السوشيال ميديا من خلال تصميمات مميزة.",

    "THE VELORA SOCIAL WORLD ❀": "عالم VELORA على السوشيال ميديا ❀",

    // Decorative Words
    SCROLL: "تصفحي",
    CREATE: "ابتكري",
    INSPIRE: "ألهمي",

    // Finale
    "THAT'S THE VELORA WORLD.": "وده كان عالم VELORA.",
    "Designed with": "تصميم مليان",
    "feeling.": "إحساس.",

    "A COMPLETE BRAND IDENTITY BY ESRAA.": "هوية بصرية متكاملة بتصميم إسراء.",
    // =====================================
    // MY WORKS SECTION
    // =====================================

    // Section Intro
    "03 / MY CREATIVE WORKS": "03 / أعمالي الإبداعية",
    "A COLLECTION OF CREATIVE IDEAS": "مجموعة من الأفكار الإبداعية",
    "A LITTLE BIT OF": "لمحة من",
    MY: "من",
    "WORKS.": "أعمالي.",
    "A visual journey through ideas, details and creative experiments.":
      "رحلة بصرية بين الأفكار والتفاصيل والتجارب الإبداعية.",
    "SCROLL TO EXPLORE": "مرري لاكتشاف المزيد",

    // =====================================
    // 01 — SOCIAL MEDIA CAMPAIGN
    // =====================================

    "SOCIAL MEDIA CAMPAIGN": "حملة سوشيال ميديا",
    "ONE PRODUCT. SIX STORIES.": "منتج واحد، وست حكايات.",
    SOCIAL: "حكايات",
    "STORIES.": "بصرية.",
    "A six-post visual campaign designed around one product and one creative direction.":
      "حملة بصرية مكوّنة من ستة تصاميم، تدور حول منتج واحد وتوجّه إبداعي متكامل.",
    "06 CREATIVE POSTS": "06 تصاميم إبداعية",
    "THE CAMPAIGN ❀": "الحملة الإبداعية ❀",
    "THE FULL CAMPAIGN": "الحملة كاملة",
    "CREATIVE DIRECTION": "التوجّه الإبداعي",
    "SCROLL TO DISCOVER MORE →": "مرري لاكتشاف المزيد ←",

    // =====================================
    // 02 — FLYER
    // =====================================

    "PRINT & PROMOTION": "المطبوعات والدعاية",
    FLYER: "فلاير",
    "A SINGLE PAGE. A BIG IMPACT.": "صفحة واحدة، وتأثير كبير.",
    "MAKE IT": "اجعليه",
    "STAND OUT.": "لافتًا للانتباه.",
    "A creative flyer design where visual hierarchy meets bold communication.":
      "تصميم فلاير إبداعي يجمع بين التناسق البصري والرسالة الجريئة.",
    "01 / FLYER DESIGN": "01 / تصميم فلاير",
    "Flyer mockup": "موك أب الفلاير",
    "Original flyer design": "التصميم الأصلي للفلاير",
    DESIGNED: "صُمم",
    "TO INSPIRE ❀": "ليُلهم ❀",
    "GRAPHIC DESIGN": "التصميم الجرافيكي",

    // =====================================
    // 03 — BROCHURE
    // =====================================

    "EDITORIAL DESIGN": "التصميم التحريري",
    "DESIGNED TO UNFOLD": "تصميم يكشف عن تفاصيله",
    "EVERY FOLD": "كل طيّة",
    "TELLS A": "تحكي",
    "STORY.": "قصة.",
    "TRI-FOLD BROCHURE": "بروشور ثلاثي الطيات",
    "FRONT & BACK": "الوجه الأمامي والخلفي",
    "Tri-fold brochure mockup": "موك أب البروشور ثلاثي الطيات",
    "01 / FRONT": "01 / الوجه الأمامي",
    "Brochure front design": "تصميم الوجه الأمامي للبروشور",
    "02 / BACK": "02 / الوجه الخلفي",
    "Brochure back design": "تصميم الوجه الخلفي للبروشور",
    "THREE FOLDS. ONE VISUAL EXPERIENCE.": "ثلاث طيّات، وتجربة بصرية واحدة.",

    // =====================================
    // 04 — MENU
    // =====================================

    "MENU DESIGN": "تصميم قائمة طعام",
    "A TASTE OF DESIGN": "نكهة من التصميم",
    "MORE THAN": "أكثر من",
    "JUST A": "مجرد",
    "MENU.": "قائمة طعام.",
    "A visual presentation designed to make every detail feel inviting.":
      "تصميم بصري يجعل كل تفصيلة أكثر جاذبية ويمنح القائمة طابعًا مميزًا.",
    "01 / MENU DESIGN": "01 / تصميم قائمة الطعام",
    "THE COVER": "الغلاف",
    "Menu cover design": "تصميم غلاف القائمة",
    "INSIDE PAGE": "الصفحة الداخلية",
    "Menu inside page": "تصميم الصفحة الداخلية للقائمة",
    BON: "شهية",
    "APPÉTIT ❀": "طيبة ❀",
    "DESIGN THAT MAKES YOU LOOK TWICE.": "تصميم يجذب انتباهك من النظرة الأولى.",

    // =====================================
    // 05 — BUSINESS CARD
    // =====================================

    "BRAND STATIONERY": "المطبوعات والمواد التعريفية للعلامة التجارية",
    "SMALL DETAILS. LASTING IMPRESSIONS.": "تفاصيل صغيرة، وانطباعات تدوم.",
    "THE ART OF": "فن",
    "FIRST IMPRESSIONS.": "الانطباع الأول.",
    "Business card mockup": "موك أب كارت البيزنس",
    "01 / FRONT": "01 / الوجه الأمامي",
    "Business card front": "الوجه الأمامي لكارت البيزنس",
    "02 / BACK": "02 / الوجه الخلفي",
    "Business card back": "الوجه الخلفي لكارت البيزنس",
    "FRONT & BACK DESIGN": "تصميم الوجهين الأمامي والخلفي",

    // =====================================
    // 06 — WEDDING INVITATION
    // =====================================

    "SPECIAL OCCASIONS": "المناسبات الخاصة",
    "A MOMENT TO REMEMBER": "لحظة لا تُنسى",
    LOVE: "الحب",
    "IN EVERY": "في كل",
    "DETAIL.": "تفصيلة.",
    "An elegant invitation design created to celebrate a beautiful beginning.":
      "تصميم دعوة أنيق للاحتفال ببداية حكاية جميلة.",
    "01 / WEDDING INVITATION": "01 / دعوة زفاف",
    "Wedding invitation mockup": "موك أب دعوة الزفاف",
    "Wedding invitation original design": "التصميم الأصلي لدعوة الزفاف",
    WITH: "بكل",
    "LOVE ♡": "حب ♡",
    "MADE FOR A SPECIAL DAY": "صُممت ليوم استثنائي",

    // =====================================
    // 07 — PORTFOLIO PRESENTATION
    // =====================================

    "PORTFOLIO PRESENTATION": "عرض تقديمي للأعمال",
    "SIX PAGES. ONE CREATIVE JOURNEY.": "ست صفحات، ورحلة إبداعية واحدة.",
    "MY CREATIVE": "عالمي",
    "WORLD.": "الإبداعي.",
    "A curated presentation bringing ideas, visuals and stories together.":
      "عرض تقديمي مختار بعناية يجمع الأفكار والعناصر البصرية والحكايات في تجربة واحدة.",
    "06 PRESENTATION PAGES": "06 صفحات للعرض التقديمي",
    "THE CREATIVE COLLECTION ❀": "المجموعة الإبداعية ❀",
    "THE COMPLETE PRESENTATION": "العرض التقديمي كاملًا",
    "Presentation page 1": "صفحة العرض التقديمي 1",
    "Presentation page 2": "صفحة العرض التقديمي 2",
    "Presentation page 3": "صفحة العرض التقديمي 3",
    "Presentation page 4": "صفحة العرض التقديمي 4",
    "Presentation page 5": "صفحة العرض التقديمي 5",
    "Presentation page 6": "صفحة العرض التقديمي 6",
    "DESIGNED WITH LOVE & PURPOSE": "صُمم بكل حب وهدف",
    "THE END OF THE COLLECTION →": "نهاية المجموعة ←",

    // =====================================
    // MY WORKS FINALE
    // =====================================

    "A LITTLE CREATIVITY GOES A LONG WAY.":
      "القليل من الإبداع يصنع فرقًا كبيرًا.",
    "IDEAS INTO": "نحوّل الأفكار إلى",
    "EXPERIENCES.": "تجارب.",
    "Every detail has a story. Every design has a feeling.":
      "كل تفصيلة وراءها حكاية، وكل تصميم يحمل إحساسًا.",

    // CREATIVE SKILLS
    "04 / WHAT I DO": "04 / ماذا أقدم",
    "MY CREATIVE TOOLKIT": "أدواتي الإبداعية",
    "A WORLD OF": "عالم من",
    CREATIVE: "الإبداع",
    "SKILLS.": "المهارات.",
    "I turn ideas into meaningful visuals through creativity, curiosity and attention to detail.":
      "أحوّل الأفكار إلى تصاميم بصرية مميزة من خلال الإبداع والفضول والاهتمام بأدق التفاصيل.",

    "WHAT I BRING TO THE TABLE": "ما يمكنني تقديمه",

    // BRAND IDENTITY
    "BUILDING IDENTITIES": "بناء الهويات",
    "Brand Identity": "الهوية البصرية",
    "Creating memorable visual identities that give every brand its own personality.":
      "تصميم هويات بصرية مميزة تمنح كل علامة تجارية شخصيتها الخاصة.",
    "Logo Design": "تصميم الشعارات",
    "Visual Identity": "الهوية البصرية",
    "Brand Guidelines": "دليل الهوية البصرية",

    // SOCIAL MEDIA
    "MAKING CONNECTIONS": "صناعة التواصل",
    "Social Media Design": "تصميم السوشيال ميديا",
    "Designing eye-catching content that communicates ideas and connects with audiences.":
      "تصميم محتوى جذاب يوصل الأفكار ويخلق تواصلًا فعالًا مع الجمهور.",
    "Social Posts": "منشورات السوشيال ميديا",
    Stories: "القصص",
    Campaigns: "الحملات الإعلانية",

    // PRINT DESIGN
    "FROM SCREEN TO PAPER": "من الشاشة إلى الورق",
    "Print Design": "تصميم المطبوعات",
    "Bringing creative concepts to life through beautiful and thoughtfully designed print materials.":
      "تحويل الأفكار الإبداعية إلى مطبوعات مميزة بتصميمات مدروسة وجذابة.",
    Flyers: "الفلايرز",
    Brochures: "البروشورات",
    "Business Cards": "كروت الأعمال",

    // EDITORIAL DESIGN
    "THE BEAUTY OF DETAILS": "جمال التفاصيل",
    "Editorial Design": "التصميم التحريري",
    "Combining typography, composition and visual rhythm to create engaging layouts.":
      "دمج فن الخطوط والتنسيق والتكوين البصري لإنشاء تصميمات جذابة ومتناسقة.",
    Typography: "فن الخطوط",
    Layout: "تنسيق العناصر",
    Composition: "التكوين البصري",

    // PRESENTATION DESIGN
    "STORIES THROUGH SLIDES": "حكايات من خلال الشرائح",
    "Presentation Design": "تصميم العروض التقديمية",
    "Turning information into clear, engaging and visually compelling presentations.":
      "تحويل المعلومات إلى عروض تقديمية واضحة وجذابة بصريًا.",
    "Slide Design": "تصميم الشرائح",
    "Visual Storytelling": "السرد القصصي البصري",

    // UI UX
    "DESIGNING EXPERIENCES": "تصميم التجارب",
    "UI / UX Design": "تصميم واجهات وتجربة المستخدم",
    "Exploring user-friendly interfaces through thoughtful layouts and intuitive experiences.":
      "تصميم واجهات سهلة الاستخدام من خلال تخطيطات مدروسة وتجارب سلسة.",
    Wireframes: "الهياكل التخطيطية",
    "User Interface": "واجهة المستخدم",
    Prototyping: "النماذج التفاعلية",

    // DESIGN TOOLS
    "THE TOOLS": "الأدوات",
    "BEHIND THE": "وراء",
    "MAGIC.": "الإبداع.",
    "A few of my favorite tools for turning imagination into reality.":
      "بعض أدواتي المفضلة لتحويل الخيال إلى واقع.",

    // CREATIVE APPROACH
    "MY CREATIVE APPROACH": "أسلوبي الإبداعي",
    "THINK.": "فكّر.",
    "EVERY IDEA STARTS SOMEWHERE": "كل فكرة لها بداية",
    "CREATE.": "ابتكر.",
    "TURNING THOUGHTS INTO VISUALS": "نحوّل الأفكار إلى تصاميم",
    "INSPIRE.": "أَلهم.",
    "MAKING EVERY DETAIL MATTER": "كل تفصيلة لها قيمة",
    "THOUGHTFULLY MADE. BEAUTIFULLY DESIGNED.": "أفكار مدروسة. تصميمات بإبداع.",

    // DECORATIVE ART TEXTS
    BRAND: "علامة تجارية",
    CREATE: "ابتكر",
    PRINT: "طباعة",
    DESIGN: "تصميم",
    "TYPE & LAYOUT": "الخطوط والتنسيق",
    IDEAS: "أفكار",
    INTO: "تتحول إلى",
    "VISUALS.": "تصميمات.",
    // CONTACT SECTION

    "05 / LET'S CONNECT": "05 / لنتواصل",
    "HAVE A PROJECT IN MIND?": "هل لديك مشروع في ذهنك؟",

    "LET'S MAKE": "لنصنع شيئًا",
    "BEAUTIFUL.": "جميلًا.",

    "Have an idea, a project, or just want to say hello? I'd love to hear from you!":
      "هل لديك فكرة أو مشروع أو حتى ترغب في إلقاء التحية؟ يسعدني أن أسمع منك!",

    // EMAIL CARD

    "LET'S TALK": "لنتحدث",
    "Send an Email": "أرسل بريدًا إلكترونيًا",

    "Tell me a little about your project and I'll get back to you.":
      "أخبرني قليلًا عن مشروعك وسأعود إليك في أقرب وقت.",

    "YOUR NAME": "اسمك",
    "YOUR EMAIL": "بريدك الإلكتروني",
    "YOUR MESSAGE": "رسالتك",

    "Your name": "اكتب اسمك",
    "your@email.com": "بريدك الإلكتروني",
    "Tell me about your project...": "أخبرني عن مشروعك...",

    "SEND EMAIL": "إرسال البريد الإلكتروني",
    "OR EMAIL ME DIRECTLY": "أو راسلني مباشرة",

    // WHATSAPP CARD

    "LET'S CHAT": "لنتحدث",
    "Message Me": "راسلني",

    "Prefer a quick chat? Send me a message directly on WhatsApp.":
      "تفضل محادثة سريعة؟ يمكنك مراسلتي مباشرة عبر واتساب.",

    "WHAT'S IT ABOUT?": "ما موضوع رسالتك؟",
    "Choose a topic": "اختر موضوعًا",

    "Brand Identity": "الهوية البصرية",
    "Social Media Design": "تصميم السوشيال ميديا",
    "Print Design": "تصميم المطبوعات",
    "UI / UX Design": "تصميم واجهات وتجربة المستخدم",
    Other: "موضوع آخر",

    "Write your message...": "اكتب رسالتك هنا...",

    "SEND VIA WHATSAPP": "إرسال عبر واتساب",
    "LET'S CONNECT ON": "تواصل معي عبر",

    // CONTACT FOOTER

    "GOOD THINGS START WITH A HELLO.": "الأشياء الجميلة تبدأ بتحية.",
    // DESIGN FOOTER

    "A CREATIVE MIND WITH AN EYE FOR DETAILS.":
      "عقل مبدع وعين تهتم بأدق التفاصيل.",

    EXPLORE: "اكتشفي",
    "Creative Skills": "مهاراتي الإبداعية",
    "My Works": "أعمالي",
    Contact: "تواصل معي",

    "LET'S CONNECT": "لنتواصل",

    "BACK TO TOP": "العودة للأعلى",

    "ESRAA HAMADA. ALL RIGHTS RESERVED.": "إسراء حمادة. جميع الحقوق محفوظة.",

    "MADE WITH CREATIVITY": "صُنع بكل إبداع",

    "MAIN PORTFOLIO": "الصفحة الرئيسية للبورتفوليو",
  };

  // =====================================
  // ATTRIBUTE TRANSLATIONS
  // =====================================

  const attributeTranslations = {
    "Esraa Hamada": "إسراء حمادة",
    "Esraa Hamada - Full Stack Developer": "إسراء حمادة - مطورة Full-Stack",

    "VELORA Skincare Landing Page": "صفحة هبوط علامة VELORA للعناية بالبشرة",
    "BUNORA Restaurant Website": "موقع مطعم BUNORA",
    "ROCK Landing Page": "صفحة هبوط ROCK",
    "Examination System": "نظام الامتحانات",
    "Advanced EF Core API": "واجهة Advanced EF Core API",
    "E-Commerce API": "واجهة متجر إلكتروني API",
    "Products API Clean Architecture":
      "واجهة Products API باستخدام Clean Architecture",
    "Employee Management API": "واجهة API لإدارة الموظفين",
    "Dokkana AI Fashion Discovery Platform":
      "منصة DOKKANA لاكتشاف الأزياء بالذكاء الاصطناعي",

    "ITI Full-Stack .NET with Angular Certificate":
      "شهادة ITI في Full-Stack .NET مع Angular",
    "HTML and CSS Certificate": "شهادة HTML وCSS",
    "ASP.NET Core Certificate": "شهادة ASP.NET Core",
    "UI UX Design Certificate": "شهادة تصميم UI/UX",
    "Certificate Preview": "معاينة الشهادة",
  };

  // =====================================
  // ORIGINAL CONTENT STORAGE
  // =====================================

  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();

  // =====================================
  // LANGUAGE HELPERS
  // =====================================

  function getLanguage() {
    return localStorage.getItem(STORAGE_KEY) || "en";
  }

  function normalizeText(text) {
    return text.trim().replace(/\s+/g, " ");
  }

  // =====================================
  // TRANSLATE TEXT NODES
  // =====================================

  function translateTextNodes(language) {
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          if (!node.nodeValue.trim()) {
            return NodeFilter.FILTER_REJECT;
          }

          const parent = node.parentElement;

          if (
            !parent ||
            ["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)
          ) {
            return NodeFilter.FILTER_REJECT;
          }

          return NodeFilter.FILTER_ACCEPT;
        },
      },
    );

    let node;

    while ((node = walker.nextNode())) {
      if (!originalText.has(node)) {
        originalText.set(node, node.nodeValue);
      }

      const original = originalText.get(node);
      const cleanText = normalizeText(original);

      const translated =
        language === "ar" ? translations[cleanText] || cleanText : cleanText;

      const leadingSpace = original.match(/^\s*/)?.[0] || "";
      const trailingSpace = original.match(/\s*$/)?.[0] || "";

      node.nodeValue = leadingSpace + translated + trailingSpace;
    }
  }

  // =====================================
  // TRANSLATE ATTRIBUTES
  // =====================================

  function translateAttributes(language) {
    const attributes = ["alt", "aria-label", "placeholder", "title", "content"];

    document.querySelectorAll("*").forEach((element) => {
      attributes.forEach((attribute) => {
        if (!element.hasAttribute(attribute)) return;

        if (!originalAttributes.has(element)) {
          originalAttributes.set(element, {});
        }

        const stored = originalAttributes.get(element);

        if (stored[attribute] === undefined) {
          stored[attribute] = element.getAttribute(attribute);
        }

        const original = stored[attribute];

        const translated =
          language === "ar"
            ? attributeTranslations[original] ||
              translations[original] ||
              original
            : original;

        element.setAttribute(attribute, translated);
      });
    });
  }

  // =====================================
  // PAGE METADATA
  // =====================================

  function updatePageMetadata(language) {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    document.title =
      language === "ar"
        ? "إسراء حمادة | معرض أعمال المطورة"
        : "Esraa Hamada | Developer Portfolio";

    const description = document.querySelector('meta[name="description"]');

    if (description) {
      description.setAttribute(
        "content",
        language === "ar"
          ? "إسراء حمادة — مطورة Full-Stack .NET مبتدئة، متخصصة في ASP.NET Core وAngular وتطوير تجارب الويب الإبداعية."
          : "Esraa Hamada — Junior Full-Stack .NET Developer specializing in ASP.NET Core, Angular, and creative web development.",
      );
    }
  }

  // =====================================
  // LANGUAGE BUTTON
  // =====================================

  function updateLanguageButton(language) {
    const button = document.getElementById("languageToggle");

    if (!button) return;

    button.textContent = language === "ar" ? "EN" : "AR";

    button.setAttribute(
      "aria-label",
      language === "ar" ? "Switch language to English" : "تغيير اللغة",
    );
  }

  // =====================================
  // APPLY LANGUAGE
  // =====================================

  function applyLanguage(language) {
    if (!["en", "ar"].includes(language)) {
      language = "en";
    }

    localStorage.setItem(STORAGE_KEY, language);

    updatePageMetadata(language);
    translateTextNodes(language);
    translateAttributes(language);
    updateLanguageButton(language);

    document.dispatchEvent(
      new CustomEvent("languageChanged", {
        detail: { language },
      }),
    );
  }

  // =====================================
  // INITIALIZATION
  // =====================================

  function initLanguage() {
    const savedLanguage = getLanguage();

    applyLanguage(savedLanguage);

    const button = document.getElementById("languageToggle");

    if (button) {
      button.addEventListener("click", () => {
        const nextLanguage = getLanguage() === "en" ? "ar" : "en";

        applyLanguage(nextLanguage);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLanguage);
  } else {
    initLanguage();
  }

  // =====================================
  // PUBLIC API
  // =====================================

  window.PortfolioLanguage = {
    get: getLanguage,
    set: applyLanguage,

    toggle() {
      const nextLanguage = getLanguage() === "en" ? "ar" : "en";

      applyLanguage(nextLanguage);
    },
  };
})();
