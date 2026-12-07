document.addEventListener("DOMContentLoaded", () => {
    const html = document.documentElement;

    // YEAR
    document.getElementById("year").textContent = new Date().getFullYear();

    // THEME TOGGLE (remembered between visits)
    const themeBtn = document.getElementById("themeToggle");
    const setTheme = (theme) => {
        html.setAttribute("data-bs-theme", theme);
        themeBtn.innerHTML = theme === "dark"
            ? '<i class="bi bi-sun"></i>'
            : '<i class="bi bi-moon-stars"></i>';
        try { localStorage.setItem("theme", theme); } catch (e) {}
    };
    let saved = "dark";
    try { saved = localStorage.getItem("theme") || "dark"; } catch (e) {}
    setTheme(saved);
    themeBtn.addEventListener("click", () =>
        setTheme(html.getAttribute("data-bs-theme") === "dark" ? "light" : "dark")
    );

    // TYPING EFFECT
    const words = ["websites.", "databases.", "systems.", "ideas into reality."];
    const typed = document.getElementById("typed");
    let w = 0, c = 0, deleting = false;
    (function type() {
        const word = words[w];
        typed.textContent = word.substring(0, c);
        if (!deleting && c < word.length) { c++; setTimeout(type, 100); }
        else if (!deleting) { deleting = true; setTimeout(type, 1500); }
        else if (c > 0) { c--; setTimeout(type, 50); }
        else { deleting = false; w = (w + 1) % words.length; setTimeout(type, 300); }
    })();

    // NAVBAR SCROLL + ACTIVE LINK + BACK TO TOP
    const navbar = document.getElementById("mainNavbar");
    const toTop = document.getElementById("toTop");
    const sections = document.querySelectorAll("section[id], header[id]");
    const links = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        navbar.classList.toggle("scrolled", window.scrollY > 50);
        toTop.style.display = window.scrollY > 400 ? "block" : "none";

        let current = "home";
        sections.forEach((s) => {
            if (window.scrollY >= s.offsetTop - 120) current = s.id;
        });
        links.forEach((l) =>
            l.classList.toggle("active", l.getAttribute("href") === "#" + current)
        );
    });
    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    // CLOSE MOBILE MENU AFTER CLICK
    const menu = document.getElementById("navMenu");
    links.forEach((l) =>
        l.addEventListener("click", () => {
            if (menu.classList.contains("show")) {
                bootstrap.Collapse.getOrCreateInstance(menu).hide();
            }
        })
    );

    // SKILL BARS ANIMATE WHEN VISIBLE
    const bars = document.querySelectorAll(".progress-bar");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                e.target.style.width = e.target.dataset.level + "%";
                observer.unobserve(e.target);
            }
        });
    }, { threshold: 0.4 });
    bars.forEach((b) => observer.observe(b));

    // PROJECT FILTER
    const filterBtns = document.querySelectorAll(".filter-btn");
    const projects = document.querySelectorAll(".project-item");
    filterBtns.forEach((btn) =>
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            const f = btn.dataset.filter;
            projects.forEach((p) =>
                p.classList.toggle("hide", f !== "all" && p.dataset.category !== f)
            );
        })
    );

    // CONTACT FORM (opens the visitor's email app)
    const form = document.getElementById("contactForm");
    const alertBox = document.getElementById("formAlert");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const subject = form.subject.value.trim();
        const message = form.message.value.trim();

        if (!name || !email || !subject || !message || !form.email.checkValidity()) {
            alertBox.className = "alert alert-danger";
            alertBox.textContent = "Please complete all fields with a valid email.";
            return;
        }

        alertBox.className = "alert alert-success";
        alertBox.textContent = "Opening your email app...";

        const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
        window.location.href =
            `mailto:djhayo045@email.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        form.reset();
    });
});