document.addEventListener("DOMContentLoaded", () => {

    const loader = document.getElementById("loader");

    // Remove loader after its animation
    window.addEventListener("load", () => {

        setTimeout(() => {

            if (loader) {
                loader.remove();
            }

        }, 3300);

    });

});

document.addEventListener("DOMContentLoaded", () => {
  const yearElement = document.getElementById("footerYear");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});