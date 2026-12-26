function showSidebar() {
    let sidebar = document.querySelector(".sidebar");
    sidebar.style.display = 'flex';
}

function hideSidebar() {
    let sidebar = document.querySelector(".sidebar");
    sidebar.style.display = 'none';
}

let links = document.querySelectorAll('header nav ul li');

function activelink() {

    let currentPage = window.location.hash || "#home";

    links.forEach(link => {

        let anchor = link.querySelector("a");

        link.classList.remove("active");

        if (anchor.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }

    });
}

activelink();

window.addEventListener("hashchange", activelink);