
/* =================================
   NEXUS BLOG - ARTICLES & FILTERS
================================= */

document.addEventListener("DOMContentLoaded", () => {
  const articles = [
    {
      id: 1,
      category: "technology",
      categoryName: "تكنولوجيا",
      icon: "🤖",
      color: "linear-gradient(135deg,#123b55,#176e82)",
      title: "الذكاء الاصطناعي: إزاي بيغير مستقبل العالم؟",
      description: "تعرف على مفهوم Artificial Intelligence واستخداماته في حياتنا اليومية ومجالات العمل.",
      readTime: "5 دقائق",
      intro: "الذكاء الاصطناعي بقى جزء من حياتنا اليومية، من تطبيقات الموبايل لحد الأنظمة الطبية والسيارات الذكية. لكن إيه هو بالضبط؟",
      sections: [
        {
          heading: "يعني إيه Artificial Intelligence؟",
          text: "الذكاء الاصطناعي هو مجال من علوم الكمبيوتر بيهتم بتطوير أنظمة تقدر تنفذ مهام عادةً بتحتاج قدرات بشرية، زي تحليل البيانات، فهم اللغة، والتعرف على الصور."
        },
        {
          heading: "أهم استخداماته",
          list: [
            "التعليم: منصات بتساعد الطلاب على فهم الموضوعات والتدريب.",
            "الطب: تحليل الصور والبيانات لمساعدة المتخصصين.",
            "الصناعة: تحسين عمليات الإنتاج ومراقبة الجودة.",
            "التطبيقات اليومية: البحث الذكي والمساعدات الرقمية."
          ]
        },
        {
          heading: "إزاي تبدأ تتعلمه؟",
          text: "ابدأ بأساسيات Python والرياضيات والإحصاء، وبعدها اتعرف على Machine Learning وData Analysis. حاول تطبق كل مفهوم في مشروع صغير."
        },
        {
          heading: "نصيحة NEXUS",
          text: "استخدم أدوات الذكاء الاصطناعي كمساعد للتعلم، مش بديل عن فهمك وتفكيرك. راجع المعلومات المهمة من مصادر موثوقة."
        }
      ]
    },
    {
      id: 2,
      category: "technology",
      categoryName: "تكنولوجيا",
      icon: "💻",
      color: "linear-gradient(135deg,#202c65,#5540a0)",
      title: "البرمجة من الصفر: تختار أول لغة إزاي؟",
      description: "دليل مبسط يساعدك تفهم أشهر لغات البرمجة وتختار نقطة البداية المناسبة.",
      readTime: "6 دقائق",
      intro: "أول خطوة في تعلم البرمجة مش إنك تتعلم لغات كتير، لكن إنك تفهم الأساسيات وتختار مسار يناسب هدفك.",
      sections: [
        {
          heading: "يعني إيه Programming؟",
          text: "البرمجة هي كتابة تعليمات للكمبيوتر عشان ينفذ مهام معينة. المبرمج بيحل مشكلة، ويقسمها لخطوات، وبعدها يكتب الحل بلغة يفهمها الكمبيوتر."
        },
        {
          heading: "أشهر لغات البرمجة",
          list: [
            "Python: مناسبة كبداية، وتستخدم في Data Science وAI والأتمتة.",
            "JavaScript: أساسية في تطوير صفحات وتطبيقات الويب.",
            "Java: تستخدم في تطبيقات وأنظمة متعددة.",
            "C++: مفيدة لفهم أساسيات البرمجة والأنظمة والأداء."
          ]
        },
        {
          heading: "خطة البداية",
          list: [
            "اتعلم Variables وData Types.",
            "افهم Conditions وLoops.",
            "اتدرب على Functions.",
            "حل مسائل بسيطة باستمرار.",
            "نفذ مشروع صغير بنفسك."
          ]
        },
        {
          heading: "نصيحة NEXUS",
          text: "متتنقلش بين لغات كتير في نفس الوقت. اختار لغة واحدة، وركز على حل المشكلات والتطبيق العملي."
        }
      ]
    },
    {
      id: 3,
      category: "technology",
      categoryName: "تكنولوجيا",
      icon: "🛡️",
      color: "linear-gradient(135deg,#183d3a,#147b71)",
      title: "الأمن السيبراني: إزاي نحمي بياناتنا؟",
      description: "مقدمة عن Cybersecurity وأهمية حماية الحسابات والمعلومات الشخصية.",
      readTime: "5 دقائق",
      intro: "كل ما استخدامنا للإنترنت يزيد، بتزيد أهمية حماية بياناتنا وحساباتنا. وهنا بيظهر دور Cybersecurity.",
      sections: [
        {
          heading: "ما هو Cybersecurity؟",
          text: "الأمن السيبراني هو مجموعة من الممارسات والتقنيات اللي هدفها حماية الأجهزة والشبكات والبيانات من الوصول غير المصرح به أو إساءة الاستخدام."
        },
        {
          heading: "مصطلحات لازم تعرفها",
          list: [
            "Phishing: رسائل أو صفحات بتحاول تخدع المستخدم للحصول على بياناته.",
            "Encryption: تحويل البيانات لصيغة لا يمكن قراءتها بسهولة دون مفتاح مناسب.",
            "Firewall: نظام بيراقب حركة الاتصال وفق قواعد محددة.",
            "Malware: برامج ضارة ممكن تسبب أضرار للأجهزة أو البيانات."
          ]
        },
        {
          heading: "عادات رقمية مهمة",
          list: [
            "استخدم كلمة مرور قوية ومختلفة لكل حساب.",
            "فعّل Two-Factor Authentication.",
            "متفتحش روابط مجهولة أو مرفقات مش متأكد منها.",
            "حدّث البرامج ونظام التشغيل باستمرار.",
            "راجع صلاحيات التطبيقات اللي بتستخدمها."
          ]
        },
        {
          heading: "نصيحة NEXUS",
          text: "الأمان الرقمي مسؤولية يومية. خليك واعي بالمعلومات اللي بتشاركها، وتأكد من مصدر أي رسالة أو رابط."
        }
      ]
    },
    {
      id: 4,
      category: "technology",
      categoryName: "تكنولوجيا",
      icon: "⚙️",
      color: "linear-gradient(135deg,#50331e,#a66b2f)",
      title: "عالم Robotics: الروبوت بيتحرك إزاي؟",
      description: "اكتشف المكونات الأساسية للروبوتات ودور Sensors وMotors وControllers.",
      readTime: "6 دقائق",
      intro: "الروبوت مش مجرد آلة بتتحرك؛ هو نظام بيجمع بين الإلكترونيات والبرمجة والميكانيكا عشان ينفذ مهمة محددة.",
      sections: [
        {
          heading: "المكونات الأساسية",
          list: [
            "Controller: وحدة التحكم اللي بتنفذ البرنامج وتنسق الأوامر.",
            "Sensors: مستشعرات بتجمع معلومات من البيئة المحيطة.",
            "Motors: محركات بتحول الأوامر لحركة.",
            "Power Supply: مصدر الطاقة اللازم لتشغيل المكونات."
          ]
        },
        {
          heading: "الروبوت بياخد قرار إزاي؟",
          text: "في نموذج مبسط، المستشعر بيجمع بيانات، والـ Controller يعالجها وفق البرنامج، وبعدها يرسل أوامر للمحركات أو باقي المكونات."
        },
        {
          heading: "مجالات استخدام Robotics",
          list: [
            "المصانع وخطوط الإنتاج.",
            "المساعدة في العمليات الطبية.",
            "استكشاف البيئات صعبة الوصول.",
            "التعليم والمشاريع البحثية."
          ]
        },
        {
          heading: "نصيحة NEXUS",
          text: "ابدأ بفهم المكونات الإلكترونية ومبادئ البرمجة، وبعدها ادرس تصميم الأنظمة المدمجة Embedded Systems."
        }
      ]
    },
    {
      id: 5,
      category: "technology",
      categoryName: "تكنولوجيا",
      icon: "🌐",
      color: "linear-gradient(135deg,#143d62,#236b9b)",
      title: "إزاي الإنترنت بيشتغل؟ رحلة البيانات من جهازك للعالم",
      description: "افهم فكرة Networks وServers وIP Addresses بطريقة بسيطة.",
      readTime: "5 دقائق",
      intro: "لما تفتح موقع من الموبايل، بتحصل عمليات كتير في أجزاء صغيرة من الثانية عشان توصل للصفحة المطلوبة.",
      sections: [
        {
          heading: "يعني إيه Network؟",
          text: "الشبكة هي مجموعة أجهزة متصلة ببعضها لتبادل البيانات والموارد. ممكن تكون شبكة صغيرة في البيت أو شبكة عالمية زي الإنترنت."
        },
        {
          heading: "مصطلحات أساسية",
          list: [
            "IP Address: عنوان بيساعد في تحديد الجهاز على الشبكة.",
            "DNS: نظام بيحول أسماء المواقع لعناوين IP.",
            "Server: جهاز أو نظام بيقدم خدمات وبيانات لأجهزة تانية.",
            "Router: جهاز بيوجه حركة البيانات بين الشبكات."
          ]
        },
        {
          heading: "لما تفتح موقع",
          text: "المتصفح بيطلب عنوان الموقع، وبيتم الوصول لعنوان الخادم المناسب، وبعدها يتبادل المتصفح والخادم البيانات اللازمة لعرض الصفحة."
        },
        {
          heading: "نصيحة NEXUS",
          text: "لو مهتم بالشبكات، ابدأ بمفاهيم IP وDNS وHTTP، وبعدها انتقل لفهم Network Security."
        }
      ]
    },
    {
      id: 6,
      category: "university",
      categoryName: "الحياة الجامعية",
      icon: "🎓",
      color: "linear-gradient(135deg,#3c285f,#7550a8)",
      title: "إزاي تستفيد من سنين الجامعة بأكبر شكل؟",
      description: "الجامعة مش محاضرات وامتحانات بس؛ دي فرصة للتعلم والتجربة وبناء العلاقات.",
      readTime: "4 دقائق",
      intro: "سنين الجامعة فرصة إنك تكتشف اهتماماتك، وتجرب مجالات جديدة، وتبني أساس لمستقبلك المهني.",
      sections: [
        {
          heading: "متكتفيش بالمحاضرات",
          text: "المحاضرات مهمة، لكن حاول توسع معرفتك من خلال الكتب والمصادر التعليمية والتطبيق العملي."
        },
        {
          heading: "شارك في الأنشطة الطلابية",
          list: [
            "انضم لنشاط أو فريق طلابي يناسب اهتماماتك.",
            "شارك في تنظيم الفعاليات والأنشطة.",
            "اتعلم تشتغل مع فريق مختلف عنك.",
            "جرب تقدم أفكار أو تساعد في تنفيذ مشروع."
          ]
        },
        {
          heading: "ابنِ مهاراتك",
          list: [
            "Communication: التعبير عن أفكارك بوضوح.",
            "Teamwork: التعاون وتقسيم المسؤوليات.",
            "Problem Solving: تحليل المشكلات والوصول لحلول.",
            "Presentation: عرض أفكارك بثقة وتنظيم."
          ]
        },
        {
          heading: "نصيحة NEXUS",
          text: "اختار تجربة واحدة جديدة كل فترة. مش مطلوب تعمل كل حاجة مرة واحدة؛ المهم تستفيد من كل تجربة."
        }
      ]
    },
    {
      id: 7,
      category: "university",
      categoryName: "الحياة الجامعية",
      icon: "👥",
      color: "linear-gradient(135deg,#214e4a,#277d77)",
      title: "العمل الجماعي: سر نجاح المشاريع الطلابية",
      description: "تعلم إزاي تتعامل مع فريق، وتقسم المهام، وتوصلوا لنتيجة مشتركة.",
      readTime: "4 دقائق",
      intro: "مشاريع الجامعة بتعلمك أكتر من المحتوى الدراسي؛ بتعلمك إزاي تتعاون مع أشخاص عندهم أفكار ومهارات مختلفة.",
      sections: [
        {
          heading: "قبل ما تبدأوا",
          list: [
            "حددوا هدف المشروع ومتطلباته.",
            "قسموا المشروع لمهام واضحة.",
            "اتفقوا على مواعيد تسليم داخلية.",
            "اختاروا وسيلة واحدة للتواصل ومتابعة الشغل."
          ]
        },
        {
          heading: "إزاي تتعامل مع اختلاف الآراء؟",
          text: "اسمع وجهات النظر المختلفة، وناقش الأفكار بناءً على احتياجات المشروع. الاختلاف مش مشكلة لو فيه احترام وهدف مشترك."
        },
        {
          heading: "تجنبوا الأخطاء دي",
          list: [
            "ترك كل المهام لآخر لحظة.",
            "عدم وضوح مسؤولية كل عضو.",
            "تجاهل التواصل وتحديثات العمل.",
            "عدم مراجعة المشروع قبل التسليم."
          ]
        },
        {
          heading: "نصيحة NEXUS",
          text: "الفريق الناجح مش شرط يكون أفراده متشابهين؛ المهم إن كل شخص يعرف دوره ويقدر يساهم."
        }
      ]
    },
    {
      id: 8,
      category: "time",
      categoryName: "إدارة الوقت",
      icon: "⏱️",
      color: "linear-gradient(135deg,#4a3522,#99713a)",
      title: "إدارة الوقت للطلاب: نظم يومك من غير ضغط",
      description: "خطوات عملية تساعدك توازن بين المحاضرات والمذاكرة والأنشطة والراحة.",
      readTime: "5 دقائق",
      intro: "إدارة الوقت مش معناها إنك تملأ كل دقيقة في يومك. معناها تعرف أولوياتك، وتوزع مجهودك بشكل واقعي.",
      sections: [
        {
          heading: "ابدأ بتحديد الأولويات",
          text: "اكتب كل المهام المطلوبة منك، وحدد مواعيد التسليم، وابدأ بالمهام الأكثر أهمية أو الأقرب موعدًا."
        },
        {
          heading: "اعمل خطة أسبوعية",
          list: [
            "سجل مواعيد المحاضرات والالتزامات الثابتة.",
            "حدد وقتًا للمذاكرة ومراجعة المحاضرات.",
            "قسم المشاريع الكبيرة لمهام أصغر.",
            "اترك وقتًا احتياطيًا للطوارئ والتغييرات.",
            "خصص وقتًا للراحة والأنشطة الشخصية."
          ]
        },
        {
          heading: "جرب جلسات التركيز",
          text: "ممكن تبدأ بجلسة تركيز من 25 إلى 30 دقيقة، وبعدها تاخد استراحة قصيرة. عدّل المدة حسب طبيعة المهمة وقدرتك على التركيز."
        },
        {
          heading: "تجنب التسويف",
          text: "لو المهمة كبيرة، متفكرش فيها كلها مرة واحدة. اختار أول خطوة صغيرة تقدر تنفذها دلوقتي، زي قراءة المطلوب أو تجهيز الملفات."
        },
        {
          heading: "نصيحة NEXUS",
          text: "الخطة الناجحة هي الخطة الواقعية. متحطش مهام أكتر من الوقت المتاح، وراجع جدولك وعدله لما تحتاج."
        }
      ]
    },
    {
      id: 9,
      category: "time",
      categoryName: "إدارة الوقت",
      icon: "📅",
      color: "linear-gradient(135deg,#263c68,#4269a4)",
      title: "التسويف الدراسي: ليه بنأجل وإزاي نبدأ؟",
      description: "أفكار بسيطة للتعامل مع المهام المؤجلة والبدء من غير انتظار الحماس.",
      readTime: "4 دقائق",
      intro: "أحيانًا بنأجل المهمة لأنها كبيرة أو مش واضحة أو محتاجة مجهود. البداية الصغيرة ممكن تخلي المهمة أسهل في التعامل.",
      sections: [
        {
          heading: "اعرف سبب التأجيل",
          list: [
            "المهمة مش واضحة ومحتاج تفهم المطلوب.",
            "المهمة كبيرة ومش عارف تبدأ منين.",
            "فيه مشتتات كتير حواليك.",
            "حاطط لنفسك توقعات غير واقعية."
          ]
        },
        {
          heading: "خطوات تساعدك تبدأ",
          list: [
            "اكتب أول خطوة فقط.",
            "حدد وقتًا قصيرًا للبداية.",
            "جهز الأدوات والملفات قبل ما تبدأ.",
            "ابعد المشتتات لفترة التركيز.",
            "قسم المهمة لمراحل صغيرة."
          ]
        },
        {
          heading: "متستناش الكمال",
          text: "ابدأ بمسودة أولى حتى لو مش مثالية. تقدر تراجعها وتحسنها بعدين، لكن وجود بداية بيساعدك تتحرك."
        },
        {
          heading: "نصيحة NEXUS",
          text: "الاستمرارية أهم من إنك تنجز كل حاجة في يوم واحد. خطوة صغيرة منتظمة أفضل من انتظار الوقت المثالي."
        }
      ]
    },
    {
      id: 10,
      category: "career",
      categoryName: "تطوير الذات",
      icon: "📄",
      color: "linear-gradient(135deg,#49305f,#8a4f91)",
      title: "إزاي تعمل CV قوي وإنت لسه طالب؟",
      description: "تعرف على الأقسام المهمة في السيرة الذاتية حتى لو خبرتك العملية محدودة.",
      readTime: "5 دقائق",
      intro: "مش لازم تكون اشتغلت قبل كده عشان تبدأ تعمل CV. تقدر تعرض تعليمك ومشاريعك ومهاراتك والأنشطة اللي شاركت فيها.",
      sections: [
        {
          heading: "الأقسام الأساسية",
          list: [
            "Contact Information: وسيلة تواصل مهنية.",
            "Education: الجامعة والتخصص والمعلومات الدراسية المناسبة.",
            "Skills: المهارات التقنية والشخصية الحقيقية.",
            "Projects: المشاريع اللي شاركت في تنفيذها.",
            "Activities: الأنشطة والتطوع والمسابقات."
          ]
        },
        {
          heading: "اعرض مشاريعك صح",
          text: "اكتب اسم المشروع، فكرته، دورك فيه، والتقنيات اللي استخدمتها. وضح مساهمتك الفعلية بدل ما تكتب وصف عام."
        },
        {
          heading: "أخطاء تجنبها",
          list: [
            "كتابة معلومات غير دقيقة.",
            "إضافة مهارات مش قادر تثبتها.",
            "استخدام تنسيق مزدحم وصعب القراءة.",
            "إرسال نفس السيرة الذاتية لكل فرصة من غير مراجعة."
          ]
        },
        {
          heading: "نصيحة NEXUS",
          text: "حدّث الـ CV كل ما تتعلم مهارة أو تنفذ مشروع جديد، وراجع الأخطاء الإملائية قبل إرساله."
        }
      ]
    },
    {
      id: 11,
      category: "career",
      categoryName: "تطوير الذات",
      icon: "🗣️",
      color: "linear-gradient(135deg,#4c3a26,#a0783e)",
      title: "مهارات التواصل والعرض: اعرض فكرتك بثقة",
      description: "إزاي تقدم مشروعك وتشرح أفكارك بشكل منظم وواضح.",
      readTime: "4 دقائق",
      intro: "ممكن تكون عندك فكرة ممتازة، لكن طريقة شرحها بتفرق في فهم الآخرين ليها. مهارات التواصل بتساعدك في الدراسة والعمل.",
      sections: [
        {
          heading: "نظم كلامك",
          list: [
            "ابدأ بتوضيح الفكرة الأساسية.",
            "قسم الشرح لنقاط مترابطة.",
            "استخدم أمثلة بسيطة.",
            "اختم بأهم النتائج أو المطلوب."
          ]
        },
        {
          heading: "قبل أي Presentation",
          list: [
            "افهم الموضوع كويس بدل ما تحفظ الكلام فقط.",
            "جهز Slides مختصرة وواضحة.",
            "تدرب على الشرح بصوت مسموع.",
            "راجع الوقت المحدد للعرض.",
            "توقع الأسئلة المحتملة."
          ]
        },
        {
          heading: "التواصل داخل الفريق",
          text: "اسمع كويس قبل ما ترد، اسأل لما تكون محتاج توضيح، وقدم ملاحظاتك بطريقة محترمة ومحددة."
        },
        {
          heading: "نصيحة NEXUS",
          text: "الثقة بتيجي مع التحضير والتدريب. مش لازم يكون العرض مثالي؛ المهم تكون فاهم اللي بتقدمه."
        }
      ]
    },
    {
      id: 12,
      category: "career",
      categoryName: "تطوير الذات",
      icon: "🚀",
      color: "linear-gradient(135deg,#203d5a,#386c9a)",
      title: "Portfolio: خلي مشاريعك تتكلم عن مهاراتك",
      description: "اعرف إيه هو Portfolio وإزاي تجمع فيه شغلك ومشاريعك بطريقة منظمة.",
      readTime: "5 دقائق",
      intro: "الـ Portfolio هو مساحة بتعرض فيها نماذج من شغلك ومشاريعك، وبتساعد الآخرين يفهموا مهاراتك وطريقة تفكيرك.",
      sections: [
        {
          heading: "إيه اللي تحطه في Portfolio؟",
          list: [
            "مشاريع جامعية شاركت فيها.",
            "تطبيقات أو مواقع نفذتها.",
            "تصميمات أو أعمال إبداعية.",
            "وصف واضح لدورك في كل مشروع.",
            "التقنيات والأدوات المستخدمة."
          ]
        },
        {
          heading: "اعرض كل مشروع بطريقة واضحة",
          text: "اكتب المشكلة اللي المشروع بيحلها، وفكرته، ودورك فيه، والتحديات اللي قابلتك، والنتيجة اللي وصلت لها."
        },
        {
          heading: "إزاي تطوره؟",
          list: [
            "اختار أفضل مشاريعك بدل ما تضيف كل حاجة.",
            "استخدم صورًا واضحة للمشاريع.",
            "راجع الروابط وتأكد إنها شغالة.",
            "حدّث المحتوى كل ما تنفذ مشروع جديد."
          ]
        },
        {
          heading: "نصيحة NEXUS",
          text: "مشروع صغير مكتمل وموضح دورك فيه ممكن يكون أكثر فائدة من قائمة طويلة من الأفكار غير المنفذة."
        }
      ]
    }
  ];

  const blogGrid = document.getElementById("blogGrid");
  const blogSearch = document.getElementById("blogSearch");
  const blogFilters = document.getElementById("blogFilters");
  const articlesCount = document.getElementById("articlesCount");
  const blogEmpty = document.getElementById("blogEmpty");

  const modal = document.getElementById("articleModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalMeta = document.getElementById("modalMeta");
  const modalIntro = document.getElementById("modalIntro");
  const modalBody = document.getElementById("modalBody");

  const closeArticle = document.getElementById("closeArticle");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalDone = document.getElementById("modalDone");

  let activeCategory = "all";
  let searchText = "";

  const featuredArticle = {
    ...articles[0],
    title: "كيف تبدأ رحلتك في عالم التكنولوجيا من الصفر؟",
    description: "التكنولوجيا عالم واسع، والبداية الصحيحة مش إنك تتعلم كل حاجة مرة واحدة، لكن إنك تختار طريق واضح وتتعلم خطوة بخطوة.",
    intro: "لو مهتم بالتكنولوجيا ومش عارف تبدأ منين، متقلقش. مش مطلوب منك تعرف كل المجالات من البداية. المطلوب إنك تحدد اهتمامك، وتتعلم الأساسيات، وتطبق اللي بتتعلمه.",
    sections: [
      {
        heading: "1. اكتشف المجال اللي يهمك",
        list: [
          "Web Development: تصميم وتطوير المواقع.",
          "Software Development: بناء البرامج والتطبيقات.",
          "Artificial Intelligence: الأنظمة الذكية وتحليل البيانات.",
          "Cybersecurity: حماية الأنظمة والشبكات.",
          "Robotics: دمج البرمجة بالإلكترونيات والميكانيكا."
        ]
      },
      {
        heading: "2. ابدأ بالأساسيات",
        text: "اختار مسار واحد، واتعلم المفاهيم الأساسية الخاصة بيه. متحاولش تتعلم كل الأدوات واللغات في نفس الوقت."
      },
      {
        heading: "3. طبّق اللي بتتعلمه",
        text: "بعد كل موضوع، حاول تعمل تطبيق بسيط. المشاريع الصغيرة بتساعدك تربط المعلومات النظرية بالتطبيق العملي."
      },
      {
        heading: "4. استخدم مصادر موثوقة",
        text: "استفد من التوثيق الرسمي والمنصات التعليمية، وقارن المعلومات لما تقابل مفهوم جديد."
      },
      {
        heading: "5. استمر في التطور",
        text: "التعلم في التكنولوجيا رحلة مستمرة. احتفظ بمشاريعك، وراجع تقدمك، واطلب Feedback من أشخاص عندهم خبرة."
      }
    ]
  };

  function createCard(article, index) {
    const card = document.createElement("article");
    card.className = "blog-card";

    const visual = document.createElement("div");
    visual.className = "blog-card-visual";
    visual.style.background = article.color;

    const icon = document.createElement("span");
    icon.className = "blog-card-icon";
    icon.textContent = article.icon;

    const number = document.createElement("span");
    number.className = "blog-card-number";
    number.textContent = `ARTICLE / ${String(index + 1).padStart(2, "0")}`;

    visual.append(icon, number);

    const content = document.createElement("div");
    content.className = "blog-card-content";

    const category = document.createElement("span");
    category.className = "article-category";
    category.textContent = article.categoryName;

    const title = document.createElement("h3");
    title.textContent = article.title;

    const description = document.createElement("p");
    description.textContent = article.description;

    const bottom = document.createElement("div");
    bottom.className = "blog-card-bottom";

    const readTime = document.createElement("span");
    readTime.textContent = `◷ ${article.readTime}`;

    const readButton = document.createElement("button");
    readButton.type = "button";
    readButton.textContent = "اقرأ المقال ←";
    readButton.addEventListener("click", () => openArticle(article));

    bottom.append(readTime, readButton);
    content.append(category, title, description, bottom);
    card.append(visual, content);

    return card;
  }

  function renderArticles() {
    const filtered = articles.filter(article => {
      const matchesCategory =
        activeCategory === "all" || article.category === activeCategory;

      const searchableText = [
        article.title,
        article.description,
        article.categoryName,
        article.intro
      ].join(" ").toLowerCase();

      const matchesSearch = searchableText.includes(searchText);

      return matchesCategory && matchesSearch;
    });

    blogGrid.innerHTML = "";

    filtered.forEach((article, index) => {
      blogGrid.appendChild(createCard(article, index));
    });

    articlesCount.textContent = `${filtered.length} مقال`;
    blogEmpty.hidden = filtered.length !== 0;
    blogGrid.hidden = filtered.length === 0;
  }

  function openArticle(article) {
    modalTitle.textContent = article.title;
    modalMeta.textContent = `${article.categoryName}  •  ${article.readTime} قراءة`;

    modalIntro.textContent = article.intro;
    modalBody.innerHTML = "";

    article.sections.forEach(section => {
      const heading = document.createElement("h3");
      heading.textContent = section.heading;
      modalBody.appendChild(heading);

      if (section.text) {
        const paragraph = document.createElement("p");
        paragraph.textContent = section.text;
        modalBody.appendChild(paragraph);
      }

      if (section.list) {
        const list = document.createElement("ul");

        section.list.forEach(item => {
          const listItem = document.createElement("li");
          listItem.textContent = item;
          list.appendChild(listItem);
        });

        modalBody.appendChild(list);
      }
    });

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeArticle.focus();
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  blogSearch.addEventListener("input", event => {
    searchText = event.target.value.trim().toLowerCase();
    renderArticles();
  });

  blogFilters.addEventListener("click", event => {
    const button = event.target.closest(".filter-btn");
    if (!button) return;

    activeCategory = button.dataset.category;

    blogFilters.querySelectorAll(".filter-btn").forEach(filter => {
      filter.classList.toggle("active", filter === button);
    });

    renderArticles();
  });

  document.getElementById("readFeatured").addEventListener("click", () => {
    openArticle(featuredArticle);
  });

  closeArticle.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);
  modalDone.addEventListener("click", closeModal);

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });

  renderArticles();
});
