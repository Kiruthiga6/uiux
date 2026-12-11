// =====================================
// LAX360 - COMPLETE JAVASCRIPT
// =====================================


// 1. MOBILE MENU

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
        navLinks.classList.toggle("show");
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("show");
        });
    });
}


// 2. SEARCH FUNCTION (search bar inside the website)

const searchButton = document.getElementById("searchButton");
const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");
const searchClear = document.getElementById("searchClear");
const searchClose = document.getElementById("searchClose");
const searchResults = document.getElementById("searchResults");
const searchEmpty = document.getElementById("searchEmpty");
const searchCount = document.getElementById("searchCount");
const searchSuggestions = document.getElementById("searchSuggestions");
const searchForm = document.getElementById("searchForm");

if (searchButton && searchPanel && searchInput) {

    // Collect every product card on the page
    const searchItems = Array.from(
        document.querySelectorAll(".product-card")
    ).map(function (card) {

        const name = card.querySelector("h3")?.textContent.trim() || "";
        const brand = card.querySelector(".product-brand")?.textContent.trim() || "";
        const image = card.querySelector("img")?.getAttribute("src") || "";

        return {
            card: card,
            name: name,
            brand: brand,
            image: image,
            text: (name + " " + brand).toLowerCase()
        };

    });

    function openSearch() {
        searchPanel.classList.add("open");
        searchPanel.setAttribute("aria-hidden", "false");
        searchButton.setAttribute("aria-expanded", "true");

        // close the mobile menu if it is open
        if (navLinks) navLinks.classList.remove("show");

        setTimeout(function () {
            searchInput.focus();
        }, 250);
    }

    function closeSearch() {
        searchPanel.classList.remove("open");
        searchPanel.setAttribute("aria-hidden", "true");
        searchButton.setAttribute("aria-expanded", "false");
    }

    function showResults() {

        const query = searchInput.value.toLowerCase().trim();

        searchResults.innerHTML = "";
        searchEmpty.classList.remove("show");
        searchCount.textContent = "";
        searchClear.classList.toggle("show", query.length > 0);

        if (query === "") {
            searchSuggestions.style.display = "";
            return;
        }

        searchSuggestions.style.display = "none";

        const words = query.split(/\s+/);

        const matches = searchItems.filter(function (item) {
            return words.every(function (word) {
                return item.text.includes(word);
            });
        });

        if (matches.length === 0) {
            searchEmpty.classList.add("show");
            return;
        }

        searchCount.textContent =
            matches.length + (matches.length === 1 ? " product found" : " products found");

        matches.forEach(function (item) {

            const result = document.createElement("button");
            result.type = "button";
            result.className = "search-result";

            const img = document.createElement("img");
            img.src = item.image;
            img.alt = item.name;

            const info = document.createElement("div");

            const brand = document.createElement("span");
            brand.textContent = item.brand;

            const title = document.createElement("strong");
            title.textContent = item.name;

            info.appendChild(brand);
            info.appendChild(title);

            const arrow = document.createElement("i");
            arrow.className = "fa-solid fa-arrow-right";

            result.appendChild(img);
            result.appendChild(info);
            result.appendChild(arrow);

            result.addEventListener("click", function () {

                closeSearch();

                item.card.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

                item.card.classList.add("search-highlight");

                setTimeout(function () {
                    item.card.classList.remove("search-highlight");
                }, 2500);

            });

            searchResults.appendChild(result);

        });

    }

    searchButton.addEventListener("click", function () {
        if (searchPanel.classList.contains("open")) {
            closeSearch();
        } else {
            openSearch();
        }
    });

    searchClose.addEventListener("click", closeSearch);

    searchClear.addEventListener("click", function () {
        searchInput.value = "";
        showResults();
        searchInput.focus();
    });

    searchInput.addEventListener("input", showResults);

    searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const firstResult = searchResults.querySelector(".search-result");
        if (firstResult) firstResult.click();
    });

    searchSuggestions.querySelectorAll("button").forEach(function (chip) {
        chip.addEventListener("click", function () {
            searchInput.value = chip.dataset.search;
            showResults();
            searchInput.focus();
        });
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeSearch();
    });

    // click outside the header closes the search bar
    document.addEventListener("click", function (event) {
        if (
            searchPanel.classList.contains("open") &&
            !event.target.closest(".navbar")
        ) {
            closeSearch();
        }
    });

    // opening the mobile menu closes the search bar
    if (menuButton) {
        menuButton.addEventListener("click", closeSearch);
    }

}


// 3. NEWSLETTER

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        alert("Thank you for subscribing to LAX360!");

        newsletterForm.reset();

    });

}


// 4. FAQ ACCORDION

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function (item) {

    const question = item.querySelector(".faq-question");

    if (!question) return;

    question.addEventListener("click", function () {

        const isOpen = item.classList.contains("active");

        faqItems.forEach(function (otherItem) {

            otherItem.classList.remove("active");

            const otherQuestion =
                otherItem.querySelector(".faq-question");

            if (otherQuestion) {
                otherQuestion.setAttribute("aria-expanded", "false");
            }

        });

        if (!isOpen) {

            item.classList.add("active");

            question.setAttribute("aria-expanded", "true");

        }

    });

});


// 5. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".category-card, .product-card, .brand-card, .section-heading, .why-card"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.animate(
                    [
                        {
                            opacity: 0,
                            transform: "translateY(30px)"
                        },
                        {
                            opacity: 1,
                            transform: "translateY(0)"
                        }
                    ],
                    {
                        duration: 700,
                        easing: "ease-out",
                        fill: "both"
                    }
                );

                revealObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });

}


// 6. BACK TO TOP BUTTON

const backToTop = document.createElement("button");

backToTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

backToTop.className = "back-to-top";
backToTop.style.display = "none";

document.body.appendChild(backToTop);

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {
        backToTop.style.display = "flex";
    } else {
        backToTop.style.display = "none";
    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 7. FOOTER YEAR

const yearElement = document.querySelector(".current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// 8. ANIMATED STATISTICS COUNTER

const counters = document.querySelectorAll(".counter");

if ("IntersectionObserver" in window) {

    const counterObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                const counter = entry.target;
                const target = Number(counter.dataset.target);

                let current = 0;

                const increment = Math.max(1, Math.ceil(target / 100));

                const timer = setInterval(function () {

                    current += increment;

                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }

                    counter.textContent =
                        current.toLocaleString("en-IN");

                }, 20);

                counterObserver.unobserve(counter);

            }

        });

    }, {
        threshold: 0.5
    });

    counters.forEach(function (counter) {
        counterObserver.observe(counter);
    });

}


// 9. SCROLL PROGRESS BAR

window.addEventListener("scroll", function () {

    const progressBar = document.getElementById("scrollProgress");

    if (!progressBar) return;

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = scrollHeight > 0
        ? (scrollTop / scrollHeight) * 100
        : 0;

    progressBar.style.width = progress + "%";

});


// 10. CONTACT FORM (contact.html)

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const formMessage = document.getElementById("formMessage");

    function setFieldError(field, message) {
        const wrapper = field.closest(".form-group");
        const error = wrapper.querySelector(".field-error");
        wrapper.classList.toggle("has-error", message !== "");
        error.textContent = message;
    }

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = contactForm.elements["name"];
        const phone = contactForm.elements["phone"];
        const email = contactForm.elements["email"];
        const subject = contactForm.elements["subject"];
        const message = contactForm.elements["message"];

        let valid = true;

        setFieldError(name, "");
        setFieldError(phone, "");
        setFieldError(email, "");
        setFieldError(subject, "");
        setFieldError(message, "");

        if (name.value.trim().length < 2) {
            setFieldError(name, "Please enter your name.");
            valid = false;
        }

        if (!/^[0-9+\-\s]{10,15}$/.test(phone.value.trim())) {
            setFieldError(phone, "Please enter a valid phone number.");
            valid = false;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
            setFieldError(email, "Please enter a valid email address.");
            valid = false;
        }

        if (subject.value === "") {
            setFieldError(subject, "Please choose a subject.");
            valid = false;
        }

        if (message.value.trim().length < 10) {
            setFieldError(message, "Please write at least 10 characters.");
            valid = false;
        }

        if (!valid) {
            formMessage.className = "form-message error show";
            formMessage.textContent = "Please fix the highlighted fields.";
            return;
        }

        // Frontend only: open the visitor's email app with the message filled in
        const body =
            "Name: " + name.value.trim() + "\n" +
            "Phone: " + phone.value.trim() + "\n" +
            "Email: " + email.value.trim() + "\n\n" +
            message.value.trim();

        window.location.href =
            "mailto:support@lax360.in" +
            "?subject=" + encodeURIComponent(subject.value) +
            "&body=" + encodeURIComponent(body);

        formMessage.className = "form-message success show";
        formMessage.textContent =
            "Thank you! Your email app is opening with your message. Just press Send.";

        contactForm.reset();

    });

}


// WEBSITE LOADED

console.log("LAX360 Website Loaded Successfully!");