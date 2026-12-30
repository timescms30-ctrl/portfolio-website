// Sales Growth Academy - Landing Page JavaScript

// Update the footer year automatically.
document.getElementById("year").textContent = new Date().getFullYear();

// Demo form interaction.
// This only validates the form and displays a message in the browser.
// To actually collect leads, connect the form to a backend, CRM, or form service.
const leadForm = document.getElementById("leadForm");
const formMessage = document.getElementById("formMessage");

leadForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!leadForm.checkValidity()) {
        leadForm.reportValidity();
        return;
    }

    const name = document.getElementById("fullName").value.trim();

    formMessage.textContent =
        `Thanks${name ? ", " + name : ""}! Your demo form is working. Connect it to a lead collection service to receive submissions.`;

    leadForm.reset();
});
