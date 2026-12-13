/* =========================================
   NEXUS PROJECT SHOWCASE
   Demo Projects + Search + Filters + Videos
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const projectsGrid = document.getElementById("projectsGrid");
    const projectsCount = document.getElementById("projectsCount");
    const projectsEmpty = document.getElementById("projectsEmpty");
    const projectSearch = document.getElementById("projectSearch");

    const categoryButtons = document.querySelectorAll(".project-category-btn");

    const projectModal = document.getElementById("projectModal");
    const projectModalContent = document.getElementById("projectModalContent");
    const closeProjectModal = document.getElementById("closeProjectModal");

    if (!projectsGrid || !projectModal || !projectModalContent) return;

    /* -------------------------------------
       Demo Projects Data
    ------------------------------------- */

    const projects = [

        {
            id: 1,
            title: "Obstacle Avoidance Robot",
            arabicTitle: "روبوت تجنب العوائق",
            category: "robotics",
            categoryName: "Robotics",
            icon: "🤖",
            level: "Beginner",
            image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1000&q=85",
            video: "../assets/videos/obstacle-robot.mp4",
            shortDescription: "روبوت ذكي يستطيع التحرك واكتشاف العوائق الموجودة أمامه وتغيير اتجاهه لتجنب الاصطدام.",
            problem: "الروبوتات المتحركة تحتاج إلى طريقة تساعدها على معرفة ما يوجد حولها والتعامل مع العوائق.",
            solution: "يستخدم النموذج Ultrasonic Sensor لقياس المسافة أمام الروبوت، ثم يرسل البيانات إلى Arduino لاتخاذ قرار الحركة.",
            technologies: ["Arduino", "C++", "Ultrasonic Sensor", "Motor Driver"],
            features: [
                "اكتشاف العوائق أمام الروبوت.",
                "قياس المسافة باستخدام Sensor.",
                "تغيير اتجاه الحركة عند وجود عائق.",
                "التحكم في المحركات بشكل تلقائي."
            ],
            team: "Robotics Team",
            duration: "3 - 4 Weeks"
        },

        {
            id: 2,
            title: "Smart Student Dashboard",
            arabicTitle: "لوحة متابعة الطالب الذكية",
            category: "software",
            categoryName: "Software",
            icon: "💻",
            level: "Intermediate",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85",
            video: "../assets/videos/student-dashboard.mp4",
            shortDescription: "Web Application تساعد الطلاب على تنظيم المهام ومتابعة المواعيد والأنشطة الدراسية من مكان واحد.",
            problem: "قد يواجه الطلاب صعوبة في تنظيم المهام الدراسية ومتابعة مواعيد التسليم والاختبارات.",
            solution: "توفر المنصة Dashboard بسيطة لعرض المهام والمواعيد وإدارة الأنشطة اليومية بطريقة منظمة.",
            technologies: ["HTML", "CSS", "JavaScript", "Local Storage"],
            features: [
                "إضافة وتعديل المهام الدراسية.",
                "تحديد مواعيد التسليم.",
                "متابعة المهام المكتملة.",
                "واجهة Responsive تناسب الهاتف والكمبيوتر."
            ],
            team: "Software Development Team",
            duration: "2 - 3 Weeks"
        },

        {
            id: 3,
            title: "AI Image Recognition",
            arabicTitle: "نظام التعرف على الصور",
            category: "ai",
            categoryName: "Artificial Intelligence",
            icon: "🧠",
            level: "Advanced",
            image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=85",
            video: "../assets/videos/ai-image-recognition.mp4",
            shortDescription: "نموذج تجريبي يستخدم Artificial Intelligence لتحليل الصور والتعرف على العناصر الموجودة بداخلها.",
            problem: "تحليل الصور يدويًا قد يستغرق وقتًا طويلًا، خاصة عند التعامل مع عدد كبير من الصور.",
            solution: "يعتمد النموذج على Image Classification لتحليل الصورة وإظهار التصنيف المتوقع للعناصر الموجودة فيها.",
            technologies: ["Python", "TensorFlow", "Machine Learning", "Computer Vision"],
            features: [
                "تحليل الصور المدخلة.",
                "استخراج الأنماط البصرية.",
                "عرض التصنيف المتوقع.",
                "تقديم نتائج بصورة مبسطة."
            ],
            team: "AI Development Team",
            duration: "4 - 6 Weeks"
        },

        {
            id: 4,
            title: "Smart Home System",
            arabicTitle: "نظام المنزل الذكي",
            category: "iot",
            categoryName: "IoT & Hardware",
            icon: "🌐",
            level: "Intermediate",
            image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1000&q=85",
            video: "../assets/videos/smart-home.mp4",
            shortDescription: "نموذج Smart Home يوضح كيفية ربط الأجهزة المنزلية والتحكم فيها باستخدام Microcontroller.",
            problem: "التحكم في الأجهزة المنزلية بشكل منفصل قد يكون غير عملي في بعض الاستخدامات.",
            solution: "يربط النموذج مجموعة من الأجهزة بوحدة تحكم، مع إمكانية إرسال أوامر للتحكم في الإضاءة وبعض المكونات.",
            technologies: ["ESP32", "Arduino", "IoT", "Sensors"],
            features: [
                "التحكم في الإضاءة.",
                "قراءة بيانات Sensors.",
                "ربط الأجهزة بوحدة تحكم.",
                "إمكانية تطوير واجهة للتحكم عن بُعد."
            ],
            team: "IoT & Hardware Team",
            duration: "3 - 5 Weeks"
        },

        {
            id: 5,
            title: "Line Following Robot",
            arabicTitle: "روبوت تتبع المسار",
            category: "robotics",
            categoryName: "Robotics",
            icon: "🛞",
            level: "Beginner",
            image: "https://images.unsplash.com/photo-1561144257-e32e8efc6e9e?auto=format&fit=crop&w=1000&q=85",
            video: "../assets/videos/line-following-robot.mp4",
            shortDescription: "روبوت صغير يتبع مسارًا محددًا على الأرض باستخدام Infrared Sensors.",
            problem: "تحتاج بعض الأنظمة المتحركة إلى اتباع مسار محدد دون تدخل مستمر من المستخدم.",
            solution: "يستخدم الروبوت Infrared Sensors لاكتشاف المسار، ثم يتحكم في المحركات للحفاظ على اتجاه الحركة.",
            technologies: ["Arduino", "C++", "IR Sensors", "DC Motors"],
            features: [
                "اكتشاف الخط الموجود على الأرض.",
                "تصحيح اتجاه الحركة تلقائيًا.",
                "التحكم في سرعة المحركات.",
                "تنفيذ مسار محدد مسبقًا."
            ],
            team: "Robotics Team",
            duration: "2 - 3 Weeks"
        },

        {
            id: 6,
            title: "Environmental Monitoring Station",
            arabicTitle: "محطة مراقبة البيئة",
            category: "iot",
            categoryName: "IoT & Hardware",
            icon: "🌱",
            level: "Intermediate",
            image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85",
            video: "../assets/videos/environment-monitor.mp4",
            shortDescription: "نموذج يستخدم Sensors لمتابعة بعض العوامل البيئية مثل درجة الحرارة والرطوبة.",
            problem: "متابعة الظروف البيئية تحتاج إلى قراءة البيانات بشكل مستمر ومنظم.",
            solution: "تجمع المحطة البيانات من Sensors متصلة بوحدة تحكم، ثم تعرض القراءات للمستخدم.",
            technologies: ["ESP32", "DHT Sensor", "C++", "IoT"],
            features: [
                "قياس درجة الحرارة.",
                "متابعة مستوى الرطوبة.",
                "عرض القراءات بصورة منظمة.",
                "إمكانية إضافة Data Logging مستقبلًا."
            ],
            team: "IoT & Hardware Team",
            duration: "2 - 4 Weeks"
        }

    ];

    let activeCategory = "all";
    let searchValue = "";

    /* -------------------------------------
       Render Project Cards
    ------------------------------------- */

    function renderProjects() {

        const filteredProjects = projects.filter(project => {

            const matchesCategory =
                activeCategory === "all" ||
                project.category === activeCategory;

            const searchableText = [
                project.title,
                project.arabicTitle,
                project.categoryName,
                project.shortDescription,
                ...project.technologies
            ].join(" ").toLowerCase();

            const matchesSearch = searchableText.includes(searchValue);

            return matchesCategory && matchesSearch;
        });

        projectsGrid.innerHTML = "";

        projectsCount.textContent =
            String(filteredProjects.length).padStart(2, "0");

        projectsEmpty.hidden = filteredProjects.length !== 0;

        filteredProjects.forEach(project => {

            const card = document.createElement("article");
            card.className = "project-card";

            card.innerHTML = `
                <div class="project-card-image">
                    <img
                        src="${project.image}"
                        alt="${project.arabicTitle}"
                        loading="lazy"
                    >

                    <span class="project-card-category">
                        ${project.categoryName}
                    </span>

                    <span class="project-card-icon">
                        ${project.icon}
                    </span>

                    <span class="project-image-overlay"></span>

                    <button
                        class="project-play-button"
                        type="button"
                        data-video-project="${project.id}"
                        aria-label="تشغيل فيديو المشروع"
                    >
                        <span>▶</span>
                    </button>
                </div>

                <div class="project-card-content">

                    <div class="project-card-topline">
                        <span class="project-level">${project.level}</span>
                        <span class="project-card-id">PROJECT / ${String(project.id).padStart(2, "0")}</span>
                    </div>

                    <h3>${project.arabicTitle}</h3>
                    <h4>${project.title}</h4>

                    <p>${project.shortDescription}</p>

                    <div class="project-tech-list">
                        ${project.technologies.slice(0, 3).map(tech => `
                            <span>${tech}</span>
                        `).join("")}
                    </div>

                    <div class="project-card-footer">
                        <span class="project-team">
                            <span>⌘</span>
                            ${project.team}
                        </span>

                        <button
                            class="project-details-button"
                            type="button"
                            data-details-project="${project.id}"
                        >
                            تفاصيل المشروع
                            <span>←</span>
                        </button>
                    </div>

                </div>
            `;

            projectsGrid.appendChild(card);
        });

    }

    /* -------------------------------------
       Open Project Details
    ------------------------------------- */

    function openProjectDetails(projectId, openVideo = false) {

        const project = projects.find(item => item.id === projectId);

        if (!project) return;

        projectModalContent.innerHTML = `
            <div class="project-modal-hero">
                <img src="${project.image}" alt="${project.arabicTitle}">

                <div class="project-modal-hero-overlay"></div>

                <div class="project-modal-hero-info">
                    <span class="project-modal-category">${project.categoryName}</span>
                    <h2 id="modalProjectTitle">${project.arabicTitle}</h2>
                    <p>${project.title}</p>
                </div>
            </div>

            <div class="project-modal-body">

                <div class="project-modal-description">
                    <span class="projects-section-label">PROJECT OVERVIEW</span>
                    <p>${project.shortDescription}</p>
                </div>

                <div class="project-video-section">
                    <div class="project-modal-section-heading">
                        <span>▶</span>
                        <div>
                            <h3>فيديو المشروع</h3>
                            <p>شاهد عرضًا توضيحيًا للمشروع.</p>
                        </div>
                    </div>

                    <div class="project-video-wrapper">
                        <video
                            id="projectDetailVideo"
                            controls
                            playsinline
                            webkit-playsinline
                            preload="auto"
                            controlsList="nodownload"
                            poster="${project.image}"
                        >
                            <source src="${project.video}" type="video/mp4">
                            متصفحك لا يدعم تشغيل الفيديو.
                        </video>

                        <div class="project-video-fallback" id="projectVideoFallback">
                            <span>▶</span>
                            <strong>تعذر تحميل الفيديو</strong>
                            <p>تأكد من وجود ملف MP4 داخل مجلد assets/videos ثم أعد تحميل الصفحة.</p>
                        </div>
                    </div>
                </div>

                <div class="project-modal-info-grid">

                    <article class="project-info-box">
                        <span class="project-info-icon">◎</span>
                        <h3>المشكلة</h3>
                        <p>${project.problem}</p>
                    </article>

                    <article class="project-info-box">
                        <span class="project-info-icon">✦</span>
                        <h3>الحل المقترح</h3>
                        <p>${project.solution}</p>
                    </article>

                </div>

                <div class="project-modal-section">
                    <div class="project-modal-section-heading">
                        <span>⌘</span>
                        <div>
                            <h3>Technologies Used</h3>
                            <p>التقنيات والأدوات المستخدمة في النموذج.</p>
                        </div>
                    </div>

                    <div class="project-modal-tech-list">
                        ${project.technologies.map(tech => `
                            <span>${tech}</span>
                        `).join("")}
                    </div>
                </div>

                <div class="project-modal-section">
                    <div class="project-modal-section-heading">
                        <span>✓</span>
                        <div>
                            <h3>Key Features</h3>
                            <p>أهم الخصائص والوظائف.</p>
                        </div>
                    </div>

                    <ul class="project-features-list">
                        ${project.features.map(feature => `
                            <li><span>✓</span>${feature}</li>
                        `).join("")}
                    </ul>
                </div>

                <div class="project-modal-meta">
                    <div>
                        <span>PROJECT TEAM</span>
                        <strong>${project.team}</strong>
                    </div>

                    <div>
                        <span>ESTIMATED DURATION</span>
                        <strong>${project.duration}</strong>
                    </div>

                    <div>
                        <span>DIFFICULTY</span>
                        <strong>${project.level}</strong>
                    </div>
                </div>

                <div class="project-demo-disclaimer">
                    <span>ⓘ</span>
                    هذا مشروع نموذجي توضيحي لأغراض العرض والتعلم، وليس مشروعًا حقيقيًا منسوبًا إلى فريق فعلي.
                </div>

            </div>
        `;

        projectModal.classList.add("active");
        projectModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("project-modal-open");

        const video = document.getElementById("projectDetailVideo");
        const fallback = document.getElementById("projectVideoFallback");

        if (video && fallback) {

            const source = video.querySelector("source");

            // Resolve the MP4 path from the current page URL.
            if (source) {
                source.src = new URL(project.video, document.baseURI).href;
            }

            video.addEventListener("error", () => {
                fallback.classList.add("visible");
            }, { once: true });

            video.addEventListener("loadedmetadata", () => {
                fallback.classList.remove("visible");
            }, { once: true });

            video.addEventListener("canplay", () => {
                fallback.classList.remove("visible");
            }, { once: true });

            // Reload the selected file after inserting the video element.
            video.load();

            if (openVideo) {
                video.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

                // The play button was clicked by the visitor, so try playback.
                const playRequest = video.play();
                if (playRequest && typeof playRequest.catch === "function") {
                    playRequest.catch(() => {
                        // If autoplay is blocked, the visible native controls remain available.
                    });
                }
            }
        }

    }

    /* -------------------------------------
       Close Project Modal
    ------------------------------------- */

    function closeModal() {

        projectModal.classList.remove("active");
        projectModal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("project-modal-open");

        const video = document.getElementById("projectDetailVideo");

        if (video) {
            video.pause();
            video.currentTime = 0;
        }

        projectModalContent.innerHTML = "";
    }

    closeProjectModal.addEventListener("click", closeModal);

    projectModal.addEventListener("click", event => {
        if (event.target.hasAttribute("data-close-modal")) {
            closeModal();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && projectModal.classList.contains("active")) {
            closeModal();
        }
    });

    /* -------------------------------------
       Category Filters
    ------------------------------------- */

    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            categoryButtons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            activeCategory = button.dataset.filter || "all";

            renderProjects();

        });

    });

    /* -------------------------------------
       Search
    ------------------------------------- */

    projectSearch.addEventListener("input", () => {

        searchValue = projectSearch.value.trim().toLowerCase();

        renderProjects();

    });

    /* -------------------------------------
       Card Buttons
    ------------------------------------- */

    projectsGrid.addEventListener("click", event => {

        const detailsButton = event.target.closest("[data-details-project]");
        const videoButton = event.target.closest("[data-video-project]");

        if (detailsButton) {

            const projectId = Number(detailsButton.dataset.detailsProject);

            openProjectDetails(projectId);

        }

        if (videoButton) {

            const projectId = Number(videoButton.dataset.videoProject);

            openProjectDetails(projectId, true);

        }

    });

    /* -------------------------------------
       Initial Render
    ------------------------------------- */

    renderProjects();

});