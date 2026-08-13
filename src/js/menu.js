const menuBar = document.querySelector(".icon-mobile img");

menuBar.addEventListener("click",function(e) {
    e.preventDefault();
    let menuMobile = document.querySelector(".menu-mobile ul");
    menuMobile.classList.toggle("show-menu");
});