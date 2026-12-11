document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".choice-card");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    cards.forEach((card) => {

        card.addEventListener("click", (event) => {

            if (prefersReducedMotion) {
                return;
            }

            const destination = card.getAttribute("href");

            if (!destination) {
                return;
            }

            event.preventDefault();

            card.classList.add("is-selected");

            document.body.classList.add("page-transition");

            setTimeout(() => {
                window.location.href = destination;
            }, 450);

        });

    });

});