const menuBtn = document.getElementById("menu-btn");
const navlinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
    navlinks.classList.toggle("open");

    const isOpen = navlinks.classList.contains("open");
    menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
})

navlinks.addEventListener("click", (e) => {
    navlinks.classList.remove("open");
    menuBtnIcon.setAttribute("class", "ri-menu-line");
});

const sr = ScrollReveal(); 

const scrollRevealOption = {
    distance: "50px",
    origin: "bottom",
    duration: 1000,
};

sr.reveal(".header_container h1", {
    ...scrollRevealOption,
});

sr.reveal(".header_container p", {
    ...scrollRevealOption,
    delay: 500,
});

sr.reveal(".header_container form", {
    ...scrollRevealOption,
    delay: 1000,
});

sr.reveal(".feature_card", {
    duration: 1000,
    interval: 500,
})

sr.reveal(".destination_card", {
    ...scrollRevealOption,
    interval: 500,
})

ScrollReveal().reveal(".package__card", {
  ...scrollRevealOption,
  interval: 500,
});

const swiper = new Swiper(".swiper", {
  slidesPerView: "auto",
  spaceBetween: 20,
  pagination: {
    el: ".swiper-pagination",
  },
});
