document.addEventListener("DOMContentLoaded", () => {

    const cursorGlow = document.getElementById("cursorGlow");

    const cards = document.querySelectorAll(".choice-card");


    // CURSOR LIGHT EFFECT

    if (
        cursorGlow &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {

        window.addEventListener("mousemove", (event) => {

            cursorGlow.style.left = `${event.clientX}px`;
            cursorGlow.style.top = `${event.clientY}px`;

        });

    }


    // CARD LIGHT FOLLOW EFFECT

    cards.forEach((card) => {

        card.addEventListener("mousemove", (event) => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);

        });

    });

});