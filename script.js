/*
01 – Light & Dark Mode
---------------------------------------
*/

const root = document.documentElement;
const themeButton = document.getElementById("theme");


// Update the button text

function updateThemeButton() {

    if (root.dataset.theme === "light") {
        themeButton.textContent = "Dark mode.";
    } else {
        themeButton.textContent = "Light mode.";
    }

}


// Switch between light and dark mode

if (themeButton) {

    updateThemeButton();

    themeButton.addEventListener("click", function () {

        if (root.dataset.theme === "light") {
            root.dataset.theme = "dark";
        } else {
            root.dataset.theme = "light";
        }

        // Save the selected colour mode

        try {
            localStorage.setItem("mix-theme", root.dataset.theme);
        } catch (error) {
            // The switch still works if storage is unavailable.
        }

        updateThemeButton();

    });

}


/*
02 – Mobile Navigation
---------------------------------------
*/

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("header nav");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navigation.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

}


/*
03 – Back Buttons
---------------------------------------
*/

const backButtons = document.querySelectorAll("[data-back]");

backButtons.forEach(function (button) {

    button.addEventListener("click", function (event) {

        if (window.history.length > 1) {
            event.preventDefault();
            window.history.back();
        }

    });

});