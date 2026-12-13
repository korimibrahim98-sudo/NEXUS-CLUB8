/* =========================================
   NEXUS GALLERY
   Search, Category Filters & Lightbox
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const galleryGrid = document.getElementById("galleryGrid");
    const galleryCards = Array.from(
        galleryGrid.querySelectorAll(".gallery-card")
    );

    const filterButtons = document.querySelectorAll(".gallery-filter");
    const searchInput = document.getElementById("gallerySearch");
    const galleryCount = document.getElementById("galleryCount");
    const galleryEmpty = document.getElementById("galleryEmpty");

    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxCategory = document.getElementById("lightboxCategory");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxCounter = document.getElementById("lightboxCounter");

    const closeButton = document.getElementById("lightboxClose");
    const previousButton = document.getElementById("lightboxPrev");
    const nextButton = document.getElementById("lightboxNext");

    let activeFilter = "all";
    let searchTerm = "";
    let visibleCards = [];
    let currentImageIndex = 0;

    // -------------------------------------
    // FILTER AND SEARCH
    // -------------------------------------

    function updateGallery() {
        visibleCards = [];

        galleryCards.forEach(card => {
            const category = card.dataset.category || "";
            const title = card.dataset.title || "";

            const matchesCategory =
                activeFilter === "all" || category === activeFilter;

            const searchableText = `${title} ${category}`.toLowerCase();

            const matchesSearch = searchableText.includes(
                searchTerm.toLowerCase()
            );

            const shouldShow = matchesCategory && matchesSearch;

            card.hidden = !shouldShow;

            if (shouldShow) {
                visibleCards.push(card);
            }
        });

        galleryCount.textContent = visibleCards.length;

        galleryEmpty.hidden = visibleCards.length !== 0;
    }

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            activeFilter = button.dataset.filter;

            updateGallery();
        });
    });

    searchInput.addEventListener("input", event => {
        searchTerm = event.target.value.trim();
        updateGallery();
    });

    // -------------------------------------
    // GET IMAGE INFORMATION
    // -------------------------------------

    function getCardInformation(card) {
        const image = card.querySelector("img");
        const category = card.dataset.category || "GALLERY";
        const title = card.dataset.title || "NEXUS Gallery Image";

        return {
            src: image.src,
            alt: image.alt || title,
            category: category.replace("-", " ").toUpperCase(),
            title
        };
    }

    // -------------------------------------
    // OPEN LIGHTBOX
    // -------------------------------------

    function openLightbox(index) {
        if (!visibleCards.length) return;

        currentImageIndex =
            (index + visibleCards.length) % visibleCards.length;

        const card = visibleCards[currentImageIndex];
        const information = getCardInformation(card);

        lightboxImage.src = information.src;
        lightboxImage.alt = information.alt;

        lightboxCategory.textContent = information.category;
        lightboxTitle.textContent = information.title;

        lightboxCounter.textContent =
            `${String(currentImageIndex + 1).padStart(2, "0")} / ${String(visibleCards.length).padStart(2, "0")}`;

        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";
        closeButton.focus();
    }

    // -------------------------------------
    // CLOSE LIGHTBOX
    // -------------------------------------

    function closeLightbox() {
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");

        lightboxImage.src = "";

        document.body.style.overflow = "";
    }

    // -------------------------------------
    // NAVIGATE BETWEEN IMAGES
    // -------------------------------------

    function showPreviousImage() {
        openLightbox(currentImageIndex - 1);
    }

    function showNextImage() {
        openLightbox(currentImageIndex + 1);
    }

    // -------------------------------------
    // IMAGE CLICK EVENTS
    // -------------------------------------

    galleryCards.forEach(card => {
        const imageButton = card.querySelector(".gallery-image-button");

        imageButton.addEventListener("click", () => {
            const index = visibleCards.indexOf(card);

            if (index !== -1) {
                openLightbox(index);
            }
        });
    });

    // -------------------------------------
    // LIGHTBOX BUTTONS
    // -------------------------------------

    closeButton.addEventListener("click", closeLightbox);
    previousButton.addEventListener("click", showPreviousImage);
    nextButton.addEventListener("click", showNextImage);

    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    // -------------------------------------
    // KEYBOARD CONTROLS
    // -------------------------------------

    document.addEventListener("keydown", event => {
        if (!lightbox.classList.contains("open")) return;

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowLeft") {
            showNextImage();
        }

        if (event.key === "ArrowRight") {
            showPreviousImage();
        }
    });

    // -------------------------------------
    // IMAGE FALLBACK
    // -------------------------------------

    galleryCards.forEach(card => {
        const image = card.querySelector("img");

        image.addEventListener("error", () => {
            image.alt = "Image unavailable";
            image.style.display = "none";

            const imageButton = card.querySelector(".gallery-image-button");

            imageButton.style.background =
                "linear-gradient(135deg, #14233e, #10101f)";

            imageButton.style.display = "grid";
            imageButton.style.placeItems = "center";

            const fallback = document.createElement("span");
            fallback.textContent = "NEXUS";
            fallback.style.color = "#35d9ff";
            fallback.style.fontFamily = "Orbitron, sans-serif";
            fallback.style.fontSize = "20px";
            fallback.style.letterSpacing = "4px";

            imageButton.appendChild(fallback);
        });
    });

    // -------------------------------------
    // INITIALIZE
    // -------------------------------------

    updateGallery();

});