document.addEventListener("DOMContentLoaded", () => {
    const menuButton = document.getElementById("mobileMenuToggle");
    const nav = document.querySelector(".coding-nav");

    if (!menuButton || !nav) return;

    function closeMenu() {
        menuButton.classList.remove("active");
        nav.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
    }

    menuButton.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("active");

        menuButton.classList.toggle("active", isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu after clicking a navigation link
    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    // Close menu when clicking outside
    document.addEventListener("click", event => {
        if (
            !nav.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {
            closeMenu();
        }
    });

    // Close menu with Escape
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });
});


document.addEventListener("DOMContentLoaded", () => {
  const downloadBtn = document.querySelector(".header-hire");

  if (!downloadBtn) return;

  downloadBtn.addEventListener("click", async (event) => {
    event.preventDefault();

    const response = await fetch(downloadBtn.href);

    if (!response.ok) {
      alert("Unable to download CV. Please try again.");
      return;
    }

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "Esraa-Hamada-CV.pdf";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  });
});



/* =========================================
   HERO — PAGE LOAD ANIMATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".editorial-hero");

  if (!hero) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducedMotion) {
    hero.classList.add("is-loaded");
    return;
  }

  // Trigger animations after page content is ready
  requestAnimationFrame(() => {
    hero.classList.add("is-loaded");
  });
});


/* =========================================
   ABOUT — SCROLL REVEAL
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".about-section");

  if (!section) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Show everything when reduced motion is enabled
  if (reducedMotion) {
    section.classList.add("is-animated");
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          section.classList.add("is-animated");
          observer.unobserve(section);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px",
    }
  );

  observer.observe(section);
});

/* =========================================
   SKILLS — CINEMATIC SCROLL ANIMATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".skills-section");

  if (!section) return;

  const cards = [...section.querySelectorAll(".skill-card")];

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Reduced motion support
  if (reducedMotion) {
    section.classList.add("is-animated");

    cards.forEach((card) => {
      card.classList.add("is-visible");
    });

    return;
  }

  // Staggered animation delay
  cards.forEach((card, index) => {
    card.style.setProperty(
      "--skill-delay",
      `${index * 130}ms`
    );
  });

  // Observe section first
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          section.classList.add("is-animated");

          // Start observing cards after section activation
          cards.forEach((card) => cardObserver.observe(card));

          sectionObserver.unobserve(section);
        }
      });
    },
    {
      threshold: 0.08,
    }
  );

  // Reveal cards individually
  const cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");

          cardObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -45px 0px",
    }
  );

  sectionObserver.observe(section);

  // 3D Mouse Tilt
  const canTilt = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (!canTilt) return;

  cards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      if (!card.classList.contains("is-visible")) return;

      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateY = ((x - centerX) / centerX) * 3;
      const rotateX = ((centerY - y) / centerY) * 3;

      card.style.setProperty(
        "--tilt-x",
        `${rotateX}deg`
      );

      card.style.setProperty(
        "--tilt-y",
        `${rotateY}deg`
      );
    });

    card.addEventListener("mouseleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });
});


/* ========================================
   PROJECT FILTERS
======================================== */

document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".project-filter");
  const projectCards = document.querySelectorAll(".project-card");

  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;

      filterButtons.forEach((btn) => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      projectCards.forEach((card) => {
        const category = card.dataset.category;

        const shouldShow =
          selectedFilter === "all" || category === selectedFilter;

        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });
});




/* =========================================
   PROJECTS — CINEMATIC SCROLL ANIMATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".projects-section");

  if (!section) return;

  const cards = [...section.querySelectorAll(".project-card")];

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Reduced Motion Support
  if (reducedMotion) {
    section.classList.add("is-animated");

    cards.forEach((card) => {
      card.classList.add("is-visible");
    });

    return;
  }

  // Add stagger delay
  cards.forEach((card, index) => {
    card.style.setProperty(
      "--project-delay",
      `${index * 140}ms`
    );
  });

  // Observe the entire section
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          section.classList.add("is-animated");
          sectionObserver.unobserve(section);
        }
      });
    },
    {
      threshold: 0.08,
    }
  );

  sectionObserver.observe(section);

  // Observe individual cards
  const cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          cardObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  cards.forEach((card) => {
    cardObserver.observe(card);
  });

  // =====================================
  // 3D MOUSE TILT EFFECT
  // =====================================

  const canTilt = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (!canTilt) return;

  cards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      if (!card.classList.contains("is-visible")) return;

      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateY = ((x - centerX) / centerX) * 3;
      const rotateX = ((centerY - y) / centerY) * 3;

      card.style.setProperty(
        "--tilt-x",
        `${rotateX}deg`
      );

      card.style.setProperty(
        "--tilt-y",
        `${rotateY}deg`
      );
    });

    card.addEventListener("mouseleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });
});


/* ==========================================
   CERTIFICATES — SCROLL ANIMATIONS
========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".certificates-section");
  if (!section) return;

  const grid = section.querySelector(".certificates-grid");
  const cards = [...section.querySelectorAll(".certificate-card")];

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducedMotion) {
    section.classList.add("is-animated");
    cards.forEach(card => card.classList.add("is-visible"));
    return;
  }

  section.classList.add("motion-ready");

  // Section entrance animation
  const sectionObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          section.classList.add("is-animated");
          sectionObserver.unobserve(section);
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  sectionObserver.observe(section);

  // Reveal cards when they enter the visible horizontal area
  const cardObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          cardObserver.unobserve(entry.target);
        }
      });
    },
    {
      root: grid,
      threshold: 0.2
    }
  );

  cards.forEach((card, index) => {
    card.style.setProperty(
      "--certificate-delay",
      `${index * 100}ms`
    );

    cardObserver.observe(card);
  });

  // Horizontal scrolling with Shift + Mouse Wheel only
  grid.addEventListener(
    "wheel",
    event => {
      if (event.shiftKey) {
        event.preventDefault();
        grid.scrollLeft += event.deltaY;
      }
    },
    { passive: false }
  );

  // Mouse drag to scroll horizontally
  let isDragging = false;
  let startX = 0;
  let scrollStart = 0;

  grid.addEventListener("mousedown", event => {
    if (event.button !== 0) return;

    isDragging = true;
    startX = event.pageX;
    scrollStart = grid.scrollLeft;
  });

  window.addEventListener("mousemove", event => {
    if (!isDragging) return;

    const distance = event.pageX - startX;
    grid.scrollLeft = scrollStart - distance;
  });

  window.addEventListener("mouseup", () => {
    isDragging = false;
  });

});

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const button = contactForm.querySelector(".contact-submit-btn");
    const buttonText = button.querySelector("span:first-child");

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
    buttonText.textContent = "Send Message";
  });
}

/* =========================================
   WHATSAPP CONTACT
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const whatsappButton = document.getElementById("whatsappSendBtn");
  const whatsappMessage = document.getElementById("whatsappMessage");

  if (!whatsappButton || !whatsappMessage) return;

  whatsappButton.addEventListener("click", () => {
    const message = whatsappMessage.value.trim();

    if (!message) {
      alert("Please write your message first! 💗");
      whatsappMessage.focus();
      return;
    }

    const phoneNumber = "201023633165";

    const whatsappURL =
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  });
});