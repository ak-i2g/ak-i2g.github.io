const inquiryForm = document.querySelector("#inquiry-form");
const endpoint = inquiryForm.getAttribute("action");

if (/^https:\/\/formspree\.io\/f\/[a-z0-9]+$/.test(endpoint)) {
  const submitButton = inquiryForm.querySelector("button[type='submit']");
  const status = document.querySelector("#inquiry-status");

  inquiryForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submitButton.disabled) return;

    submitButton.disabled = true;
    status.textContent = "Sending your inquiry…";

    try {
      const response = await fetch(endpoint, {
        method: inquiryForm.method,
        headers: { Accept: "application/json" },
        body: new FormData(inquiryForm),
      });

      if (response.ok) {
        inquiryForm.reset();
        status.textContent = "Thanks for reaching out. We’ll get back to you with next steps.";
      } else if (response.status === 429) {
        status.textContent = "The form is temporarily unavailable. Please email us using the link above.";
      } else {
        status.textContent = "Your inquiry could not be sent. Try again or email us using the link above.";
      }
    } catch {
      status.textContent = "We couldn’t confirm your submission. You can follow up using the email link above.";
    } finally {
      submitButton.disabled = false;
    }
  });

  inquiryForm.hidden = false;
}
