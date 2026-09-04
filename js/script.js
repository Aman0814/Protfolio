// ================= NAVBAR =================

const navLinks = document.querySelectorAll(".nav-link");
const navbarCollapse = document.querySelector(".navbar-collapse");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => item.classList.remove("active"));
        link.classList.add("active");

        if (navbarCollapse.classList.contains("show")) {

            const bsCollapse =
                new bootstrap.Collapse(navbarCollapse);

            bsCollapse.hide();
        }

    });

});

const sections = document.querySelectorAll("section[id]");

const setActiveLink = () => {
    let current = "home";

    sections.forEach(section => {
        const top = section.offsetTop - 120;
        const height = section.offsetHeight;
        if (window.scrollY >= top && window.scrollY < top + height) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        const isActive = link.getAttribute("href") === `#${current}`;
        link.classList.toggle("active", isActive);
    });
};

window.addEventListener("scroll", setActiveLink);


// ================= DARK / LIGHT MODE =================

const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
    const icon = themeBtn.querySelector("i");

    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        const isLight = document.body.classList.contains("light-mode");
        icon.classList.remove(isLight ? "bi-moon" : "bi-sun");
        icon.classList.add(isLight ? "bi-sun" : "bi-moon");
        themeBtn.classList.add("is-animating");

        setTimeout(() => {
            themeBtn.classList.remove("is-animating");
        }, 420);
    });
}


// ================= CONTACT FORM =================

const contactForm = document.getElementById("contactForm");
const STORAGE_KEY = "portfolio_contact_messages";

const getSavedMessages = () => {
    try {
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        return Array.isArray(stored) ? stored : [];
    } catch (error) {
        return [];
    }
};

const saveMessages = (messages) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch (error) {
        console.warn("Unable to save contact messages:", error);
    }
};

const renderSavedMessages = () => {
    const savedMessagesList = document.getElementById("savedMessagesList");
    if (!savedMessagesList) return;

    const items = getSavedMessages();

    if (!items.length) {
        savedMessagesList.innerHTML = "<li>No saved messages yet.</li>";
        return;
    }

    savedMessagesList.innerHTML = items
        .slice(0, 5)
        .map((item) => `
            <li>
                <strong>${item.name}</strong><br>
                ${item.subject}<br>
                <small>${new Date(item.sentAt).toLocaleString()}</small>
            </li>
        `)
        .join("");
};

if (contactForm) {
    const successBox = contactForm.querySelector(".form-success");
    const clearBtn = document.getElementById("clearSavedMessages");

    renderSavedMessages();

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const formData = new FormData(contactForm);
        const message = {
            name: (formData.get("name") || "").toString().trim(),
            email: (formData.get("email") || "").toString().trim(),
            subject: (formData.get("subject") || "").toString().trim(),
            message: (formData.get("message") || "").toString().trim(),
            sentAt: new Date().toISOString()
        };

        const savedMessages = getSavedMessages();
        savedMessages.unshift(message);
        saveMessages(savedMessages.slice(0, 5));
        renderSavedMessages();

        successBox.classList.add("is-visible");
        contactForm.reset();

        setTimeout(() => {
            successBox.classList.remove("is-visible");
        }, 2200);
    });

    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            saveMessages([]);
            renderSavedMessages();
        });
    }
}


// ================= TYPED TEXT =================

const typedText = document.querySelector(".typed-text");

if (typedText) {
    const strings = JSON.parse(typedText.dataset.strings.replace(/'/g, '"'));
    let stringIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const typeLoop = () => {
        const currentText = strings[stringIndex];

        if (!deleting) {
            charIndex++;
            typedText.textContent = currentText.slice(0, charIndex);

            if (charIndex === currentText.length) {
                deleting = true;
                setTimeout(typeLoop, 1200);
                return;
            }
        } else {
            charIndex--;
            typedText.textContent = currentText.slice(0, charIndex);

            if (charIndex === 0) {
                deleting = false;
                stringIndex = (stringIndex + 1) % strings.length;
            }
        }

        const speed = deleting ? 60 : 110;
        setTimeout(typeLoop, speed);
    };

    typeLoop();
}


// ================= SKILL BARS =================

const skillBars = document.querySelectorAll(".progress-bar");

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            const value = bar.dataset.percent || bar.style.width || "0%";
            bar.dataset.percent = value;
            bar.style.width = value;
            skillObserver.unobserve(bar);
        }
    });
}, { threshold: 0.35 });

skillBars.forEach((bar) => {
    const value = bar.style.width || bar.dataset.percent || "0%";
    bar.dataset.percent = value;
    bar.style.width = "0%";
    skillObserver.observe(bar);
});


// ================= SCROLL ANIMATION =================

const cards =
    document.querySelectorAll(
        ".project-card, .service-card, .timeline-item, .stat-box"
    );

const observer = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },

    {
        threshold: 0.15
    }

);


cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "all 0.7s ease";

    observer.observe(card);

});

const profileBox = document.querySelector(".profile-box");

if (profileBox) {
    profileBox.addEventListener("mousemove", (event) => {
        const rect = profileBox.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        profileBox.style.transform = `rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg) translateY(-6px)`;
    });

    profileBox.addEventListener("mouseleave", () => {
        profileBox.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0)";
    });
}


// ================= CURRENT YEAR =================

const year = new Date().getFullYear();

document.querySelector(".copyright").innerHTML =
    `© ${year} Aman Shikalgar. All Rights Reserved.`;

const scrollTopBtn = document.getElementById("scrollTopBtn");

if (scrollTopBtn) {
    const toggleScrollTopBtn = () => {
        scrollTopBtn.classList.toggle("is-visible", window.scrollY > 300);
    };

    window.addEventListener("scroll", toggleScrollTopBtn);
    toggleScrollTopBtn();

    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");

if (cursorDot && cursorRing) {
    cursorDot.remove();
    cursorRing.remove();
}

document.body.classList.add("cursor-hidden");

const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalCategory = document.getElementById("modalCategory");
const modalBadge = document.getElementById("modalBadge");
const modalLink = document.getElementById("modalLink");
const modalPreview = document.getElementById("modalPreview");
const modalTags = document.getElementById("modalTags");
const modalClose = document.querySelector(".project-modal-close");

const openProjectModal = (trigger) => {
    if (!modal) return;

    const item = trigger.closest(".project-gallery-item");
    if (!item) return;

    const { title, description, category, link, preview, tags } = item.dataset;
    modalTitle.textContent = title;
    modalDescription.textContent = description;
    modalCategory.textContent = category;
    modalBadge.textContent = category;
    modalLink.href = link;
    modalPreview.className = `project-modal-preview ${preview}`;
    modalTags.innerHTML = "";

    tags.split(",").forEach((tag) => {
        const chip = document.createElement("span");
        chip.className = "project-tech-item";
        chip.textContent = tag.trim();
        modalTags.appendChild(chip);
    });

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
};

document.querySelectorAll(".project-modal-trigger").forEach((button) => {
    button.addEventListener("click", () => openProjectModal(button));
});

if (modalClose) {
    modalClose.addEventListener("click", () => {
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
    });
}

if (modal) {
    modal.addEventListener("click", (event) => {
        if (event.target.dataset.close === "modal") {
            modal.classList.remove("is-open");
            modal.setAttribute("aria-hidden", "true");
        }
    });

    window.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal.classList.contains("is-open")) {
            modal.classList.remove("is-open");
            modal.setAttribute("aria-hidden", "true");
        }
    });
}
