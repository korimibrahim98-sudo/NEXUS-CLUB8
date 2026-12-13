/* =========================================================
   NEXUS EVENTS PAGE
   Arabic Events Content
   Technical Terms: English
========================================================= */

"use strict";

/* =========================================================
   EVENTS DATA
========================================================= */

const eventsData = [
    {
        id: "welcome",
        title: "يوم استقبال وتعريف NEXUS",
        category: "community",
        categoryName: "أنشطة مجتمعية",
        date: "2027-01-15",
        time: "10:00 صباحًا",
        location: "الحرم الجامعي",
        duration: "4 ساعات",
        level: "جميع المستويات",
        description:
            "يوم تعريفي يهدف إلى تقديم NEXUS للطلاب الجدد، والتعريف بفكرة النادي وأقسامه ومجالاته والأنشطة التي يمكن للطلاب المشاركة فيها. يتضمن اليوم لقاءات تعارف وأنشطة جماعية وجولة تعريفية.",
        objective:
            "مساعدة الطلاب على التعرف على مجتمع NEXUS واكتشاف المجالات التي تناسب اهتماماتهم، وتشجيعهم على التعاون والمشاركة في الأنشطة الطلابية.",
        agenda: [
            "استقبال الطلاب والتسجيل التعريفي.",
            "عرض تقديمي عن فكرة NEXUS وأهدافه.",
            "التعريف بالأقسام والمجالات التقنية والإبداعية.",
            "أنشطة تعارف وتكوين فرق صغيرة.",
            "جلسة أسئلة ونقاش مفتوح.",
            "عرض خطة الأنشطة والفعاليات المقترحة."
        ],
        outcomes: [
            "التعرف على أقسام NEXUS ومجالاته.",
            "اكتشاف اهتمامات ومجالات جديدة.",
            "التواصل مع طلاب لديهم اهتمامات مشتركة.",
            "فهم طرق المشاركة في الأنشطة والمشروعات."
        ],
        highlights: [
            "عرض تعريفي تفاعلي.",
            "أنشطة جماعية للتعارف.",
            "التعرف على أعضاء الفرق المختلفة.",
            "فرصة لاستكشاف مجالات النادي."
        ],
        audience: "الطلاب الجدد والطلاب المهتمون بالأنشطة التقنية والإبداعية.",
        requirements: "لا توجد متطلبات أو خبرة سابقة."
    },

    {
        id: "website",
        title: "ابنِ موقعك الإلكتروني الأول",
        category: "workshop",
        categoryName: "ورش العمل",
        date: "2027-01-25",
        time: "11:00 صباحًا",
        location: "معمل الحاسب",
        duration: "3 ساعات",
        level: "مبتدئ",
        description:
            "ورشة عملية تقدم للطلاب أساسيات تطوير مواقع الويب. سيتعرف المشاركون على HTML لبناء هيكل الصفحة، وCSS لتنسيق التصميم، وJavaScript لإضافة التفاعل.",
        objective:
            "تقديم تجربة عملية للمبتدئين تساعدهم على فهم طريقة بناء موقع ويب بسيط من البداية، والتعرف على العلاقة بين HTML وCSS وJavaScript.",
        agenda: [
            "مقدمة عن Web Development.",
            "التعرف على HTML والعناصر الأساسية.",
            "إنشاء هيكل صفحة ويب.",
            "تنسيق الصفحة باستخدام CSS.",
            "إضافة تفاعلات بسيطة باستخدام JavaScript.",
            "تنفيذ صفحة شخصية بسيطة خلال الورشة."
        ],
        outcomes: [
            "فهم أساسيات HTML.",
            "التعرف على CSS وطرق تنسيق الصفحات.",
            "فهم دور JavaScript في التفاعل.",
            "إنشاء صفحة ويب بسيطة.",
            "معرفة الخطوات التالية لتعلم Front-End Development."
        ],
        highlights: [
            "تطبيق عملي مباشر.",
            "بناء صفحة ويب خلال الورشة.",
            "التعرف على أدوات تطوير الويب.",
            "مناسبة للمبتدئين."
        ],
        audience: "الطلاب المهتمون بتطوير الويب، خصوصًا المبتدئين.",
        requirements: "يفضل إحضار Laptop مثبت عليه VS Code ومتصفح حديث."
    },

    {
        id: "ai",
        title: "الذكاء الاصطناعي للجميع",
        category: "workshop",
        categoryName: "ورش العمل",
        date: "2027-02-05",
        time: "12:00 ظهرًا",
        location: "قاعة المحاضرات",
        duration: "3 ساعات",
        level: "مبتدئ",
        description:
            "ورشة تعريفية تستكشف عالم Artificial Intelligence وتوضح المفاهيم الأساسية وراء AI وMachine Learning، مع أمثلة عملية على استخدامات الذكاء الاصطناعي في التعليم والحياة اليومية والتكنولوجيا.",
        objective:
            "تبسيط مفاهيم الذكاء الاصطناعي للطلاب ومساعدتهم على فهم إمكانياته واستخداماته المختلفة، مع توضيح أهمية الاستخدام المسؤول للأدوات الذكية.",
        agenda: [
            "ما هو Artificial Intelligence؟",
            "الفرق بين AI وMachine Learning.",
            "أمثلة على استخدام AI في الحياة اليومية.",
            "التعرف على Generative AI.",
            "مناقشة استخدام AI في التعليم والبحث.",
            "تجربة تطبيقات AI في مهام تعليمية بسيطة."
        ],
        outcomes: [
            "فهم المفاهيم الأساسية للذكاء الاصطناعي.",
            "التعرف على تطبيقات AI المختلفة.",
            "فهم دور Machine Learning.",
            "التعامل الواعي والمسؤول مع أدوات AI.",
            "اكتشاف مجالات يمكن التخصص فيها مستقبلًا."
        ],
        highlights: [
            "أمثلة من الحياة اليومية.",
            "تجارب تفاعلية.",
            "مناقشات جماعية.",
            "مقدمة مناسبة للمبتدئين."
        ],
        audience: "جميع الطلاب المهتمين بالتكنولوجيا والذكاء الاصطناعي.",
        requirements: "لا يشترط وجود خبرة برمجية سابقة."
    },

    {
        id: "robotics",
        title: "مختبر بناء الروبوتات",
        category: "workshop",
        categoryName: "ورش العمل",
        date: "2027-02-15",
        time: "10:00 صباحًا",
        location: "معمل Robotics",
        duration: "4 ساعات",
        level: "مبتدئ إلى متوسط",
        description:
            "تجربة تطبيقية للتعرف على عالم Robotics، بداية من مكونات الروبوتات الأساسية وحتى فهم طريقة عمل Sensors وMotors وأنظمة التحكم، مع نشاط جماعي لتصميم نموذج روبوت بسيط.",
        objective:
            "ربط المفاهيم النظرية بالتطبيق العملي، وإظهار كيفية دمج Hardware وSoftware لبناء أنظمة روبوتية.",
        agenda: [
            "مقدمة عن Robotics واستخداماته.",
            "التعرف على مكونات الروبوت.",
            "شرح Sensors وMotors.",
            "مقدمة عن Microcontrollers.",
            "تجربة بناء نموذج روبوت تعليمي.",
            "عرض النماذج ومناقشة النتائج."
        ],
        outcomes: [
            "التعرف على المكونات الأساسية للروبوت.",
            "فهم دور Sensors وMotors.",
            "التعرف على مبادئ التحكم.",
            "فهم العلاقة بين Hardware وSoftware.",
            "اكتساب تجربة عمل جماعي."
        ],
        highlights: [
            "تجربة عملية للروبوتات.",
            "نماذج تعليمية.",
            "تحديات جماعية.",
            "التعرف على تطبيقات Robotics."
        ],
        audience: "الطلاب المهتمون بالهندسة والتكنولوجيا والروبوتات.",
        requirements: "يفضل وجود اهتمام بالإلكترونيات أو البرمجة، ولا يشترط مستوى متقدم."
    },

    {
        id: "codearena",
        title: "NEXUS Code Arena",
        category: "competition",
        categoryName: "المسابقات",
        date: "2027-02-25",
        time: "11:00 صباحًا",
        location: "معمل الحاسب",
        duration: "3 ساعات",
        level: "متوسط",
        description:
            "مسابقة Programming تعتمد على حل مجموعة من المشكلات البرمجية باستخدام التفكير المنطقي وتحليل المشكلات. يعمل المشاركون بشكل فردي أو ضمن فرق صغيرة في أجواء تنافسية تعليمية.",
        objective:
            "تشجيع الطلاب على تطوير مهارات Problem Solving والتفكير المنطقي، وتحسين قدرتهم على تحليل المشكلات والوصول إلى حلول برمجية.",
        agenda: [
            "شرح قواعد المسابقة ونظام التقييم.",
            "تقسيم المشاركين إلى فرق.",
            "عرض مجموعة من التحديات البرمجية.",
            "بدء مرحلة حل المشكلات.",
            "مراجعة الحلول ومناقشة الأفكار.",
            "إعلان النتائج وتكريم المشاركين."
        ],
        outcomes: [
            "تحسين مهارات Problem Solving.",
            "التدرب على التفكير المنطقي.",
            "تطوير مهارات Programming.",
            "التعاون وتبادل الأفكار.",
            "التعامل مع التحديات تحت ضغط الوقت بشكل إيجابي."
        ],
        highlights: [
            "تحديات برمجية متنوعة.",
            "منافسة تعليمية.",
            "عمل جماعي.",
            "مناقشة الحلول بعد المسابقة."
        ],
        audience: "طلاب البرمجة وعلوم الحاسب والطلاب المهتمون بالتحديات التقنية.",
        requirements: "معرفة أساسية بلغة Programming واحدة على الأقل."
    },

    {
        id: "uiux",
        title: "UI/UX Design Jam",
        category: "competition",
        categoryName: "المسابقات",
        date: "2027-03-05",
        time: "12:00 ظهرًا",
        location: "قاعة الابتكار",
        duration: "4 ساعات",
        level: "مبتدئ إلى متوسط",
        description:
            "تحدٍ إبداعي في مجال UI/UX Design، يعمل خلاله المشاركون على تصور واجهة تطبيق أو موقع ويب، مع التركيز على تجربة المستخدم وتنظيم المحتوى وسهولة الاستخدام.",
        objective:
            "تعريف الطلاب بمبادئ تصميم واجهات المستخدم وتجربة المستخدم، وتشجيعهم على تحويل الأفكار إلى نماذج تصميم قابلة للعرض والمناقشة.",
        agenda: [
            "مقدمة عن UI وUX.",
            "شرح مبادئ User Experience.",
            "تحليل مشكلة يواجهها المستخدم.",
            "رسم User Flow مبدئي.",
            "تصميم Wireframe.",
            "إنشاء Prototype باستخدام Figma.",
            "عرض التصميمات ومناقشتها."
        ],
        outcomes: [
            "فهم الفرق بين UI وUX.",
            "التعرف على User Flow.",
            "إنشاء Wireframe.",
            "التعرف على Figma.",
            "تحسين مهارات عرض الأفكار التصميمية."
        ],
        highlights: [
            "تحدٍ تصميمي.",
            "استخدام Figma.",
            "مراجعة جماعية للتصميمات.",
            "أفكار وحلول متنوعة."
        ],
        audience: "الطلاب المهتمون بالتصميم والتطبيقات وتجربة المستخدم.",
        requirements: "يفضل إحضار Laptop، ولا يشترط أن تكون مصممًا محترفًا."
    },

    {
        id: "career",
        title: "من الجامعة إلى سوق العمل",
        category: "career",
        categoryName: "مهارات مهنية",
        date: "2027-03-15",
        time: "01:00 ظهرًا",
        location: "قاعة المؤتمرات",
        duration: "ساعتان",
        level: "جميع المستويات",
        description:
            "لقاء يركز على الاستعداد للحياة المهنية، ويوضح للطلاب أهمية بناء Portfolio مناسب، وكتابة CV واضح، والتعرف على المهارات التي تساعدهم في بداية مسيرتهم المهنية.",
        objective:
            "مساعدة الطلاب على فهم الخطوات العملية التي يمكن البدء بها أثناء الدراسة للاستعداد للتدريب وفرص العمل المستقبلية.",
        agenda: [
            "مقدمة عن الاستعداد المهني.",
            "كيفية إعداد CV.",
            "أهمية Portfolio والمشروعات العملية.",
            "التعرف على LinkedIn.",
            "مهارات التواصل والعمل الجماعي.",
            "نصائح للاستعداد للمقابلات."
        ],
        outcomes: [
            "فهم مكونات CV.",
            "معرفة أهمية Portfolio.",
            "التعرف على LinkedIn.",
            "تحسين مهارات التواصل.",
            "وضع خطوات أولية للتطوير المهني."
        ],
        highlights: [
            "نصائح عملية للطلاب.",
            "أمثلة على Portfolio.",
            "مناقشة المهارات المطلوبة.",
            "جلسة أسئلة وأجوبة."
        ],
        audience: "طلاب الجامعات الراغبون في الاستعداد للتدريب والعمل.",
        requirements: "لا توجد متطلبات مسبقة."
    },

    {
        id: "startup",
        title: "من الفكرة إلى Startup",
        category: "competition",
        categoryName: "المسابقات",
        date: "2027-03-25",
        time: "10:00 صباحًا",
        location: "قاعة الابتكار",
        duration: "5 ساعات",
        level: "جميع المستويات",
        description:
            "تحدٍ جماعي يساعد الطلاب على تحويل فكرة أولية إلى تصور لمشروع ناشئ. يتعاون المشاركون على تحديد المشكلة والجمهور المستهدف والحل المقترح، ثم تقديم Pitch مختصر للفكرة.",
        objective:
            "تنمية التفكير الإبداعي وريادة الأعمال ومهارات تقديم الأفكار، وتشجيع الطلاب على التفكير في حلول عملية للمشكلات اليومية.",
        agenda: [
            "مقدمة عن Entrepreneurship.",
            "اختيار مشكلة يمكن العمل على حلها.",
            "تحديد Target Audience.",
            "تطوير Value Proposition.",
            "إعداد Business Model مبدئي.",
            "تحضير Pitch Presentation.",
            "عرض الأفكار ومناقشتها."
        ],
        outcomes: [
            "فهم أساسيات ريادة الأعمال.",
            "التعرف على طرق تحليل المشكلات.",
            "تحديد الجمهور المستهدف.",
            "تنظيم فكرة المشروع.",
            "تحسين مهارات Presentation."
        ],
        highlights: [
            "تكوين فرق متعددة التخصصات.",
            "تطوير أفكار جديدة.",
            "تقديم Pitch.",
            "الحصول على Feedback."
        ],
        audience: "الطلاب المهتمون بالابتكار وريادة الأعمال وتطوير الأفكار.",
        requirements: "الرغبة في المشاركة والتعاون، ولا يشترط وجود مشروع سابق."
    },

    {
        id: "demoday",
        title: "NEXUS Project Demo Day",
        category: "showcase",
        categoryName: "معارض المشروعات",
        date: "2027-04-05",
        time: "11:00 صباحًا",
        location: "قاعة المعارض",
        duration: "4 ساعات",
        level: "جميع المستويات",
        description:
            "يوم مخصص لعرض مشروعات الطلاب وأفكارهم التقنية والإبداعية. يستطيع المشاركون تقديم تطبيقات ومواقع ويب ونماذج Robotics وتصميمات ومشروعات بحثية، مع شرح فكرة المشروع والتحديات التي واجهتهم.",
        objective:
            "توفير مساحة تعليمية لعرض إنجازات الطلاب وتبادل الخبرات والحصول على ملاحظات تساعد على تطوير المشروعات.",
        agenda: [
            "افتتاح معرض المشروعات.",
            "تجهيز أركان العرض.",
            "عرض مشروعات Software Development.",
            "عرض نماذج Robotics وHardware.",
            "تقديم التصميمات والمشروعات الإبداعية.",
            "جلسات Feedback ومناقشة المشروعات.",
            "ختام اليوم وتقدير المشاركين."
        ],
        outcomes: [
            "اكتساب خبرة عرض المشروعات.",
            "تحسين مهارات Presentation.",
            "الحصول على Feedback.",
            "التعرف على مشروعات طلاب آخرين.",
            "تطوير مهارات التواصل والعمل الجماعي."
        ],
        highlights: [
            "معرض متنوع للمشروعات.",
            "عروض مباشرة.",
            "تبادل الخبرات.",
            "مناقشة الأفكار والحلول."
        ],
        audience: "الطلاب الذين لديهم مشروعات أو أفكار يرغبون في عرضها.",
        requirements: "يفضل تجهيز نموذج أو عرض تقديمي يوضح فكرة المشروع."
    },

    {
        id: "media",
        title: "Creative Media Bootcamp",
        category: "workshop",
        categoryName: "ورش العمل",
        date: "2027-04-15",
        time: "10:00 صباحًا",
        location: "معمل الوسائط المتعددة",
        duration: "4 ساعات",
        level: "مبتدئ",
        description:
            "برنامج تدريبي تمهيدي يستكشف صناعة المحتوى الرقمي، من كتابة الأفكار والتخطيط إلى أساسيات التصميم والتصوير والمونتاج، مع تنفيذ نموذج محتوى بسيط.",
        objective:
            "مساعدة الطلاب على فهم مراحل صناعة المحتوى وتطوير مهارات التواصل البصري والتعبير عن الأفكار بطرق إبداعية.",
        agenda: [
            "مقدمة عن Digital Media.",
            "اختيار فكرة المحتوى والجمهور.",
            "أساسيات Visual Design.",
            "مقدمة عن التصوير والإضاءة.",
            "التعرف على Video Editing.",
            "تنفيذ نموذج محتوى قصير.",
            "عرض الأعمال ومناقشتها."
        ],
        outcomes: [
            "فهم مراحل صناعة المحتوى.",
            "التعرف على مبادئ التصميم البصري.",
            "اكتساب معرفة أولية بالمونتاج.",
            "تنظيم الأفكار قبل الإنتاج.",
            "إنشاء نموذج محتوى بسيط."
        ],
        highlights: [
            "تجارب إبداعية.",
            "أنشطة عملية.",
            "أمثلة على المحتوى الرقمي.",
            "عرض الأعمال."
        ],
        audience: "الطلاب المهتمون بالإعلام الرقمي والتصميم وصناعة المحتوى.",
        requirements: "لا توجد خبرة سابقة مطلوبة."
    },

    {
        id: "leadership",
        title: "القيادة والعمل الجماعي",
        category: "career",
        categoryName: "مهارات مهنية",
        date: "2027-04-25",
        time: "12:00 ظهرًا",
        location: "قاعة الأنشطة",
        duration: "3 ساعات",
        level: "جميع المستويات",
        description:
            "لقاء تفاعلي حول Teamwork وLeadership وCommunication، يتعرف فيه الطلاب على كيفية توزيع الأدوار وإدارة الوقت والتعامل مع اختلاف وجهات النظر داخل الفرق.",
        objective:
            "تطوير المهارات الشخصية التي تساعد الطلاب على العمل بفاعلية ضمن فرق متعددة التخصصات وتنظيم المشروعات والأنشطة.",
        agenda: [
            "مقدمة عن Teamwork.",
            "صفات الفريق الفعال.",
            "توزيع الأدوار والمسؤوليات.",
            "مهارات Communication.",
            "إدارة الوقت والمهام.",
            "أنشطة جماعية لحل المشكلات.",
            "مناقشة المواقف والتجارب."
        ],
        outcomes: [
            "تحسين مهارات التواصل.",
            "فهم أهمية توزيع الأدوار.",
            "التعرف على أساليب Leadership.",
            "التعامل مع اختلاف الآراء.",
            "تنظيم العمل الجماعي."
        ],
        highlights: [
            "أنشطة تفاعلية.",
            "مواقف عملية.",
            "نقاشات جماعية.",
            "تجارب تعاون."
        ],
        audience: "جميع الطلاب، خصوصًا المهتمين بالمشاركة في الفرق والمشروعات.",
        requirements: "لا توجد متطلبات مسبقة."
    },

    {
        id: "techfest",
        title: "مهرجان NEXUS للتكنولوجيا 2027",
        category: "showcase",
        categoryName: "معارض المشروعات",
        date: "2027-05-05",
        time: "10:00 صباحًا",
        location: "الحرم الجامعي",
        duration: "يوم كامل",
        level: "جميع المستويات",
        description:
            "مهرجان تقني شامل يجمع بين التكنولوجيا والإبداع والتعلم. يضم عروضًا للمشروعات الطلابية وورشًا تعريفية وتحديات Programming وتجارب Robotics ومناقشات حول AI، بالإضافة إلى أنشطة تفاعلية تتيح للطلاب استكشاف مجالات مختلفة.",
        objective:
            "تقديم تجربة جامعية تجمع مجالات NEXUS المختلفة في مساحة واحدة، وتعرض إبداعات الطلاب وتشجع على التعاون والتعلم والاستكشاف.",
        agenda: [
            "الافتتاح والتعريف بالمهرجان.",
            "جولة في معرض المشروعات الطلابية.",
            "عروض تعريفية عن AI والتقنيات الحديثة.",
            "تجارب Robotics تفاعلية.",
            "تحديات Programming.",
            "ركن UI/UX Design والإبداع الرقمي.",
            "جلسات نقاش حول مستقبل التكنولوجيا.",
            "ختام المهرجان واستعراض أبرز المشاركات."
        ],
        outcomes: [
            "اكتشاف مجالات تقنية جديدة.",
            "التعرف على مشروعات طلابية متنوعة.",
            "التواصل مع أصحاب الاهتمامات المشتركة.",
            "اكتساب أفكار لمشروعات مستقبلية.",
            "فهم العلاقة بين التخصصات التقنية المختلفة."
        ],
        highlights: [
            "معرض مشروعات.",
            "عروض Robotics.",
            "تحديات Programming.",
            "مناقشات AI.",
            "أنشطة إبداعية وتفاعلية."
        ],
        audience: "جميع الطلاب المهتمين بالتكنولوجيا والإبداع والابتكار.",
        requirements: "لا توجد متطلبات للحضور العام. وقد تختلف متطلبات المشاركة في الأنشطة الداخلية."
    }
];


/* =========================================================
   DOM ELEMENTS
========================================================= */

const eventsGrid = document.getElementById("eventsGrid");
const eventSearch = document.getElementById("eventSearch");
const eventFilters = document.getElementById("eventFilters");
const eventsEmpty = document.getElementById("eventsEmpty");
const eventsResultsCount = document.getElementById("eventsResultsCount");
const resetEventFilters = document.getElementById("resetEventFilters");

const eventModal = document.getElementById("eventModal");

let activeCategory = "all";
let searchValue = "";


/* =========================================================
   HELPER FUNCTIONS
========================================================= */

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}


function formatEventDate(dateString) {
    const date = new Date(dateString + "T12:00:00");

    return new Intl.DateTimeFormat("ar-EG", {
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(date);
}


function getCategoryIcon(category) {
    const icons = {
        workshop: "⌘",
        competition: "♜",
        talk: "◉",
        showcase: "◇",
        community: "◎",
        career: "✧"
    };

    return icons[category] || "✦";
}


/* =========================================================
   RENDER EVENT CARDS
========================================================= */

function renderEvents(events) {
    if (!eventsGrid) return;

    if (events.length === 0) {
        eventsGrid.innerHTML = "";

        if (eventsEmpty) {
            eventsEmpty.hidden = false;
        }

        if (eventsResultsCount) {
            eventsResultsCount.textContent = "لا توجد نتائج";
        }

        return;
    }

    if (eventsEmpty) {
        eventsEmpty.hidden = true;
    }

    if (eventsResultsCount) {
        eventsResultsCount.textContent =
            `تم العثور على ${events.length} فعالية`;
    }

    eventsGrid.innerHTML = events.map((event, index) => {
        const safeTitle = escapeHTML(event.title);
        const safeDescription = escapeHTML(event.description);
        const safeCategory = escapeHTML(event.categoryName);
        const safeDate = escapeHTML(formatEventDate(event.date));
        const safeTime = escapeHTML(event.time);
        const safeLocation = escapeHTML(event.location);
        const safeDuration = escapeHTML(event.duration);
        const safeLevel = escapeHTML(event.level);

        return `
            <article class="event-card" style="--card-index:${index}">

                <div class="event-card-visual category-${escapeHTML(event.category)}">
                    <span class="event-card-visual-icon">
                        ${getCategoryIcon(event.category)}
                    </span>

                    <span class="event-card-category">
                        ${safeCategory}
                    </span>

                    <span class="event-card-number">
                        ${String(index + 1).padStart(2, "0")}
                    </span>

                    <div class="event-visual-decoration"></div>
                </div>

                <div class="event-card-content">

                    <div class="event-card-meta">
                        <span>▦ ${safeDate}</span>
                        <span class="event-status status-planned">مقترحة</span>
                    </div>

                    <h3>${safeTitle}</h3>

                    <p>${safeDescription}</p>

                    <div class="event-card-details">
                        <span>◷ ${safeTime}</span>
                        <span>⌖ ${safeLocation}</span>
                    </div>

                    <div class="event-card-footer">
                        <span class="event-level">${safeLevel}</span>

                        <button
                            class="event-details-btn"
                            type="button"
                            data-event-id="${escapeHTML(event.id)}"
                            aria-label="عرض تفاصيل ${safeTitle}">
                            التفاصيل <span>↗</span>
                        </button>
                    </div>

                </div>
            </article>
        `;
    }).join("");
}


/* =========================================================
   SEARCH AND FILTER
========================================================= */

function filterEvents() {
    let filteredEvents = [...eventsData];

    if (activeCategory !== "all") {
        filteredEvents = filteredEvents.filter(event => {
            return event.category === activeCategory;
        });
    }

    if (searchValue.trim() !== "") {
        const query = searchValue.trim().toLowerCase();

        filteredEvents = filteredEvents.filter(event => {
            const searchableContent = [
                event.title,
                event.categoryName,
                event.description,
                event.objective,
                event.audience,
                event.location,
                event.level,
                ...event.agenda,
                ...event.highlights
            ].join(" ").toLowerCase();

            return searchableContent.includes(query);
        });
    }

    renderEvents(filteredEvents);
}


if (eventSearch) {
    eventSearch.addEventListener("input", function () {
        searchValue = this.value;
        filterEvents();
    });
}


if (eventFilters) {
    eventFilters.addEventListener("click", function (event) {
        const filterButton = event.target.closest("[data-filter]");

        if (!filterButton) return;

        activeCategory = filterButton.dataset.filter;

        eventFilters.querySelectorAll("[data-filter]").forEach(button => {
            button.classList.remove("active");
        });

        filterButton.classList.add("active");

        filterEvents();
    });
}


/* =========================================================
   CATEGORY SHORTCUTS
========================================================= */

document.querySelectorAll("[data-category-link]").forEach(link => {
    link.addEventListener("click", function () {
        const category = this.dataset.categoryLink;

        activeCategory = category;

        if (eventFilters) {
            eventFilters.querySelectorAll("[data-filter]").forEach(button => {
                button.classList.toggle(
                    "active",
                    button.dataset.filter === category
                );
            });
        }

        if (eventSearch) {
            eventSearch.value = "";
            searchValue = "";
        }

        filterEvents();
    });
});


/* =========================================================
   RESET FILTERS
========================================================= */

function resetFilters() {
    activeCategory = "all";
    searchValue = "";

    if (eventSearch) {
        eventSearch.value = "";
    }

    if (eventFilters) {
        eventFilters.querySelectorAll("[data-filter]").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.filter === "all"
            );
        });
    }

    filterEvents();
}


if (resetEventFilters) {
    resetEventFilters.addEventListener("click", resetFilters);
}


/* =========================================================
   EVENT MODAL
========================================================= */

function setModalText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value || "غير محدد";
    }
}


function renderList(id, items) {
    const element = document.getElementById(id);

    if (!element) return;

    element.innerHTML = (items || []).map(item => {
        return `<li>${escapeHTML(item)}</li>`;
    }).join("");
}


function openEventModal(eventId) {
    const event = eventsData.find(item => item.id === eventId);

    if (!event || !eventModal) return;

    setModalText("modalEventCategory", event.categoryName);
    setModalText("modalEventTitle", event.title);
    setModalText("modalEventDescription", event.description);
    setModalText("modalEventObjective", event.objective);

    setModalText(
        "modalEventAudience",
        event.audience
    );

    setModalText(
        "modalEventRequirements",
        event.requirements
    );

    renderList("modalEventAgenda", event.agenda);
    renderList("modalEventOutcomes", event.outcomes);
    renderList("modalEventHighlights", event.highlights);

    const meta = document.getElementById("modalEventMeta");

    if (meta) {
        meta.innerHTML = `
            <span>▦ ${escapeHTML(formatEventDate(event.date))}</span>
            <span>◷ ${escapeHTML(event.time)}</span>
            <span>⌖ ${escapeHTML(event.location)}</span>
            <span>⏱ ${escapeHTML(event.duration)}</span>
            <span>✧ ${escapeHTML(event.level)}</span>
        `;
    }

    eventModal.classList.add("active");
    eventModal.setAttribute("aria-hidden", "false");

    document.body.classList.add("event-modal-open");

    const modalContent = eventModal.querySelector(".event-modal-content");

    if (modalContent) {
        modalContent.scrollTop = 0;
    }

    const closeButton = eventModal.querySelector(".event-modal-close");

    if (closeButton) {
        closeButton.focus();
    }
}


function closeEventModal() {
    if (!eventModal) return;

    eventModal.classList.remove("active");
    eventModal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("event-modal-open");
}


/* =========================================================
   EVENT CARD CLICK HANDLER
========================================================= */

if (eventsGrid) {
    eventsGrid.addEventListener("click", function (event) {
        const detailsButton = event.target.closest("[data-event-id]");

        if (!detailsButton) return;

        openEventModal(detailsButton.dataset.eventId);
    });
}


/* =========================================================
   FEATURED EVENT
========================================================= */

document.querySelectorAll("[data-event-details]").forEach(button => {
    button.addEventListener("click", function () {
        openEventModal(this.dataset.eventDetails);
    });
});


/* =========================================================
   CLOSE MODAL
========================================================= */

if (eventModal) {
    eventModal.querySelectorAll("[data-close-modal]").forEach(element => {
        element.addEventListener("click", closeEventModal);
    });
}


document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && eventModal &&
        eventModal.classList.contains("active")) {
        closeEventModal();
    }
});


/* =========================================================
   INITIALIZE EVENTS PAGE
========================================================= */

document.addEventListener("DOMContentLoaded", function () {
    renderEvents(eventsData);
});


/* =========================================================
   END OF NEXUS EVENTS SCRIPT
========================================================= */