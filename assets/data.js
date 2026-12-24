/* ============================================================
   Nada Hossam — portfolio data + bilingual strings
   English strings also live in index.html for first paint;
   the dictionary here is what the language switch applies.
   ============================================================ */

const T = {
  "nav.about":        { en: "About",        ar: "نبذة عني" },
  "nav.college":      { en: "College",      ar: "الجامعة" },
  "nav.skills":       { en: "Skills",       ar: "المهارات" },
  "nav.projects":     { en: "Projects",     ar: "المشاريع" },
  "nav.journey":      { en: "Journey",      ar: "رحلتي" },
  "nav.certificates": { en: "Certificates", ar: "الشهادات" },
  "nav.contact":      { en: "Contact",      ar: "تواصل" },
  "nav.cv":           { en: "CV",           ar: "السيرة الذاتية" },
  "nav.downloadCv":   { en: "Download CV",  ar: "تحميل السيرة الذاتية" },

  "hero.badge": { en: "Flutter developer · Cairo, Egypt", ar: "مطوّرة Flutter · القاهرة، مصر" },
  "hero.hi":    { en: "Hi, I'm Nada", ar: "أهلاً، أنا ندى" },
  "hero.role":  { en: "Computer Science student &amp; aspiring <em>Flutter developer</em>", ar: "طالبة علوم حاسب و<em>مطوّرة Flutter</em> طموحة" },
  "hero.lead":  { en: "I build Flutter apps with Dart — interfaces, screen flow and state — and I'm open to freelance work and internships.", ar: "أبني تطبيقات Flutter بلغة Dart — واجهات وتدفّق شاشات وإدارة حالة — ومتاحة للعمل الحر والتدريب." },
  "hero.cta1":  { en: "View my projects", ar: "شاهد مشاريعي" },
  "hero.cta2":  { en: "Download CV", ar: "تحميل السيرة الذاتية" },
  "hero.scroll":{ en: "Scroll", ar: "انزل" },

  "about.eyebrow": { en: "// About me", ar: "// نبذة عني" },
  "about.title":   { en: "Learning by building", ar: "التعلّم بالبناء" },
  "about.p1": { en: "I'm Nada Hossam, a Computer Science student at MTI working toward a career in mobile development. I focus on Flutter UI, navigation and Dart logic, and I'm looking for beginner-friendly freelance work and internships.", ar: "أنا ندى حسام، طالبة علوم حاسب في MTI وأطمح لمسار مهني في تطوير تطبيقات الموبايل. أركّز على واجهات Flutter والتنقل ومنطق Dart، وأبحث عن فرص عمل حر وتدريب مناسبة للمبتدئين." },
  "about.p2": { en: "Most of what I know comes from coursework and small practice projects: rebuilding screens from Figma, wiring states, and fixing the layout until it feels right on a real phone.", ar: "معظم ما أعرفه جاء من المواد الدراسية ومشاريع تدريب صغيرة: أعيد بناء الشاشات من Figma، وأربط الحالات، وأعدّل التصميم حتى يظبط على موبايل حقيقي." },

  "college.eyebrow": { en: "// College", ar: "// الجامعة" },
  "college.title":   { en: "My College", ar: "جامعتي" },
  "college.now":     { en: "Currently studying", ar: "أدرس حالياً" },
  "college.name":    { en: "Modern University for Technology &amp; Information (MTI)", ar: "الجامعة الحديثة للتكنولوجيا والمعلومات (MTI)" },
  "college.degree":  { en: "Bachelor's Degree in Computer Science", ar: "بكالوريوس علوم الحاسب" },
  "college.meta":    { en: "2025 – Present · Expected graduation 2028", ar: "2025 – الآن · التخرج المتوقع 2028" },
  "college.desc":    { en: "Where I study programming, algorithms and problem solving, and build the foundations for mobile app development.", ar: "أدرس فيها البرمجة والخوارزميات وحل المشكلات، وأبني أساس تطوير تطبيقات الموبايل." },
  "college.t1": { en: "Computer Science", ar: "علوم الحاسب" },
  "college.t2": { en: "Algorithms", ar: "الخوارزميات" },
  "college.t3": { en: "C++ &amp; Java", ar: "C++ و Java" },
  "college.t4": { en: "Problem Solving", ar: "حل المشكلات" },

  "skills.eyebrow": { en: "// Skills", ar: "// المهارات" },
  "skills.title":   { en: "Technical skills", ar: "المهارات التقنية" },
  "skills.sub":     { en: "A transparent snapshot of my current focus: Flutter UI, navigation, and Dart logic, alongside coursework and tools I'm learning.", ar: "لمحة صادقة عن تركيزي الحالي: واجهات Flutter والتنقل ومنطق Dart، إلى جانب المواد والأدوات التي أتعلمها." },

  "process.eyebrow": { en: "// How I work", ar: "// طريقة عملي" },
  "process.title":   { en: "From Figma to a running app", ar: "من Figma إلى تطبيق يعمل" },
  "process.sub":     { en: "The path I follow on every screen I build, from the first look at a design to the last pixel fix on a real device.", ar: "الطريق الذي أتبعه في كل شاشة أبنيها، من أول نظرة على التصميم إلى آخر تعديل على جهاز حقيقي." },

  "projects.eyebrow": { en: "// Projects", ar: "// المشاريع" },
  "projects.title":   { en: "Building, one project at a time", ar: "أبني مشروعاً تلو الآخر" },
  "projects.sub":     { en: "A small, selected set of projects. Cairo Metro highlights my UI contribution; coursework and practice repositories are clearly labelled.", ar: "مجموعة صغيرة مختارة من المشاريع. يبرز Cairo Metro مساهمتي في الواجهة، ومشاريع الدراسة والتدريب موضّحة بوضوح." },
  "projects.repo":    { en: "View repository", ar: "عرض المستودع" },
  "projects.pending": { en: "Repo link coming soon", ar: "رابط المستودع قريباً" },

  "journey.eyebrow": { en: "// Learning journey", ar: "// رحلة التعلّم" },
  "journey.title":   { en: "Learning journey", ar: "رحلة التعلّم" },
  "journey.sub":     { en: "A timeline of what I've been studying and building.", ar: "جدول زمني لما درسته وبنيته." },

  "certs.eyebrow": { en: "// Training &amp; learning", ar: "// التدريب والتعلّم" },
  "certs.title":   { en: "Certificates", ar: "الشهادات" },
  "certs.sub":     { en: "Selected training, workshops and learning experiences. Tap a certificate to see it full size.", ar: "تدريبات وورش وتجارب تعلّم مختارة. اضغطي على أي شهادة لرؤيتها بالحجم الكامل." },

  "miles.eyebrow": { en: "// Milestones", ar: "// إنجازات" },
  "miles.title":   { en: "Milestones so far", ar: "إنجازاتي حتى الآن" },

  "gh.eyebrow": { en: "// GitHub", ar: "// GitHub" },
  "gh.title":   { en: "Building, learning &amp; coding", ar: "أبني وأتعلّم وأبرمج" },
  "gh.sub":     { en: "Most of what I make ends up here — small experiments, coursework and Flutter practice.", ar: "معظم ما أصنعه ينتهي هنا — تجارب صغيرة ودراسة وتدريب على Flutter." },
  "gh.cta":     { en: "View my GitHub", ar: "زوروا GitHub" },

  "contact.eyebrow": { en: "// Contact", ar: "// تواصل" },
  "contact.title":   { en: "Let's build something together.", ar: "لنبنِ شيئاً معاً." },
  "contact.sub":     { en: "Open to beginner-level freelance work, internships, and opportunities to keep learning. Feel free to reach out.", ar: "متاحة لفرص العمل الحر المناسبة للمبتدئين والتدريب وكل فرصة للتعلّم. لا تترددي في التواصل." },
  "contact.email":   { en: "Email me", ar: "راسلني" },
  "contact.cv":      { en: "Download CV", ar: "تحميل السيرة الذاتية" },

  "footer.role": { en: "Computer Science Student | Aspiring Flutter Developer", ar: "طالبة علوم حاسب | مطوّرة Flutter طموحة" },
  "footer.copy": { en: "Designed &amp; built by Nada Hossam", ar: "تصميم وتطوير ندى حسام" }
};

const DATA = {
  aboutCards: [
    { ico: "grad", t: { en: "Computer Science", ar: "علوم الحاسب" }, d: { en: "Computer Science student at MTI.", ar: "طالبة علوم حاسب في MTI." } },
    { ico: "phone", t: { en: "Flutter UI & Navigation", ar: "واجهات Flutter والتنقل" }, d: { en: "Currently focused on app interfaces, screen flow, and navigation.", ar: "أركّز حالياً على واجهات التطبيقات وتدفّق الشاشات والتنقل." } },
    { ico: "code", t: { en: "Dart Logic", ar: "منطق Dart" }, d: { en: "Practicing core Dart logic and applying it in small learning tasks.", ar: "أتدرّب على أساسيات Dart وأطبقها في مهام تعليمية صغيرة." } },
    { ico: "sprout", t: { en: "Learning by Building", ar: "التعلّم بالبناء" }, d: { en: "Using coursework and practice projects to strengthen fundamentals.", ar: "أستخدم المواد الدراسية ومشاريع التدريب لتقوية الأساسيات." } }
  ],

  skills: [
    { name: { en: "Mobile", ar: "موبايل" },
      desc: { en: "Building Flutter app interfaces and connecting screens together.", ar: "بناء واجهات تطبيقات Flutter وربط الشاشات ببعضها." },
      tiles: [
        { n: "Flutter UI", tag: { en: "Interface", ar: "واجهات" }, ico: "Fl" },
        { n: "Screen Navigation", tag: { en: "Navigation", ar: "تنقل" }, ico: "→" },
        { n: "Dart", tag: { en: "Language", ar: "لغة" }, ico: "Da" },
        { n: "Android Development", tag: { en: "Beginner", ar: "مبتدئ" }, ico: "An" },
        { n: "Kotlin", tag: { en: "Learning", ar: "أتعلمها" }, ico: "Kt" }
      ] },
    { name: { en: "Programming", ar: "برمجة" },
      desc: { en: "Problem solving and object-oriented foundations from my coursework.", ar: "حل المشكلات وأساسيات البرمجة الكائنية من دراستي." },
      tiles: [
        { n: "C++", tag: { en: "Coursework", ar: "دراسة" }, ico: "C+" },
        { n: "OOP", tag: { en: "Fundamentals", ar: "أساسيات" }, ico: "OO" },
        { n: "Qt GUI", tag: { en: "Coursework", ar: "دراسة" }, ico: "Qt" },
        { n: "Algorithms", tag: { en: "Practice", ar: "تدريب" }, ico: "Al" },
        { n: "Java", tag: { en: "Coursework", ar: "دراسة" }, ico: "Ja" }
      ] },
    { name: { en: "Tools", ar: "أدوات" },
      desc: { en: "Everyday tools for building, testing and versioning apps.", ar: "أدوات يومية للبناء والاختبار وإدارة الإصدارات." },
      tiles: [
        { n: "Git & GitHub", tag: { en: "Version control", ar: "إدارة الإصدارات" }, ico: "Git" },
        { n: "Android Studio", tag: { en: "IDE", ar: "IDE" }, ico: "AS" },
        { n: "VS Code", tag: { en: "Editor", ar: "محرر" }, ico: "VS" },
        { n: "IntelliJ IDEA", tag: { en: "IDE", ar: "IDE" }, ico: "IJ" },
        { n: "Figma", tag: { en: "Design", ar: "تصميم" }, ico: "Fi" }
      ] },
    { name: { en: "UX Design", ar: "تصميم تجربة المستخدم" },
      desc: { en: "Designing screens with the user in mind.", ar: "تصميم الشاشات مع التفكير في المستخدم." },
      tiles: [
        { n: "Wireframing", tag: { en: "Design", ar: "تصميم" }, ico: "Wf" },
        { n: "User-centered Design", tag: { en: "UX", ar: "UX" }, ico: "Ux" },
        { n: "Design Thinking", tag: { en: "UX", ar: "UX" }, ico: "Dt" }
      ] }
  ],

  process: [
    { t: { en: "Understand the flow", ar: "أفهم التدفّق" },
      d: { en: "Start from the Figma design and map every screen, state and edge case before writing UI.", ar: "أبدأ من تصميم Figma وأرسم كل شاشة وحالة واحتمال قبل كتابة الواجهة." } },
    { t: { en: "Build the UI in Flutter", ar: "أبني الواجهة في Flutter" },
      d: { en: "Widgets, layout and navigation, split into reusable pieces instead of one long build method.", ar: "ويدجتس وتخطيط وتنقل، مقسّمة إلى أجزاء قابلة لإعادة الاستخدام بدل دالة بناء واحدة طويلة." } },
    { t: { en: "Wire state & data", ar: "أربط الحالة والبيانات" },
      d: { en: "setState, loading / error / success states, and mock data while the real API is still missing.", ar: "setState وحالات التحميل والخطأ والنجاح وبيانات تجريبية في انتظار الـ API الحقيقي." } },
    { t: { en: "Test & polish", ar: "أختبر وأظبط" },
      d: { en: "Run it on Android, fix overflow and alignment, then tighten spacing and motion.", ar: "أشغّله على أندرويد، وأصلح التمدد والمحاذاة، وأظبط المسافات والحركة." } }
  ],

  projects: [
    { id: "cart", title: "Shopping Cart App", stack: "Flutter / Dart", kind: { en: "Flutter app", ar: "تطبيق Flutter" },
      img: "assets/project-cart.webp", isNew: true, repo: null,
      desc: { en: "A cart screen built from a Figma design with three states: loading with shimmer placeholders, error with retry, and success. Quantity controls update the total live, with a discount code field and checkout UI; item data loads through a Future.delayed mock API and the screen is split into reusable widgets.",
              ar: "شاشة سلة مبنية من تصميم Figma بثلاث حالات: تحميل بـ shimmer، وخطأ مع إعادة المحاولة، ونجاح. أزرار الكمية تحدّث الإجمالي لحظياً، مع حقل كود خصم وواجهة الدفع؛ والبيانات تُحمَّل عبر Future.delayed كـ API تجريبي، والشاشة مقسّمة إلى ويدجتس قابلة لإعادة الاستخدام." } },
    { id: "metro", title: "Cairo Metro", stack: "Flutter / Dart", kind: { en: "UI/UX & Interface", ar: "UI/UX والواجهات" },
      img: "assets/project-metro.webp", repo: "https://github.com/nadodhossam29-design/metro_app",
      desc: { en: "A Cairo Metro guide for planning routes between stations, with ticket price, estimated time, transfers and step-by-step directions. My contribution focused on UI/UX and the app interface; the app logic was implemented by Mahmoud Sabry Mohamed.",
              ar: "دليل لمترو القاهرة لتخطيط الرحلات بين المحطات مع سعر التذكرة والوقت المتوقع والتحويلات والاتجاهات خطوة بخطوة. ركزت مساهمتي على UI/UX وواجهة التطبيق، بينما نفّذ محمود صبري محمد منطق التطبيق." } },
    { id: "notes", title: "My Notes", stack: "Flutter / Dart", kind: { en: "Flutter app", ar: "تطبيق Flutter" },
      img: "assets/project-notes.webp", repo: "https://github.com/nadodhossam29-design/NoteApp",
      desc: { en: "A clean notes app to create, edit and delete notes, with an optional location tag that saves where each note was written.",
              ar: "تطبيق ملاحظات بسيط لإنشاء الملاحظات وتعديلها وحذفها، مع وسم موقع اختياري يحفظ مكان كتابة كل ملاحظة." } },
    { id: "numerical", title: "Numerical Methods Suite", stack: "C++ / Qt / QMake", kind: { en: "Coursework project", ar: "مشروع دراسة" },
      img: "assets/project-numerical.webp", repo: "https://github.com/nadodhossam29-design/First-project-for-the-college",
      desc: { en: "A desktop coursework project with a pink graphical interface for numerical methods: root finding (Bisection, False Position, Simple Fixed Point, Newton-Raphson, Secant) and linear equations (Cramer's Rule, Gaussian Elimination, Gauss-Jordan, LU Decomposition), with iteration tables and step-by-step results.",
              ar: "مشروع دراسة سطح مكتب بواجهة رسومية وردية للطرق العددية: إيجاد الجذور (التنصيف، الوضع الخاطئ، النقطة الثابتة، نيوتن-رافسون، القاطع) وحل المعادلات الخطية (كريمر، الحذف الجاوسي، جاوس-جوردان، LU)، مع جداول التكرار والنتائج خطوة بخطوة." } },
    { id: "learning", title: "Flutter Learning Repository", stack: "Flutter / Dart", kind: { en: "Learning repository", ar: "مستودع تعلّم" },
      img: null, repo: "https://github.com/nadodhossam29-design/Learning-Flutter", wide: true,
      desc: { en: "Practice exercises and experiments from my ongoing Flutter learning. This is a learning repository, not a claim of production-level experience.",
              ar: "تمارين وتجارب من رحلة تعلّمي المستمرة لـ Flutter. هذا مستودع للتعلّم وليس ادعاءً بخبرة إنتاجية." } }
  ],

  timeline: [
    { t: { en: "Computer Science — MTI", ar: "علوم الحاسب — MTI" }, d: { en: "University studies and coursework.", ar: "الدراسة الجامعية والمواد." } },
    { t: { en: "Flutter & Dart", ar: "Flutter و Dart" }, d: { en: "Currently practicing Flutter interfaces, navigation, and Dart logic fundamentals.", ar: "أتدرّب حالياً على واجهات Flutter والتنقل وأساسيات منطق Dart." } },
    { t: { en: "DEPI — Digital Egypt Pioneers Initiative", ar: "DEPI — مبادرة رواد مصر الرقمية" }, d: { en: "Cross-Platform Mobile Development training track.", ar: "مسار تدريب تطوير تطبيقات الموبايل متعددة المنصات." } },
    { t: { en: "Flutter Training — Next Academy", ar: "تدريب Flutter — أكاديمية Next" }, d: { en: "Flutter cross-platform training; 60 training hours (30 Aug–10 Sep).", ar: "تدريب Flutter متعدد المنصات؛ 60 ساعة تدريبية (30 أغسطس–10 سبتمبر)." } },
    { t: { en: "IEEE Mobile Development", ar: "IEEE لتطوير الموبايل" }, d: { en: "Mobile development learning and practice activities.", ar: "أنشطة تعلّم وتدريب في تطوير الموبايل." } },
    { t: { en: "Cairo University Workshops", ar: "ورش جامعة القاهرة" }, d: { en: "HR and PR workshop learning experiences.", ar: "تجارب تعلّم في ورش الموارد البشرية والعلاقات العامة." } }
  ],

  certs: [
    { t: { en: "Cross-Platform Mobile Development", ar: "تطوير تطبيقات الموبايل متعددة المنصات" }, i: { en: "DEPI — Digital Egypt Pioneers Initiative", ar: "DEPI — مبادرة رواد مصر الرقمية" }, d: { en: "Training track", ar: "مسار تدريبي" }, k: { en: "Training / learning", ar: "تدريب / تعلّم" }, img: "assets/cert-01.webp", contain: true },
    { t: { en: "Flutter Training — 60 hours", ar: "تدريب Flutter — 60 ساعة" }, i: { en: "Next Academy", ar: "أكاديمية Next" }, d: { en: "30 Aug – 10 Sep", ar: "30 أغسطس – 10 سبتمبر" }, k: { en: "Training", ar: "تدريب" }, img: "assets/cert-02.webp" },
    { t: { en: "Mobile Application Development Track", ar: "مسار تطوير تطبيقات الموبايل" }, i: { en: "IEEE MTI Student Branch", ar: "IEEE فرع طلاب MTI" }, d: { en: "Certificate of completion", ar: "شهادة إتمام" }, k: { en: "Certificate", ar: "شهادة" }, img: "assets/cert-03.webp" },
    { t: { en: "Human Resources Workshop", ar: "ورشة الموارد البشرية" }, i: { en: "IEEE CUSB — Cairo University Student Branch", ar: "IEEE CUSB — فرع طلاب جامعة القاهرة" }, d: { en: "September 2026", ar: "سبتمبر 2026" }, k: { en: "Workshop", ar: "ورشة" }, img: "assets/cert-04.webp" },
    { t: { en: "Public Relations Workshop — Best Participant", ar: "ورشة العلاقات العامة — أفضل مشاركة" }, i: { en: "IEEE CUSB — Cairo University Student Branch", ar: "IEEE CUSB — فرع طلاب جامعة القاهرة" }, d: { en: "September 2026", ar: "سبتمبر 2026" }, k: { en: "Workshop", ar: "ورشة" }, img: "assets/cert-05.webp" },
    { t: { en: "Introduction to Flutter Course", ar: "كورس مقدمة في Flutter" }, i: { en: "Simplilearn SkillUP", ar: "Simplilearn SkillUP" }, d: { en: "21 July 2026", ar: "21 يوليو 2026" }, k: { en: "Certificate", ar: "شهادة" }, img: "assets/cert-06.webp" },
    { t: { en: "GitHub Basics", ar: "أساسيات GitHub" }, i: { en: "Simplilearn SkillUP", ar: "Simplilearn SkillUP" }, d: { en: "14 July 2026", ar: "14 يوليو 2026" }, k: { en: "Certificate", ar: "شهادة" }, img: "assets/cert-07.webp" },
    { t: { en: "C++ OOP", ar: "C++ OOP" }, i: { en: "Certificate of Achievement", ar: "شهادة إنجاز" }, d: { en: "20 Aug 2025", ar: "20 أغسطس 2025" }, k: { en: "Certificate", ar: "شهادة" }, img: "assets/cert-08.webp" },
    { t: { en: "Android App Development for Beginners", ar: "تطوير تطبيقات أندرويد للمبتدئين" }, i: { en: "Simplilearn SkillUP", ar: "Simplilearn SkillUP" }, d: { en: "30 July 2026", ar: "30 يوليو 2026" }, k: { en: "Certificate", ar: "شهادة" }, img: "assets/cert-09.webp" },
    { t: { en: "UX Design Fundamentals", ar: "أساسيات تصميم تجربة المستخدم" }, i: { en: "ITI — Mahara-Tech", ar: "ITI — Mahara-Tech" }, d: { en: "19 July 2026", ar: "19 يوليو 2026" }, k: { en: "Certificate", ar: "شهادة" }, img: "assets/cert-10.webp" },
    { t: { en: "Financial Inclusion Session — 10 hours", ar: "جلسة الشمول المالي — 10 ساعات" }, i: { en: "Business Hub Academy", ar: "أكاديمية Business Hub" }, d: { en: "Certificate of completion", ar: "شهادة إتمام" }, k: { en: "Certificate", ar: "شهادة" }, img: "assets/cert-11.webp", contain: true }
  ],

  miles: [
    { en: "Computer Science student at MTI", ar: "طالبة علوم حاسب في MTI" },
    { en: "Building Flutter UI and navigation skills", ar: "أبني مهارات واجهات Flutter والتنقل" },
    { en: "Practicing Dart logic fundamentals", ar: "أتدرّب على أساسيات منطق Dart" },
    { en: "Cross-Platform Mobile Development training", ar: "تدريب تطوير الموبايل متعدد المنصات" },
    { en: "Hands-on coursework and learning repositories", ar: "مواد عملية ومستودعات تعلّم" },
    { en: "HR and PR workshop learning experiences", ar: "تجارب تعلّم في ورش الموارد البشرية والعلاقات العامة" }
  ],

  repos: [
    { n: "metro_app", m: { en: "Flutter / Dart · Metro App UI contribution", ar: "Flutter / Dart · مساهمة في واجهة تطبيق المترو" } },
    { n: "NoteApp", m: { en: "Flutter / Dart · Notes app", ar: "Flutter / Dart · تطبيق ملاحظات" } },
    { n: "First-project-for-the-college", m: { en: "C++ · Numerical Analysis coursework", ar: "C++ · مادة التحليل العددي" } },
    { n: "Learning-Flutter", m: { en: "Dart · Flutter practice", ar: "Dart · تدريب Flutter" } },
    { n: "Learning_Mobile_Development", m: { en: "Kotlin · Learning repository", ar: "Kotlin · مستودع تعلّم" } },
    { n: "IEEE", m: { en: "Kotlin · Mobile development learning activities", ar: "Kotlin · أنشطة تعلّم تطوير الموبايل" } }
  ]
};
