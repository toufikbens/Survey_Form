document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("survey-form");
  const successMessage = document.getElementById("success-message");
  const progressFill = document.getElementById("progress-fill");
  const progressText = document.querySelector(".progress-text");

  const nameField = document.getElementById("name");
  const emailField = document.getElementById("email");
  const ageField = document.getElementById("age");
  const genderRadios = document.querySelectorAll('input[name="gender"]');
  const degreeSelect = document.getElementById("degree");
  const languageCheckboxes = document.querySelectorAll('input[name="languages"]');

  const fields = [
    nameField,
    emailField,
    ageField,
    degreeSelect,
    document.getElementById("other-languages")
  ];

  form.querySelectorAll("input, select, textarea").forEach((input) => {
    input.addEventListener("input", updateProgress);
    input.addEventListener("change", updateProgress);
  });

  function updateProgress() {
    let completed = 0;

    if (nameField.value.trim()) completed++;
    if (emailField.value.trim()) completed++;
    if (ageField.value.trim()) completed++;
    if (document.querySelector('input[name="gender"]:checked')) completed++;
    if (degreeSelect.value) completed++;
    if (document.querySelectorAll('input[name="languages"]:checked').length > 0) completed++;

    const progress = Math.round((completed / 6) * 100);
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `${progress}% Complete`;
  }

  function clearError(element) {
    const formGroup = element.closest(".form-group");
    if (!formGroup) return;

    const errorMessage = formGroup.querySelector(".error-message");
    if (errorMessage) errorMessage.style.display = "none";

    element.classList.remove("invalid");
    element.classList.add("valid");
  }

  fields.forEach((field) => {
    field.addEventListener("input", () => {
      if (field.value.trim()) clearError(field);
    });
  });

  genderRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      document.getElementById("gender-error").style.display = "none";
    });
  });

  languageCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      document.getElementById("languages-error").style.display = "none";
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let valid = true;
    let firstError = null;

    document.querySelectorAll(".error-message").forEach((error) => {
      error.style.display = "none";
    });

    document.querySelectorAll(".form-control").forEach((input) => {
      input.classList.remove("invalid");
    });

    function showError(input, errorId) {
      const error = document.getElementById(errorId);
      error.style.display = "block";

      if (input.classList) input.classList.add("invalid");

      if (!firstError) firstError = error;
      valid = false;
    }

    if (!nameField.value.trim()) {
      showError(nameField, "name-error");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailField.value.trim())) {
      showError(emailField, "email-error");
    }

    if (!ageField.value || ageField.value < 18 || ageField.value > 60) {
      showError(ageField, "age-error");
    }

    if (!document.querySelector('input[name="gender"]:checked')) {
      showError(document.querySelector(".radio-group"), "gender-error");
    }

    if (!degreeSelect.value) {
      showError(degreeSelect, "degree-error");
    }

    if (document.querySelectorAll('input[name="languages"]:checked').length === 0) {
      showError(document.querySelector(".checkbox-group"), "languages-error");
    }

    if (!valid && firstError) {
      firstError.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    form.style.display = "none";
    successMessage.style.display = "block";
    progressFill.style.width = "100%";
    progressText.textContent = "100% Complete";
  });

  updateProgress();
});