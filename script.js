const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();
    formFeedback.textContent = "تم التحقق من النموذج بنجاح!";
    contactForm.reset();
});