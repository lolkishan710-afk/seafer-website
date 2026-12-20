
/* =========================================
   SEAFER WEBSITE — INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // CURRENT YEAR
    // =====================================

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    function closeMenu() {

        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation"
        );
    }

    function openMenu() {

        if (!menuToggle || !navLinks) return;

        navLinks.classList.add("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "true"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Close navigation"
        );
    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen =
                navLinks.classList.contains("open");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }

        });

        // Close menu after selecting a section.

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });

        // Close menu using Escape.

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

        // Close menu when clicking outside.

        document.addEventListener("click", event => {

            const clickedInsideMenu =
                navLinks.contains(event.target);

            const clickedToggle =
                menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                closeMenu();
            }

        });

        // Close navigation when returning to desktop width.

        window.addEventListener("resize", () => {

            if (window.innerWidth > 720) {
                closeMenu();
            }

        });
    }


    // =====================================
    // SCROLL REVEAL ANIMATIONS
    // =====================================

    const revealElements =
        document.querySelectorAll("[data-reveal]");

    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

    if (
        reducedMotion ||
        !("IntersectionObserver" in window)
    ) {

        revealElements.forEach(element => {
            element.classList.add("revealed");
        });

    } else {

        document.documentElement.classList.add("js-enabled");

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    }


    // =====================================
    // SMOOTH INTERNAL NAVIGATION
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId =
                link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target =
                document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: reducedMotion ? "auto" : "smooth",
                block: "start"
            });

        });

    });


    // =====================================
    // DOWNLOAD BUTTON SAFETY CHECK
    // =====================================

    const downloadButton =
        document.getElementById("downloadButton");

    if (downloadButton) {

        downloadButton.addEventListener("click", event => {

            const downloadUrl =
                downloadButton.getAttribute("href") || "";

            if (
                downloadUrl.includes("YOUR_GITHUB_USERNAME") ||
                downloadUrl.trim() === "" ||
                downloadUrl === "#"
            ) {

                event.preventDefault();

                alert(
                    "Seafer download is being prepared. Please check back soon!"
                );

            }

        });

    }


    // =====================================
    // PAGE READY
    // =====================================

    document.body.classList.add("page-ready");

});
