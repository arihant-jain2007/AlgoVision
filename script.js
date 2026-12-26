
const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");
const navigationButtons = document.querySelectorAll("[data-go]");

function showPage(pageId) {
    pages.forEach(page => {
        page.classList.remove("active-page");
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active-page");

    const activeLink = document.querySelector(
        `.nav-link[data-page="${pageId}"]`
    );

    if (activeLink) {
        activeLink.classList.add("active");
    }
}

navLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();
        showPage(this.dataset.page);
    });
});

navigationButtons.forEach(button => {
    button.addEventListener("click", function() {
        showPage(this.dataset.go);
    });
});
