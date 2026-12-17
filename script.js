/*
  Sangza Trade Solutions - small site interactions.
  Enquiry form submissions are handled by FormSubmit and sent to info.sangza@gmail.com.
  IMPORTANT: FormSubmit will send an activation email to this address after the first test enquiry.
  Open that email and click its activation link before the form can deliver enquiries.
*/
const BUSINESS_EMAIL = "info.sangza@gmail.com";
const BUSINESS_PHONE = "YOUR_PHONE_NUMBER";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${BUSINESS_EMAIL}`;

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const emailDisplay = document.getElementById("contact-email");
const phoneDisplay = document.getElementById("contact-phone");

emailDisplay.innerHTML = `<a href="mailto:${BUSINESS_EMAIL}">${BUSINESS_EMAIL}</a>`;
if (BUSINESS_PHONE !== "YOUR_PHONE_NUMBER") {
  phoneDisplay.innerHTML = `<a href="tel:${BUSINESS_PHONE.replace(/[^+\d]/g, "")}">${BUSINESS_PHONE}</a>`;
}

const quoteForm = document.getElementById("quote-form");
quoteForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const note = document.getElementById("form-note");
  const submitButton = quoteForm.querySelector('button[type="submit"]');
  const originalButtonText = submitButton.innerHTML;

  note.textContent = "Sending your enquiry...";
  note.style.color = "";
  submitButton.disabled = true;
  submitButton.textContent = "Sending...";

  const formData = new FormData(quoteForm);
  formData.append("_subject", "New website tiling enquiry - Sangza Trade Solutions");
  formData.append("_template", "table");
  formData.append("_captcha", "true");

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: formData
    });
    const result = await response.json();

    if (!response.ok || result.success !== "true") {
      throw new Error(result.message || "The enquiry could not be sent.");
    }

    note.textContent = "Thank you! Your enquiry has been sent successfully. We will be in touch.";
    quoteForm.reset();
  } catch (error) {
    note.textContent = "Sorry, we couldn't send your enquiry. Please email info.sangza@gmail.com directly.";
    note.style.color = "#a04432";
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = originalButtonText;
  }
});
