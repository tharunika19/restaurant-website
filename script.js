
function showMessage() {
    alert("Welcome to The Food Studio! Thank you for choosing us.");
}

document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Thank you! Your message has been received.");
});
