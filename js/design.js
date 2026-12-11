/* =====================================
   DESIGN PAGE INTERACTIONS
===================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* =====================================
       THEME ICON
    ===================================== */

  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.querySelector(".theme-icon");

  function updateThemeIcon() {
    const currentTheme = document.documentElement.getAttribute("data-theme");

    if (themeIcon) {
      themeIcon.textContent = currentTheme === "dark" ? "☀" : "☾";
    }
  }

  updateThemeIcon();

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      setTimeout(updateThemeIcon, 50);
    });
  }

  /* =====================================
       MOUSE PARALLAX
    ===================================== */

  const heroVisual = document.querySelector(".hero-visual");

  const floatingElements = document.querySelectorAll(
    ".visual-star, .floating-sticker, .mini-project, .orbit-badge",
  );

  if (heroVisual && window.matchMedia("(pointer: fine)").matches) {
    heroVisual.addEventListener("mousemove", (event) => {
      const rect = heroVisual.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      floatingElements.forEach((element, index) => {
        const intensity = (index + 1) * 8;

        element.style.setProperty("--mouse-x", `${x * intensity}px`);

        element.style.setProperty("--mouse-y", `${y * intensity}px`);
      });
    });

    heroVisual.addEventListener("mouseleave", () => {
      floatingElements.forEach((element) => {
        element.style.setProperty("--mouse-x", "0px");
        element.style.setProperty("--mouse-y", "0px");
      });
    });
  }

  /* =====================================
       MOBILE MENU
    ===================================== */

  const menuToggle = document.querySelector(".mobile-menu-toggle");
  const nav = document.querySelector(".design-nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      nav.classList.toggle("mobile-open");
      menuToggle.classList.toggle("menu-open");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("mobile-open");
        menuToggle.classList.remove("menu-open");
      });
    });
  }

  /* =====================================
       HERO ENTRANCE
    ===================================== */

  document.body.classList.add("page-loaded");
});

/* =====================================
   SCROLL REVEAL
===================================== */

const revealElements = document.querySelectorAll("[data-reveal]");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");

        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px",
  },
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

/* =====================================
   VELORA SCROLL EXPERIENCE
===================================== */

const veloraRevealElements = document.querySelectorAll(
  ".velora-experience .v-reveal, " +
    ".velora-experience .v-image-reveal, " +
    ".velora-experience .v-product-reveal, " +
    ".velora-experience .v-pop, " +
    ".velora-experience .v-title-reveal",
);

const veloraObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("v-visible");

        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
    rootMargin: "0px 0px -60px 0px",
  },
);

veloraRevealElements.forEach((element) => {
  veloraObserver.observe(element);
});

/* =====================================
   VELORA IMAGE PARALLAX
===================================== */

const veloraMainImage = document.querySelector(".velora-main-image img");

let veloraScrollTicking = false;

function updateVeloraParallax() {
  if (!veloraMainImage) return;

  const stage = document.querySelector(".velora-main-stage");

  if (!stage) return;

  const rect = stage.getBoundingClientRect();

  const windowHeight = window.innerHeight;

  if (rect.bottom > 0 && rect.top < windowHeight) {
    const progress = (windowHeight - rect.top) / (windowHeight + rect.height);

    const movement = (progress - 0.5) * 35;

    veloraMainImage.style.translate = `0 ${movement}px`;
  }

  veloraScrollTicking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (!veloraScrollTicking) {
      window.requestAnimationFrame(updateVeloraParallax);

      veloraScrollTicking = true;
    }
  },
  { passive: true },
);

/* =====================================
   VELORA LIGHTBOX
===================================== */

const veloraLightbox = document.getElementById("veloraLightbox");
const veloraLightboxImage = document.getElementById("veloraLightboxImage");
const veloraLightboxClose = document.getElementById("veloraLightboxClose");

const veloraImages = document.querySelectorAll(".velora-lightbox-trigger");

function closeVeloraLightbox() {
  veloraLightbox.classList.remove("active");

  document.body.style.overflow = "";
}

veloraImages.forEach((image) => {
  image.addEventListener("click", () => {
    veloraLightboxImage.src = image.src;

    veloraLightboxImage.alt = image.alt;

    veloraLightbox.classList.add("active");

    document.body.style.overflow = "hidden";
  });
});

veloraLightboxClose.addEventListener("click", closeVeloraLightbox);

veloraLightbox.addEventListener("click", (event) => {
  if (event.target === veloraLightbox) {
    closeVeloraLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeVeloraLightbox();
  }
});

/* =====================================
   MY WORKS — SCROLL REVEAL
===================================== */

const worksRevealElements = document.querySelectorAll(
  ".my-works [data-reveal]",
);

const worksRevealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");

        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px",
  },
);

worksRevealElements.forEach((element) => {
  worksRevealObserver.observe(element);
});

/* =====================================
   MY WORKS — HORIZONTAL SCROLL
===================================== */

const horizontalWorkSections = document.querySelectorAll(".work-horizontal");

let horizontalWorkTicking = false;

function updateHorizontalWork() {
  horizontalWorkSections.forEach((section) => {
    const sticky = section.querySelector(".work-horizontal-sticky");

    const track = section.querySelector(
      ".social-posts-track, .presentation-pages-track",
    );

    const opening = section.querySelector(
      ".social-opening, .presentation-opening",
    );

    const scene = section.querySelector(
      ".social-posts-scene, .presentation-pages-scene",
    );

    if (!sticky || !track || !opening || !scene) return;

    const rect = section.getBoundingClientRect();

    const totalScroll = section.offsetHeight - window.innerHeight;

    if (totalScroll <= 0) return;

    const progress = Math.min(1, Math.max(0, -rect.top / totalScroll));

    const openingProgress = Math.min(1, Math.max(0, progress / 0.35));

    const galleryProgress = Math.min(1, Math.max(0, (progress - 0.35) / 0.65));

    opening.style.opacity = 1 - openingProgress;

    opening.style.transform = `translateY(${-openingProgress * 80}px) scale(${1 - openingProgress * 0.12})`;

    scene.style.opacity = openingProgress;

    scene.style.visibility = openingProgress > 0.01 ? "visible" : "hidden";

    const maxMove = Math.max(0, track.scrollWidth - window.innerWidth + 100);

    track.style.transform = `translate3d(${-galleryProgress * maxMove}px, -50%, 0)`;
  });

  horizontalWorkTicking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (!horizontalWorkTicking) {
      requestAnimationFrame(updateHorizontalWork);

      horizontalWorkTicking = true;
    }
  },
  { passive: true },
);

window.addEventListener("resize", updateHorizontalWork);

updateHorizontalWork();

/* =====================================
   MY WORKS — IMAGE LIGHTBOX
===================================== */

const worksLightbox = document.getElementById("worksLightbox");

const worksLightboxImage = document.getElementById("worksLightboxImage");

const worksLightboxClose = document.getElementById("worksLightboxClose");

const worksLightboxTriggers = document.querySelectorAll(
  ".work-lightbox-trigger",
);

function closeWorksLightbox() {
  if (!worksLightbox) return;

  worksLightbox.classList.remove("active");

  document.body.style.overflow = "";
}

worksLightboxTriggers.forEach((image) => {
  image.addEventListener("click", () => {
    if (!worksLightbox || !worksLightboxImage) return;

    worksLightboxImage.src = image.src;

    worksLightboxImage.alt = image.alt;

    worksLightbox.classList.add("active");

    document.body.style.overflow = "hidden";
  });
});

if (worksLightboxClose) {
  worksLightboxClose.addEventListener("click", closeWorksLightbox);
}

if (worksLightbox) {
  worksLightbox.addEventListener("click", (event) => {
    if (event.target === worksLightbox) {
      closeWorksLightbox();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeWorksLightbox();
  }
});



/* =====================================
   WHATSAPP CONTACT FORM
===================================== */

const whatsappForm = document.getElementById("whatsappForm");

if (whatsappForm) {
  whatsappForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("whatsappName").value.trim();
    const subject = document.getElementById("whatsappSubject").value;
    const message = document.getElementById("whatsappMessage").value.trim();

    const phoneNumber = "201023633165";

    const whatsappMessage = `
Hello Esraa! 👋

My name is: ${name}

I'm interested in: ${subject}

Message:
${message}
    `.trim();

    const whatsappURL =
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");
  });
}

/* =====================================
   FOOTER YEAR
===================================== */

const footerYear = document.getElementById("footerYear");

if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}

/* =========================================
   DESIGN CONTACT FORM — WEB3FORMS
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.querySelector(".contact-form");

  if (!contactForm) return;

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const button = contactForm.querySelector(".email-submit");
    const buttonText = button.querySelector("span:first-child");

    const originalText = buttonText.textContent;

    button.disabled = true;
    buttonText.textContent = "Sending...";

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: new FormData(contactForm),
        }
      );

      const result = await response.json();

      if (result.success) {
        alert("Your message has been sent successfully! 💗");
        contactForm.reset();
      } else {
        alert("Something went wrong. Please try again.");
      }

    } catch (error) {
      alert("Connection error. Please try again.");
    }

    button.disabled = false;
    buttonText.textContent = originalText;
  });
});