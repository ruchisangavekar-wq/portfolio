
// ==========================================
// 1. AUTO-UPDATE FOOTER YEAR
// ==========================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ==========================================
// 2. MOBILE NAVIGATION
// ==========================================

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });

});


// ==========================================
// 3. DARK / LIGHT THEME
// ==========================================

const themeToggle = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;
const themeIcon = themeToggle.querySelector("i");

const savedTheme =
    localStorage.getItem("portfolio-theme") || "light";

htmlElement.setAttribute("data-theme", savedTheme);

updateThemeIcon(savedTheme);

themeToggle.addEventListener("click", () => {

    const currentTheme =
        htmlElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "light" ? "dark" : "light";

    htmlElement.setAttribute("data-theme", newTheme);

    localStorage.setItem("portfolio-theme", newTheme);

    updateThemeIcon(newTheme);

});

function updateThemeIcon(theme) {

    if (theme === "dark") {

        themeIcon.classList.replace("fa-moon", "fa-sun");

    } else {

        themeIcon.classList.replace("fa-sun", "fa-moon");

    }

}


// ==========================================
// 4. DYNAMIC TYPING EFFECT
// ==========================================

const roles = [
    "Full-Stack Developer",
    "Java Programmer",
    "Web Designer",
    "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement =
    document.getElementById("typing-text");

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (isDeleting) {

        typingElement.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

    } else {

        typingElement.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

    }

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentRole.length) {

        speed = 1800;
        isDeleting = true;

    } else if (isDeleting && charIndex === 0) {

        isDeleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        speed = 400;

    }

    setTimeout(typeEffect, speed);

}

typeEffect();


// ==========================================
// 5. PROJECT CATEGORY FILTERING
// ==========================================

const filterButtons =
    document.querySelectorAll(".filter-btn");

const projectCards =
    document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filterValue =
            button.getAttribute("data-filter");

        projectCards.forEach(card => {

            const cardCategory =
                card.getAttribute("data-category");

            if (
                filterValue === "all" ||
                filterValue === cardCategory
            ) {

                card.classList.remove("hide");

            } else {

                card.classList.add("hide");

            }

        });

    });

});


// ==========================================
// 6. PROJECT DETAILS DATA
// ==========================================

const projectDetails = {

    vendorsync: {

        title: "VendorSync – Inventory Management App",

        category: "ANDROID APPLICATION",

        status: "Android App",

        description: `
            <p>
                VendorSync is an Android-based inventory management
                application developed using Java and Firebase.
            </p>

            <p>
                The application helps vendors manage their products,
                record sales, monitor payments and identify
                low-stock products.
            </p>
        `,

        features: [

            "User Registration and Login using Firebase Authentication",

            "Add and manage products",

            "Record product sales",

            "Track total sales and payments",

            "Monitor low-stock products",

            "Analytics dashboard with revenue and profit information",

            "Firebase Realtime Database integration"

        ],

        technologies: [

            "Java",
            "Android Studio",
            "XML",
            "Firebase Authentication",
            "Firebase Realtime Database"

        ],

        screenshots: [

    {
        src: "images/Whatsapp Image 2026-12-20 at 1.23.59 PM.jpeg",
        alt: "VendorSync Home Dashboard"
    },

    {
        src: "images/Whatsapp Image 2026-12-20 at 1.24.13 PM.jpeg",
        alt: "VendorSync Analytics Dashboard"
    },

    {
        src: "images/Whatsapp Image 2026-12-20 at 1.46.33 PM.jpeg",
        alt: "VendorSync Login Screen"
    }

],
        galleryMessage:
            ""

    },


    clubhouse: {

        title: "Clubhouse Slot Booking & Management System",

        category: "FULL-STACK WEB APPLICATION",

        status: "In Development",

        description: `
            <p>
                A full-stack web application designed to simplify
                clubhouse slot booking and activity management.
                Users can select sports and activities and reserve
                available time slots.
            </p>

            <p>
                The application includes automated slot management
                to prevent duplicate reservations and cancellation
                rules that restrict cancellation within one hour
                of the scheduled booking.
            </p>

            <p>
                The frontend is integrated with RESTful backend APIs
                for booking operations and database management.
            </p>
        `,

        features: [

            "Separate User and Admin Login",

            "Browse available sports and activities",

            "One-hour booking slots",

            "Automated availability management",

            "Prevention of duplicate reservations",

            "Booking cancellation with one-hour restriction",

            "User booking dashboard",

            "Admin booking management dashboard",

            "MongoDB database integration"

        ],

        technologies: [

            "React.js",
            "HTML",
            "CSS",
            "JavaScript",
            "Node.js",
            "Express.js",
            "MongoDB",
            "REST API"

        ],

        screenshots: [

            {
                src: "images/clubhouse-home.png",
                alt: "Clubhouse Home Page"
            },

            {
                src: "images/clubhouse-booking.png",
                alt: "Clubhouse Booking Page"
            },

            {
                src: "images/clubhouse-admin.png",
                alt: "Clubhouse Admin Dashboard"
            }

        ],

        galleryMessage:
            ""

    }

};


// ==========================================
// 7. OPEN PROJECT DETAILS POPUP
// ==========================================

const projectModal =
    document.getElementById("project-modal");

const modalBody =
    document.getElementById("modal-body");

const closeModal =
    document.getElementById("close-modal");

const viewProjectButtons =
    document.querySelectorAll(".view-project-btn");


viewProjectButtons.forEach(button => {

    button.addEventListener("click", () => {

        const projectName =
            button.getAttribute("data-project");

        const project =
            projectDetails[projectName];

        if (!project) return;

        let featureHTML = "";

        project.features.forEach(feature => {

            featureHTML += `
                <li>${feature}</li>
            `;

        });


        let technologyHTML = "";

        project.technologies.forEach(technology => {

            technologyHTML += `
                <span>${technology}</span>
            `;

        });


        let screenshotHTML = "";

        project.screenshots.forEach(screenshot => {

            screenshotHTML += `
                <img
                    src="${screenshot.src}"
                    alt="${screenshot.alt}"
                    loading="lazy"
                >
            `;

        });


        modalBody.innerHTML = `

            <div class="project-tag">
                ${project.category}
            </div>

            <span class="project-status ${
                projectName === "vendorsync"
                    ? "completed"
                    : "development"
            }">
                ${project.status}
            </span>

            <h2>${project.title}</h2>

            ${project.description}

            <h3>Key Features</h3>

            <ul class="project-feature-list">
                ${featureHTML}
            </ul>

            <h3>Technologies Used</h3>

            <div class="modal-tech-stack">
                ${technologyHTML}
            </div>

            <h3>Application Screenshots</h3>

            <div class="modal-gallery">
                ${screenshotHTML}
            </div>

            <p class="gallery-message" id="gallery-message">
                ${project.galleryMessage}
            </p>

        `;


        // Hide broken or unavailable screenshots

        const gallery =
            modalBody.querySelector(".modal-gallery");

        const galleryMessage =
            modalBody.querySelector("#gallery-message");

        const images =
            gallery.querySelectorAll("img");

        let loadedImages = 0;
        let checkedImages = 0;

        function checkGallery() {

            checkedImages++;

            if (checkedImages === images.length) {

                if (loadedImages > 0) {

                    galleryMessage.style.display = "none";

                } else {

                    gallery.style.display = "none";

                }

            }

        }

        images.forEach(img => {

            img.addEventListener("load", () => {

                loadedImages++;
                checkGallery();

            });

            img.addEventListener("error", () => {

                img.remove();
                checkGallery();

            });

            if (img.complete) {

                if (img.naturalWidth > 0) {

                    loadedImages++;

                } else {

                    img.remove();

                }

                checkedImages++;

            }

        });

        if (images.length === 0) {

            gallery.style.display = "none";

        } else if (checkedImages === images.length) {

            if (loadedImages > 0) {

                galleryMessage.style.display = "none";

            } else {

                gallery.style.display = "none";

            }

        }


        // Display popup

        projectModal.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


// ==========================================
// 8. CLOSE PROJECT POPUP
// ==========================================

function closeProjectModal() {

    projectModal.classList.remove("active");

    document.body.style.overflow = "";

}

closeModal.addEventListener("click", closeProjectModal);


// Close when clicking outside popup

projectModal.addEventListener("click", event => {

    if (event.target === projectModal) {

        closeProjectModal();

    }

});


// Close using Escape key

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeProjectModal();

    }

});


// ==========================================
// 9. CONTACT FORM SUBMISSION
// ==========================================

const contactForm =
    document.getElementById("contact-form");

const formStatus =
    document.getElementById("form-status");

contactForm.addEventListener("submit", async event => {

    event.preventDefault();

    formStatus.textContent = "Sending message...";

    formStatus.style.color = "var(--accent-color)";

    const formData = new FormData(contactForm);

    try {

        const response = await fetch(
            "https://api.web3forms.com/submit",
            {
                method: "POST",
                body: formData
            }
        );

        const result = await response.json();

        if (result.success) {

            formStatus.textContent =
                "Thank you! Your message has been sent successfully.";

            formStatus.style.color = "#16a34a";

            contactForm.reset();

        } else {

            formStatus.textContent =
                "Unable to send message. Please check your access key.";

            formStatus.style.color = "#dc2626";

        }

    } catch (error) {

        formStatus.textContent =
            "Network error. Please try again later.";

        formStatus.style.color = "#dc2626";

    }

});
