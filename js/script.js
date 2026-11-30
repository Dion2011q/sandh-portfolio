// Jaartal in footer
document.querySelectorAll(".year").forEach(el => {
    el.textContent = new Date().getFullYear();
});

// Mobiel menu
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");

toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Menu sluiten" : "Menu openen");
});

// Menu sluiten na klik op een link
nav?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
    });
});

// Header-stijl bij scrollen
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Actieve menulink markeren op basis van zichtbare section
const links = document.querySelectorAll(".nav ul a");
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            links.forEach(l =>
                l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id)
            );
        }
    });
}, { rootMargin: "-45% 0px -50% 0px" });

document.querySelectorAll("main section[id]").forEach(s => observer.observe(s));