/*
  Sangza Trade Solutions - shared interactions for all pages.
  Contact form submissions are handled by Web3Forms.
  Replace YOUR_WEB3FORMS_ACCESS_KEY in contact.html with the access key
  generated at https://web3forms.com/
*/

const BUSINESS_EMAIL = "info.sangza@gmail.com";
const BUSINESS_PHONE = "YOUR_PHONE_NUMBER"; // Replace when the business phone number is confirmed.
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

document.querySelectorAll(".current-year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const emailDisplay = document.getElementById("contact-email");
const phoneDisplay = document.getElementById("contact-phone");
if (emailDisplay) emailDisplay.innerHTML = `<a href="mailto:${BUSINESS_EMAIL}">${BUSINESS_EMAIL}</a>`;
if (phoneDisplay && BUSINESS_PHONE !== "YOUR_PHONE_NUMBER") {
  phoneDisplay.innerHTML = `<a href="tel:${BUSINESS_PHONE.replace(/[^+\\d]/g, "")}">${BUSINESS_PHONE}</a>`;
}

const quoteForm = document.getElementById("quote-form");
if (quoteForm) {
  quoteForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const note = document.getElementById("form-note");
    const submitButton = quoteForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.innerHTML;
    const accessKey = quoteForm.querySelector('input[name="access_key"]')?.value.trim();

    if (!accessKey || accessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
      note.textContent = "The contact form is nearly ready. Add your Web3Forms access key before publishing.";
      note.style.color = "#a04432";
      return;
    }

    note.textContent = "Sending your enquiry...";
    note.style.color = "";
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(quoteForm)
      });

      const result = await response.json();
      const succeeded = response.ok && result.success === true;

      if (!succeeded) {
        throw new Error(result.message || result.body?.message || "The enquiry could not be sent.");
      }

      note.textContent = result.message || result.body?.message || "Thank you! Your enquiry has been sent successfully. We will be in touch.";
      note.style.color = "#28734a";
      quoteForm.reset();
    } catch (error) {
      note.textContent = "Sorry, we couldn't send your enquiry. Please try again or email info.sangza@gmail.com directly.";
      note.style.color = "#a04432";
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = originalButtonText;
    }
  });
}
