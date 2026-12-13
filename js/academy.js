
/* =========================================
   NEXUS ACADEMY
   Learning Paths & Resource Filtering
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const courses = [
        {
            title: "Programming Fundamentals",
            category: "programming",
            field: "PROGRAMMING",
            level: "BEGINNER",
            duration: "Self-paced",
            icon: "⌘",
            color: "linear-gradient(135deg, #164b83, #101a3b)",
            description: "Learn programming logic, variables, conditions, loops, and problem-solving basics.",
            tags: ["Logic", "Python", "Basics"],
            link: "https://www.freecodecamp.org/learn/"
        },
        {
            title: "Python Development",
            category: "programming",
            field: "PROGRAMMING",
            level: "BEGINNER",
            duration: "Self-paced",
            icon: "🐍",
            color: "linear-gradient(135deg, #174e70, #15244d)",
            description: "Discover Python syntax, data types, functions, and practical programming concepts.",
            tags: ["Python", "Functions", "Coding"],
            link: "https://www.kaggle.com/learn/python"
        },
        {
            title: "Web Development",
            category: "web",
            field: "WEB DEVELOPMENT",
            level: "BEGINNER",
            duration: "Self-paced",
            icon: "🌐",
            color: "linear-gradient(135deg, #125b79, #111b3c)",
            description: "Learn HTML, CSS, and JavaScript to create your first interactive website.",
            tags: ["HTML", "CSS", "JavaScript"],
            link: "https://www.freecodecamp.org/learn/"
        },
        {
            title: "Responsive Web Design",
            category: "web",
            field: "WEB DEVELOPMENT",
            level: "BEGINNER",
            duration: "Self-paced",
            icon: "▣",
            color: "linear-gradient(135deg, #24528c, #171c48)",
            description: "Build responsive layouts that adapt to mobile phones, tablets, and desktops.",
            tags: ["Flexbox", "Grid", "Responsive"],
            link: "https://developer.mozilla.org/en-US/docs/Learn_web_development"
        },
        {
            title: "Frontend Development",
            category: "web",
            field: "WEB DEVELOPMENT",
            level: "INTERMEDIATE",
            duration: "Self-paced",
            icon: "</>",
            color: "linear-gradient(135deg, #563b91, #171b46)",
            description: "Explore modern frontend concepts and create interactive user interfaces.",
            tags: ["JavaScript", "DOM", "UI"],
            link: "https://www.theodinproject.com/"
        },
        {
            title: "Robotics & Arduino",
            category: "robotics",
            field: "ROBOTICS",
            level: "BEGINNER",
            duration: "Self-paced",
            icon: "⚙",
            color: "linear-gradient(135deg, #146d67, #10243e)",
            description: "Discover Arduino, electronic components, sensors, and basic robotics concepts.",
            tags: ["Arduino", "Sensors", "Electronics"],
            link: "https://docs.arduino.cc/"
        },
        {
            title: "Physical Computing",
            category: "robotics",
            field: "ROBOTICS",
            level: "BEGINNER",
            duration: "Self-paced",
            icon: "◉",
            color: "linear-gradient(135deg, #146d79, #10213f)",
            description: "Explore electronic circuits and connect software with physical devices.",
            tags: ["Circuits", "Hardware", "IoT"],
            link: "https://training-hub.raspberrypi.org/en/courses"
        },
        {
            title: "Artificial Intelligence Basics",
            category: "ai",
            field: "ARTIFICIAL INTELLIGENCE",
            level: "BEGINNER",
            duration: "Self-paced",
            icon: "✧",
            color: "linear-gradient(135deg, #6841a2, #1a1a46)",
            description: "Understand AI fundamentals, intelligent systems, and real-world applications.",
            tags: ["AI", "Fundamentals", "Technology"],
            link: "https://www.elementsofai.com/"
        },
        {
            title: "Machine Learning",
            category: "ai",
            field: "ARTIFICIAL INTELLIGENCE",
            level: "INTERMEDIATE",
            duration: "Self-paced",
            icon: "◈",
            color: "linear-gradient(135deg, #573a9c, #15274c)",
            description: "Learn how computers identify patterns and make predictions using data.",
            tags: ["ML", "Data", "Python"],
            link: "https://www.kaggle.com/learn/intro-to-machine-learning"
        },
        {
            title: "Cybersecurity Fundamentals",
            category: "cybersecurity",
            field: "CYBERSECURITY",
            level: "BEGINNER",
            duration: "Self-paced",
            icon: "⬡",
            color: "linear-gradient(135deg, #8a3d59, #271934)",
            description: "Learn about digital safety, security concepts, and protecting information.",
            tags: ["Security", "Privacy", "Networks"],
            link: "https://www.netacad.com/"
        },
        {
            title: "Networking Essentials",
            category: "cybersecurity",
            field: "CYBERSECURITY",
            level: "BEGINNER",
            duration: "Self-paced",
            icon: "⌘",
            color: "linear-gradient(135deg, #245b9a, #142344)",
            description: "Understand networks, communication protocols, and how devices connect.",
            tags: ["Networking", "Protocols", "IT"],
            link: "https://www.netacad.com/"
        },
        {
            title: "Data Science Foundations",
            category: "data",
            field: "DATA SCIENCE",
            level: "BEGINNER",
            duration: "Self-paced",
            icon: "▥",
            color: "linear-gradient(135deg, #176a82, #152449)",
            description: "Explore data analysis, visualization, and working with datasets using Python.",
            tags: ["Data", "Python", "Analysis"],
            link: "https://www.kaggle.com/learn"
        }
    ];

    const courseGrid = document.getElementById("courseGrid");
    const courseSearch = document.getElementById("courseSearch");
    const courseFilters = document.getElementById("courseFilters");
    const courseEmpty = document.getElementById("courseEmpty");

    if (!courseGrid || !courseSearch || !courseFilters) return;

    let activeFilter = "all";

    function createCourseCard(course) {
        const card = document.createElement("article");
        card.className = "course-card";

        const cover = document.createElement("div");
        cover.className = "course-cover";
        cover.style.setProperty("--cover-bg", course.color);

        const field = document.createElement("span");
        field.className = "course-field";
        field.textContent = course.field;

        const icon = document.createElement("span");
        icon.className = "course-cover-icon";
        icon.textContent = course.icon;

        cover.append(field, icon);

        const body = document.createElement("div");
        body.className = "course-body";

        const topLine = document.createElement("div");
        topLine.className = "course-topline";

        const level = document.createElement("span");
        level.className = "course-level";
        level.textContent = course.level;

        const duration = document.createElement("span");
        duration.className = "course-duration";
        duration.textContent = course.duration;

        topLine.append(level, duration);

        const title = document.createElement("h3");
        title.textContent = course.title;

        const description = document.createElement("p");
        description.textContent = course.description;

        const tags = document.createElement("div");
        tags.className = "course-tags";

        course.tags.forEach(tag => {
            const tagElement = document.createElement("span");
            tagElement.textContent = tag;
            tags.appendChild(tagElement);
        });

        const link = document.createElement("a");
        link.className = "course-link";
        link.href = course.link;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Explore Learning Path ↗";

        body.append(topLine, title, description, tags, link);
        card.append(cover, body);

        return card;
    }

    function renderCourses() {
        const searchValue = courseSearch.value.trim().toLowerCase();

        const filteredCourses = courses.filter(course => {
            const matchesCategory =
                activeFilter === "all" ||
                course.category === activeFilter;

            const searchableText = [
                course.title,
                course.field,
                course.description,
                ...course.tags
            ].join(" ").toLowerCase();

            const matchesSearch = searchableText.includes(searchValue);

            return matchesCategory && matchesSearch;
        });

        courseGrid.innerHTML = "";

        filteredCourses.forEach(course => {
            courseGrid.appendChild(createCourseCard(course));
        });

        courseEmpty.classList.toggle("show", filteredCourses.length === 0);
        courseGrid.style.display = filteredCourses.length === 0 ? "none" : "grid";
    }

    courseFilters.addEventListener("click", event => {
        const button = event.target.closest(".filter-btn");

        if (!button) return;

        activeFilter = button.dataset.filter;

        courseFilters.querySelectorAll(".filter-btn").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        renderCourses();
    });

    courseSearch.addEventListener("input", renderCourses);

    renderCourses();
});
