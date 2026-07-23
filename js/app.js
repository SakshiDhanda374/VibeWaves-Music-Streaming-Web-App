/* ==========================
   Loader
========================== */

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    setTimeout(() => {

        loader.classList.add("hide");

    }, 1200);

});

/* ==========================
   Smooth Scroll
========================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

/* ==========================
   Hero Button Hover Effect
========================== */

const getStartedBtn = document.querySelector(".primary-btn");

if (getStartedBtn) {

    getStartedBtn.addEventListener("mouseenter", () => {

        getStartedBtn.style.transform = "translateY(-3px) scale(1.03)";

    });

    getStartedBtn.addEventListener("mouseleave", () => {

        getStartedBtn.style.transform = "translateY(0) scale(1)";

    });

}