
const filterButtons = document.querySelectorAll(".filter-btn");
const effectItems = document.querySelectorAll(".effect-item");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        // Aktiv filter
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.dataset.filter;

        effectItems.forEach(item => {
            const category = item.dataset.category;

            if (filter === "all" || category === filter) {
                item.classList.remove("hide");

                item.animate(
                    [
                        {
                            opacity: 0,
                            transform: "translateY(25px) scale(0.95)"
                        },
                        {
                            opacity: 1,
                            transform: "translateY(0) scale(1)"
                        }
                    ],
                    {
                        duration: 450,
                        easing: "ease-out"
                    }
                );
            } else {
                item.classList.add("hide");
            }
        });
    });
});

// Navbar scroll effect
window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 80) {
        navbar.style.background = "rgba(5, 7, 17, 0.85)";
        navbar.style.backdropFilter = "blur(15px)";
        navbar.style.borderBottom = "1px solid rgba(255,255,255,0.06)";
    } else {
        navbar.style.background = "transparent";
        navbar.style.backdropFilter = "none";
        navbar.style.borderBottom = "none";
    }
});
