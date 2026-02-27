document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("competition-form");
  const stage1 = document.getElementById("stage-1");
  const stage2 = document.getElementById("stage-2");
  const btnNext = document.getElementById("btn-next");
  const btnSubmit = document.getElementById("btn-submit");
  const btnBack = document.getElementById("btn-back");
  const successMessage = document.getElementById("success-message");

  // Stage 1 Inputs
  const fullName = document.getElementById("fullName");
  const email = document.getElementById("email");
  const country = document.getElementById("country");

  // Make sure we have a URL for the Google Apps Script Web App
  // We will leave this empty and advise the user to replace it.
  const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbyPJd5XvfmYMt1dV2zTGvqy0qtJ_sdXwQ-RLXU2gpPOYN1iA00EewAM8CRfxlwObvpZ/exec";

  // Move to next stage
  btnNext.addEventListener("click", () => {
    if (validateStage1()) {
      stage1.classList.remove("active");
      stage1.classList.add("hidden");

      stage2.classList.remove("hidden");
      // Small delay to allow display to change before animating opacity
      setTimeout(() => {
        stage2.classList.add("active");
      }, 50);
    }
  });

  // Move back to stage 1 (Optional but good UX)
  if (btnBack) {
    btnBack.addEventListener("click", () => {
      stage2.classList.remove("active");
      stage2.classList.add("hidden");

      stage1.classList.remove("hidden");
      setTimeout(() => {
        stage1.classList.add("active");
      }, 50);
    });
  }

  const showError = (input, msg) => {
    // Remove existing error if any
    clearError(input);
    input.classList.add("error");
    const errorSpan = document.createElement("span");
    errorSpan.className = "error-msg";
    errorSpan.innerText = msg;
    input.parentElement.appendChild(errorSpan);
  };

  const clearError = (input) => {
    input.classList.remove("error");
    const errorSpan = input.parentElement.querySelector(".error-msg");
    if (errorSpan) {
      errorSpan.remove();
    }
  };

  const validateStage1 = () => {
    let isValid = true;

    // reset errors
    [fullName, email, country].forEach(clearError);

    if (!fullName.value.trim()) {
      showError(fullName, "يرجى إدخال اسمك بالكامل");
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value)) {
      showError(email, "يرجى إدخال بريد إلكتروني صحيح");
      isValid = false;
    }

    if (!country.value) {
      showError(country, "يرجى اختيار البلد");
      isValid = false;
    }

    return isValid;
  };

  // Form Submit
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Gather data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    data.timestamp = new Date().toISOString();

    // Update UI to loading
    const btnText = btnSubmit.querySelector(".btn-text");
    const loader = btnSubmit.querySelector(".loader");

    btnText.classList.add("hidden");
    loader.classList.remove("hidden");
    btnSubmit.disabled = true;
    if (btnBack) btnBack.disabled = true;

    try {
      if (GOOGLE_SCRIPT_URL === "YOUR_GOOGLE_SCRIPT_WEB_APP_URL_HERE") {
        // For demonstration if URL not set
        console.warn("Google Script URL is not set. Simulating success...");
        await new Promise((res) => setTimeout(res, 1500));
      } else {
        // Real submission
        const response = await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors", // Important for Google Apps Script to prevent CORS errors on simple POST
          headers: {
            "Content-Type": "text/plain",
          },
          body: JSON.stringify(data),
        });
      }

      // Success
      form.classList.add("hidden");
      successMessage.classList.remove("hidden");
    } catch (error) {
      alert("حدث خطأ أثناء إرسال البيانات. يرجى المحاولة مرة أخرى.");
      console.error("Error:", error);

      // Revert UI
      btnText.classList.remove("hidden");
      loader.classList.add("hidden");
      btnSubmit.disabled = false;
      if (btnBack) btnBack.disabled = false;
    }
  });

  // Clear errors on input
  const inputs = form.querySelectorAll("input, select");
  inputs.forEach((input) => {
    input.addEventListener("input", () => clearError(input));
    input.addEventListener("change", () => clearError(input));
  });
});
