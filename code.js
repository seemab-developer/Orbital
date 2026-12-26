document.addEventListener("DOMContentLoaded", function () {
    // Small mouse movement effect on the Earth scene. Skip it on phones.
    const scene = document.querySelector(".earth-scene");

    if (scene && window.innerWidth > 991) {
        const earthSide = document.querySelector(".earth-side");

        earthSide.addEventListener("mousemove", function (event) {
            const box = earthSide.getBoundingClientRect();
            const moveX = (event.clientX - box.left - box.width / 2) / box.width;
            const moveY = (event.clientY - box.top - box.height / 2) / box.height;

            scene.style.marginLeft = (moveX * 8) + "px";
            scene.style.marginTop = (moveY * 8) + "px";
        });

        earthSide.addEventListener("mouseleave", function () {
            scene.style.marginLeft = "0";
            scene.style.marginTop = "0";
        });
    }

    // Close the Bootstrap menu after someone chooses a link on mobile.
    const menu = document.querySelector("#navMenu");
    const navLinks = document.querySelectorAll("#navMenu .nav-link");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            if (menu && menu.classList.contains("show")) {
                bootstrap.Collapse.getOrCreateInstance(menu).hide();
            }
        });
    });
});
