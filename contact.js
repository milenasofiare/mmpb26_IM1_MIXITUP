/*
01 – HTML Elements
---------------------------------------
*/

const contactForm = document.getElementById("contact-form");
const contactSuccess = document.getElementById("contact-success");


/*
02 – Submit Contact Form
---------------------------------------
*/

contactForm.addEventListener("submit", function (event) {

    // Prevent the page from reloading or sending data
    event.preventDefault();

    // Hide the form and show the thank-you message
    contactForm.hidden = true;
    contactSuccess.hidden = false;

});