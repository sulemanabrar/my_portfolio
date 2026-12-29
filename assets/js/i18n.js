/* ==========================================================================
   i18n — English (default, lives in the HTML) + Arabic (RTL)
   - Text:       <el data-i18n="key">English</el>
   - Attributes: <el data-i18n-attr="aria-label:key; content:key2">
   English is read from the page itself, so only the Arabic copy lives here.
   Values may contain inline HTML (<span class="muted">, <br>, <em>, <a>).
   Fires `langchange` on document after every switch: { detail: { lang } }.
   ========================================================================== */
(() => {
  'use strict';

  const STORAGE_KEY = 'lang';
  const html = document.documentElement;

  const AR = {
    /* ---------- Meta ---------- */
    'meta.title': 'سليمان أبرار — مطوّر Flutter أول ومهندس تطبيقات الجوال',
    'meta.description': 'مطوّر Flutter أول ومهندس تطبيقات جوال مقيم في الرياض. صانع My Laundry App، سوق متكامل لخدمات المغاسل من أربعة تطبيقات، مع أكثر من 4.5 سنوات في إطلاق تطبيقات للإنتاج باستخدام Flutter وRiverpod والبنية النظيفة وLaravel.',

    /* ---------- Navigation & shared ---------- */
    'skip': 'انتقل إلى المحتوى',
    'name': 'سليمان أبرار',
    'hero.photoAlt': 'صورة سليمان أبرار',
    'logo.home': 'سليمان أبرار — الصفحة الرئيسية',
    'nav.primary': 'القائمة الرئيسية',
    'nav.mobile': 'قائمة الجوال',
    'nav.about': 'نبذة',
    'nav.services': 'الخدمات',
    'nav.work': 'الأعمال',
    'nav.experience': 'الخبرات',
    'nav.faq': 'الأسئلة الشائعة',
    'nav.cta': 'لنتحدث',
    'menu.open': 'فتح القائمة',
    'menu.close': 'إغلاق القائمة',
    'cv': 'تحميل السيرة الذاتية',

    /* ---------- Hero ---------- */
    'hero.pill': 'متاح لأدوار تطوير الجوال على المستوى الأول والقيادي',
    'hero.title': 'تطبيقات جوال<br>مصمّمة <em class="accent">لتتوسّع.</em>',
    'hero.lead': 'أنا سليمان، مطوّر Flutter أول ومهندس تطبيقات جوال. أصمّم وأبني وأطلق تطبيقات للإنتاج في مجالات الأسواق الإلكترونية والتقنية المالية ومنصّات المجتمعات. أعمل حاليًا على سوق متكامل لخدمات المغاسل في المملكة العربية السعودية يضم أربعة تطبيقات، من أول بكسل حتى الواجهة البرمجية في الخادم.',
    'hero.work': 'شاهد أعمالي',
    'hero.hire': 'وظّفني',
    'hero.meta': 'الرياض، السعودية — منفتح على الانتقال',
    'hero.scroll': 'مرّر للأسفل',
    'marquee': 'التقنيات',

    /* ---------- About ---------- */
    'about.eyebrow': '01 — نبذة',
    'about.title': 'أبني تطبيقات يعتمد عليها الناس <span class="muted">كل يوم.</span>',
    'about.lead': 'على مدى أكثر من 4.5 سنوات، أطلقت تطبيقات جوال متعددة المنصات للعملاء والسائقين وأصحاب المغاسل والسكان وحرّاس البوابات. إنها منتجات يكون فيها إشعار فائت أو رصيد خاطئ مشكلة حقيقية.',
    'about.body': 'ميزتي أنني أمتلك الصورة كاملة. أصمّم بنية تطبيقات Flutter باستخدام Riverpod والبنية النظيفة (Clean Architecture)، وأبني واجهات Laravel البرمجية التي تقف خلفها: تتبّع الطلبات لحظيًا، وصلاحيات متعددة الأدوار، ومحرّكات المحافظ وصرف المستحقات، وتجارب ثنائية اللغة بالعربية والإنجليزية لسوق الخليج.',
    'about.based': 'المقر',
    'about.basedValue': 'الرياض، المملكة العربية السعودية',
    'about.focus': 'التخصص',
    'about.focusValue': 'Flutter وبنية تطبيقات الجوال',
    'about.languages': 'اللغات',
    'about.languagesValue': 'الإنجليزية، الأردية',
    'about.education': 'التعليم',
    'about.educationValue': 'بكالوريوس علوم الحاسب',

    /* ---------- Services ---------- */
    'services.eyebrow': '02 — الخدمات',
    'services.title': 'ما أقدّمه <span class="muted">لفريقك.</span>',
    'services.1.title': 'تطوير تطبيقات Flutter',
    'services.1.body': 'تطبيقات Android وiOS متجاوبة ودقيقة التصميم من قاعدة شيفرة واحدة، مبنية باستخدام Riverpod أو Bloc أو Provider أو GetX.',
    'services.2.title': 'بنية تطبيقات الجوال',
    'services.2.body': 'البنية النظيفة وMVVM والتصميم المعياري على أسس SOLID، لتبقى الشيفرة سهلة التطوير حتى في عامها الثالث.',
    'services.3.title': 'الخوادم والواجهات البرمجية',
    'services.3.body': 'واجهات REST مبنية بـ Laravel مع مصادقة Sanctum وصلاحيات Spatie وMySQL وطوابير Redis، مصمّمة جنبًا إلى جنب مع تطبيق الجوال.',
    'services.4.title': 'الوقت الفعلي والمواقع',
    'services.4.body': 'تتبّع مباشر عبر WebSockets، وإشعارات FCM، وخرائط Google، وتوزيع للطلبات قائم على Geohash/H3 لأسواق الخدمات حسب الطلب.',
    'services.5.title': 'المحافظ والمدفوعات',
    'services.5.body': 'دفاتر لمحافظ متعددة، وحجز للرسوم، وتسوية للمستحقات، وعمولات، وفوترة للاشتراكات، بأرقام دقيقة دائمًا.',
    'services.6.title': 'التوطين لسوق الخليج',
    'services.6.body': 'تطبيقات وواجهات برمجية ثنائية اللغة بالعربية والإنجليزية مع دعم كامل للكتابة من اليمين إلى اليسار، جاهزة للمستخدمين في السعودية ودول الخليج.',

    /* ---------- Why ---------- */
    'why.eyebrow': '03 — لماذا تعمل معي',
    'why.title': 'مهندس واحد، <span class="muted">للمنتج بأكمله.</span>',
    'why.body': 'يتوقف معظم مطوّري الجوال عند حدود الواجهة البرمجية. أما أنا فأصمّم طرفيها معًا، ما يعني تسليمات أقل بين الفرق، ودورات تطوير أسرع، وميزات تعمل من أول مرة تصل فيها إلى بيئة الإنتاج.',
    'why.cta': 'لنبدأ الحديث',
    'why.1.title': 'مسؤولية كاملة عن المنتج',
    'why.1.body': 'واجهات Flutter وخوادم Laravel تُبنى بالتوازي، على يد شخص يفهم الطرفين.',
    'why.2.title': 'خبرة مثبتة في الإنتاج',
    'why.2.body': 'خمسة تطبيقات منشورة على Google Play، مع إدارة الإصدارات والنشر في المتجر من البداية حتى النهاية.',
    'why.3.title': 'البنية أولًا',
    'why.3.body': 'أنظمة متعددة الأدوار والمستأجرين، مصمّمة لتنمو دون الحاجة إلى إعادة كتابتها.',
    'why.4.title': 'مصمّم للخليج',
    'why.4.body': 'مقيم في الرياض، مع خبرة عملية في المنتجات ثنائية اللغة وفي السوق السعودي.',

    /* ---------- Work ---------- */
    'work.eyebrow': '04 — أعمال مختارة',
    'work.title': 'مشاريع <span class="muted">مختارة.</span>',
    'work.aside': 'منصّات متعددة الأدوار يعتمد عليها مستخدمون حقيقيون، من منظومة متكاملة لسوق المغاسل إلى المجمّعات السكنية والخدمات حسب الطلب.',
    'case.tag': 'دراسة حالة · سوق خدمات حسب الطلب · المملكة العربية السعودية · 2023 — حتى الآن',
    'case.title': 'My Laundry App: <span class="muted">منظومة سوق متكاملة.</span>',
    'case.body': 'منصّة واحدة تربط العملاء والمغاسل والسائقين المستقلين وسائقي الشركات ومندوبي الفروع والمشرفين، وتدير كل طلب من الاستلام حتى صرف المستحقات. أبني تطبيقات Flutter، وصمّمت بنية خادم Laravel الذي يقف خلفها: أربعة تطبيقات جوال بمستوى الإنتاج، وواجهة برمجية واحدة، ولوحة تحكم، وكلها ثنائية اللغة بالعربية والإنجليزية للسوق السعودي.',
    'case.note': 'قيد التطوير النشط · قبل الإطلاق · مؤسسة محمد سعود الهميلي',
    'case.m.apps': 'تطبيقات Flutter',
    'case.m.dart': 'سطر بلغة Dart',
    'case.m.tests': 'اختبار آلي',
    'case.m.routes': 'مسار للواجهة البرمجية ولوحة التحكم',
    'case.m.services': 'خدمة نطاق',
    'case.m.roles': 'أدوار المستخدمين',
    'case.suite': 'مجموعة التطبيقات',
    'case.hood': 'من الداخل',

    'suite.customer.role': 'العملاء',
    'suite.customer.title': 'تطبيق العملاء',
    'suite.customer.body': 'يعثر على المغاسل القريبة عبر خرائط Google، ويكوّن سلة من قائمة كل مغسلة، ويحجز طلبات استلام أو توصيل أو ذهاب وعودة، ويتتبّع السائق مباشرةً مع الوقت المتوقع للوصول. ويتضمن محادثة داخل التطبيق مع رسائل صوتية، وفواتير ضريبية، وتقييمات.',
    'suite.driver.role': 'السائقون',
    'suite.driver.title': 'تطبيق السائق',
    'suite.driver.body': 'عروض طلبات بمهلة محددة، وقوائم طلبات حسب المنطقة، واستلام وتوصيل خطوة بخطوة مع تحديثات مباشرة للموقع، وتسجيل للمستندات مع التحقق من لوحات المركبات السعودية. كما يحصل السائقون على محفظة، وطلبات سحب، وحسابات لاستلام المستحقات، وتحليلات للأرباح.',
    'suite.partner.role': 'أصحاب المغاسل',
    'suite.partner.title': 'تطبيق الشركاء',
    'suite.partner.body': 'تستقبل المغاسل الطلبات وتعالجها، وتدير القوائم والأصناف والأسعار، وتضبط أوقات الخدمة والفترات الزمنية وساعات العمل، وتراجع مؤشرات الأداء بنفس معادلات لوحة التحكم على الويب. ويتم تسجيل الدخول برموز تحقق لمرة واحدة عبر البريد الإلكتروني.',
    'suite.courier.role': 'مندوبو الفروع',
    'suite.courier.title': 'تطبيق مندوب الفرع',
    'suite.courier.body': 'يدير المندوبون الداخليون المهام المسندة إليهم، ويمسحون رموز QR للطلبات عند التسليم، ويحدّثون أعداد القطع، ويرفقون الفواتير، ويتواصلون بشأن الطلب مع إرفاق الصور.',
    'suite.api.role': 'المنصّة والمشرفون',
    'suite.api.title': 'واجهة Laravel البرمجية ولوحة التحكم',
    'suite.api.body': 'الخادم الذي يشغّل التطبيقات الأربعة: واجهة REST مقيّدة بالأدوار، ولوحة تحكم تُعرض من الخادم مع مصفوفة للصلاحيات، ومهام في طوابير، وتوزيع وانتهاء صلاحية مجدولان، وموقع تسويقي ثابت ثنائي اللغة يُصدَّر إلى Vercel.',

    'hood.1.title': 'محرّك التسوية',
    'hood.1.body': 'يُنشئ الدفع حجوزات للرسوم، ويحرّرها التسليم إلى ستة أنواع من المحافظ. وتُقسَّم عمولة الأصناف ورسوم التشغيل وعمولة شركة التوصيل لكل مرحلة من مراحل الطلب. وتُحسب المبالغ باستخدام BigDecimal، لا بالأعداد العشرية التقريبية أبدًا.',
    'hood.2.title': 'التوزيع الذكي',
    'hood.2.body': 'بحث عبر Geohash/H3 عن أقرب سائق مؤهل، مع عروض تنتهي بعد 45 ثانية، وفترات تهدئة، وشبكة أمان تعيد توزيع الطلبات المتعثّرة، وحدود لعدد الطلبات التي يمكن لسائق الشركة الاحتفاظ بها.',
    'hood.3.title': 'وقت وصول مباشر',
    'hood.3.body': 'يُنشأ تقدير الوصول عند قبول السائق للطلب، ويُحدَّث من موقعه المباشر مرة واحدة في الدقيقة كحد أقصى، ويُعرض للعميل بالعربية أو الإنجليزية.',
    'hood.4.title': 'مسارات التوصيل',
    'hood.4.body': 'أسطول التوصيل الداخلي ومزوّدو التوصيل الخارجيون نظامان منفصلان تمامًا، مع سجلات لكل رحلة وطبقة محوّلات جاهزة لشركات التوصيل الخارجية.',
    'hood.5.title': 'الأمان منذ التصميم',
    'hood.5.body': 'ثلاث طبقات للتحكم في الوصول: أدوار على مستوى المسارات، ومعرّفات تُؤخذ من رمز تسجيل الدخول لا من الطلب، وفحص للملكية في كل سجل. وتُقفل رموز التسليم بعد محاولات خاطئة متكررة، ولا يصل أي خطأ داخلي إلى العميل أبدًا.',
    'hood.6.title': 'مصمّم للخليج',
    'hood.6.body': 'عناوين مخزّنة بالعربية والإنجليزية، ودعم كامل للعربية (RTL) في التطبيقات الأربعة، والتحقق من لوحات المركبات السعودية وأرقام IBAN، وردود بلغة المستخدم من كل نقطة نهاية.',

    'work.more': 'أعمال أخرى منشورة',
    'smartgate.tag': 'إدارة المجمّعات السكنية · 2022 — 2023',
    'smartgate.title': 'Smart Gate — إدارة المجمّعات السكنية',
    'smartgate.body': 'نظام متعدد المستأجرين لإدارة المجمّعات السكنية بُني من الصفر بستة أدوار: الساكن، والمشرف، والمشرف العام، وحارس البوابة، والمدير المالي، وفرد العائلة. بنيت تطبيقات Flutter وخادم Laravel بالتوازي، وتولّيت النشر على Play Store.',
    'smartgate.resident': 'تطبيق السكان',
    'smartgate.admin': 'تطبيق الإدارة',
    'smartgate.gatekeeper': 'تطبيق حارس البوابة',
    'gomaids.tag': 'سوق ثنائي الأطراف · 2022',
    'gomaids.title': 'Go Maids — خدمات التنظيف حسب الطلب',
    'gomaids.body': 'سوق ثنائي الأطراف لخدمات التنظيف حسب الطلب، مع تطبيقات منفصلة لمقدّمي الخدمة والعملاء. بنيت واجهات Flutter متجاوبة ومكوّنات قابلة لإعادة الاستخدام وإدارة للحالة باستخدام Provider وBloc لمنتج منشور على Play Store.',
    'gomaids.provider': 'تطبيق مقدّم الخدمة',
    'gomaids.customer': 'تطبيق العملاء',

    /* ---------- Experience ---------- */
    'exp.eyebrow': '05 — الخبرات',
    'exp.title': 'محطات <span class="muted">أطلقت فيها منتجاتي.</span>',
    'exp.1.date': 'ديسمبر 2023 — حتى الآن',
    'exp.1.title': 'مطوّر Full-Stack <span class="muted">· مؤسسة محمد سعود الهميلي</span>',
    'exp.1.place': 'الرياض، المملكة العربية السعودية',
    'exp.1.body': 'أعمل على My Laundry App: أربعة تطبيقات Flutter (العميل والسائق والشريك ومندوب الفرع)، وواجهة Laravel 13 البرمجية ولوحة التحكم في بيئة الإنتاج. تولّيت محرّك التسوية، والتتبّع اللحظي، وتوزيع الطلبات عبر Geohash، ووقت الوصول المباشر، والاشتراكات، والتوطين ثنائي اللغة، مدعومة بأكثر من 1,200 اختبار آلي.',
    'exp.2.date': 'يوليو 2022 — نوفمبر 2023',
    'exp.2.title': 'مطوّر Full-Stack <span class="muted">· مجموعة شركات MIA</span>',
    'exp.islamabad': 'إسلام آباد، باكستان',
    'exp.2.body': 'شاركت في تطوير نظام لإدارة المجمّعات السكنية متعدد المستأجرين بستة أدوار باستخدام Flutter وLaravel، وأطلقت ثلاثة تطبيقات على Google Play.',
    'exp.3.date': 'فبراير 2022 — يونيو 2022',
    'exp.3.title': 'مطوّر Android وFlutter <span class="muted">· Tecrux Global</span>',
    'exp.3.body': 'بنيت تطبيقات متعددة المنصات للعملاء باستخدام Provider وBloc، مع مكوّنات واجهة قابلة لإعادة الاستخدام وتكاملات REST، ومنها سوق Go Maids.',

    /* ---------- Principles ---------- */
    'principles.eyebrow': '06 — أسلوب عملي',
    'principles.title': 'مبادئ وراء <span class="muted">كل إصدار.</span>',
    'principles.1.quote': '«إذا لم تعمل الميزة بثبات على شبكة ضعيفة في العالم الحقيقي، فهي لم تكتمل بعد.»',
    'principles.1.name': 'الموثوقية',
    'principles.1.detail': 'مهام في طوابير، وإعادة للمحاولة، وواجهات تراعي انقطاع الاتصال',
    'principles.2.quote': '«البنية الجيدة هي التي يفهمها المطوّر التالي من يومه الأول.»',
    'principles.2.name': 'الوضوح',
    'principles.2.detail': 'طبقات نظيفة، ونماذج محدّدة الأنواع، ووحدات صغيرة',
    'principles.3.quote': '«المال والصلاحيات لا يكونان ‹صحيحين على الأرجح› أبدًا، بل يُختبران.»',
    'principles.3.name': 'الدقة',
    'principles.3.detail': 'PHPUnit وMockery وصلاحيات صارمة قائمة على الأدوار',

    /* ---------- Stats ---------- */
    'stats.label': 'الإنجازات',
    'stats.1': 'سنوات في بناء تطبيقات جوال للإنتاج',
    'stats.2': 'تطبيقات منشورة على Google Play',
    'stats.3': 'تطبيقات Flutter في منظومة سوق واحدة',
    'stats.4': 'اختبار آلي للخادم في منصّة واحدة',

    /* ---------- FAQ ---------- */
    'faq.eyebrow': '07 — الأسئلة الشائعة',
    'faq.title': 'أسئلة <span class="muted">في محلّها.</span>',
    'faq.more': 'لم تجد ما تبحث عنه؟ <a class="link" href="#contact">تواصل معي</a>.',
    'faq.1.q': 'ما نوع الأدوار التي تبحث عنها؟',
    'faq.1.a': 'أدوار هندسة الجوال على المستوى الأول أو القيادي، حيث أتولّى البنية والتسليم. كما أنني منفتح على عقود عمل محدّدة النطاق لمنتجات Flutter.',
    'faq.2.q': 'هل أنت منفتح على الانتقال؟',
    'faq.2.a': 'نعم. أقيم حاليًا في الرياض بالمملكة العربية السعودية، ومنفتح على الانتقال من أجل الفرصة المناسبة، وكذلك على العمل عن بُعد أو بنظام هجين.',
    'faq.3.q': 'هل تعمل على جانب الجوال فقط؟',
    'faq.3.a': 'Flutter هو تخصّصي الأساسي، لكنني أصمّم وأبني بانتظام واجهات Laravel البرمجية خلف تطبيقاتي: المصادقة، والصلاحيات، والطوابير، والأحداث اللحظية، وتسوية المدفوعات.',
    'faq.4.q': 'ما أسلوب إدارة الحالة الذي تفضّله؟',
    'faq.4.a': 'Riverpod هو خياري الافتراضي للمشاريع الجديدة. وأعمل بالكفاءة نفسها مع Bloc/Cubit وProvider وGetX، وأختار ما يناسب الفريق وقاعدة الشيفرة.',
    'faq.5.q': 'هل يمكنك بناء تطبيقات لمستخدمين يتحدثون العربية؟',
    'faq.5.a': 'نعم. أطلقت توطينًا كاملًا بالعربية والإنجليزية في التطبيقات والواجهات البرمجية، بما في ذلك تخطيطات من اليمين إلى اليسار وردود تراعي لغة المستخدم للسوق السعودي.',

    /* ---------- CTA ---------- */
    'cta.eyebrow': 'لنبنِ معًا',
    'cta.title': 'لديك فكرة منتج؟<br><em class="accent">لنُطلقها معًا.</em>',
    'cta.lead': 'تبحث عن مطوّر Flutter أول، أو تحتاج إلى من يصمّم بنية تطبيقك القادم؟ عادةً ما أرد خلال يوم واحد.',

    /* ---------- Footer ---------- */
    'footer.top': 'العودة إلى الأعلى',
    'footer.about': 'مطوّر Flutter أول ومهندس تطبيقات جوال، مقيم في الرياض.',
    'footer.label': 'روابط التذييل',
    'footer.navigate': 'تصفّح',
    'footer.connect': 'تواصل',
    'footer.email': 'البريد الإلكتروني',
    'footer.word': 'سليمان<span class="accent">.</span>',
    'footer.rights': 'سليمان أبرار. جميع الحقوق محفوظة.',
    'footer.toTop': 'العودة للأعلى ↑',
  };

  // English strings used only by scripts (the HTML holds everything else)
  const EN = {
    'menu.open': 'Open menu',
    'menu.close': 'Close menu',
  };

  const TOGGLE = {
    en: { label: 'العربية', labelLang: 'ar', aria: 'التبديل إلى العربية — Switch to Arabic' },
    ar: { label: 'English', labelLang: 'en', aria: 'Switch to English — التبديل إلى الإنجليزية' },
  };

  /* ---------- Snapshot the English copy before anything changes it ---------- */
  const textEls = Array.from(document.querySelectorAll('[data-i18n]'));
  const attrEls = Array.from(document.querySelectorAll('[data-i18n-attr]'));
  const original = new Map();
  textEls.forEach(el => original.set(el, el.innerHTML));

  const parseAttrs = el => el.dataset.i18nAttr.split(';').map(pair => {
    const [attr, key] = pair.split(':').map(s => s.trim());
    return { attr, key };
  }).filter(p => p.attr && p.key);

  const originalAttrs = new Map();
  attrEls.forEach(el => {
    const values = {};
    parseAttrs(el).forEach(({ attr }) => { values[attr] = el.getAttribute(attr); });
    originalAttrs.set(el, values);
  });

  let current = html.lang === 'ar' ? 'ar' : 'en';

  const t = (key, fallback) => {
    if (current === 'ar' && key in AR) return AR[key];
    return key in EN ? EN[key] : (fallback !== undefined ? fallback : key);
  };

  const apply = lang => {
    const ar = lang === 'ar';
    html.lang = ar ? 'ar' : 'en';
    html.dir = ar ? 'rtl' : 'ltr';

    textEls.forEach(el => {
      const key = el.dataset.i18n;
      const next = ar && key in AR ? AR[key] : original.get(el);
      if (el.innerHTML !== next) el.innerHTML = next;
    });

    attrEls.forEach(el => {
      const base = originalAttrs.get(el);
      parseAttrs(el).forEach(({ attr, key }) => {
        el.setAttribute(attr, ar && key in AR ? AR[key] : base[attr]);
      });
    });

    const toggle = document.querySelector('[data-lang-toggle]');
    if (toggle) {
      const cfg = TOGGLE[lang];
      const label = toggle.querySelector('[data-lang-toggle-label]') || toggle;
      label.textContent = cfg.label;
      label.setAttribute('lang', cfg.labelLang);
      toggle.setAttribute('aria-label', cfg.aria);
    }
  };

  const setLang = (lang, { persist = true } = {}) => {
    lang = lang === 'ar' ? 'ar' : 'en';
    const changed = lang !== current;
    current = lang;
    apply(lang);
    if (persist) { try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode */ } }
    html.classList.remove('i18n-pending');
    if (changed) document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  };

  window.i18n = { t, setLang, get lang() { return current; } };

  // Initial render: the inline <head> script already picked the language.
  apply(current);
  html.classList.remove('i18n-pending');

  const toggle = document.querySelector('[data-lang-toggle]');
  if (toggle) toggle.addEventListener('click', () => setLang(current === 'ar' ? 'en' : 'ar'));
})();
