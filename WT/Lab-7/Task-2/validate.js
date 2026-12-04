const form = document.getElementById("registrationForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const degreeProgram = document.getElementById("degreeProgram");
const terms = document.getElementById("terms");
const result = document.getElementById("registrationResult");
let registrationCount = 0;

function showError(input, errorId, message) {
  document.getElementById(errorId).textContent = message;
  input.setAttribute("aria-invalid", message !== "" ? "true" : "false");
}

function validateName() {
  if (fullName.value.trim().length < 3) {
    showError(
      fullName,
      "nameError",
      "Enter a full name with at least 3 characters.",
    );
    return false;
  }
  showError(fullName, "nameError", "");
  return true;
}

function validateEmail() {
  const address = email.value.trim();
  const parts = address.split("@");
  let valid = parts.length === 2;

  if (valid) {
    const dot = parts[1].lastIndexOf(".");
    if (parts[0] === "" || dot < 1 || dot === parts[1].length - 1) {
      valid = false;
    }
  }
  for (const character of address) {
    if (character.trim() === "") {
      valid = false;
    }
  }

  if (!valid) {
    showError(email, "emailError", "Enter a valid email address.");
    return false;
  }
  showError(email, "emailError", "");
  return true;
}

function validatePhone() {
  let valid = phone.value.length === 11;
  for (const character of phone.value) {
    if (character < "0" || character > "9") {
      valid = false;
    }
  }
  if (!valid) {
    showError(
      phone,
      "phoneError",
      "Enter a phone number containing exactly 11 digits.",
    );
    return false;
  }
  showError(phone, "phoneError", "");
  return true;
}

function validatePassword() {
  if (password.value.length < 8) {
    showError(
      password,
      "passwordError",
      "Enter a password with at least 8 characters.",
    );
    return false;
  }
  showError(password, "passwordError", "");
  return true;
}

function validateConfirmation() {
  if (
    confirmPassword.value === "" ||
    confirmPassword.value !== password.value
  ) {
    showError(
      confirmPassword,
      "confirmPasswordError",
      "Enter the same password again.",
    );
    return false;
  }
  showError(confirmPassword, "confirmPasswordError", "");
  return true;
}

function validateDegree() {
  if (degreeProgram.value === "") {
    showError(degreeProgram, "degreeError", "Select a degree program.");
    return false;
  }
  showError(degreeProgram, "degreeError", "");
  return true;
}

function validateTerms() {
  if (!terms.checked) {
    showError(terms, "termsError", "Accept the Terms and Conditions.");
    return false;
  }
  showError(terms, "termsError", "");
  return true;
}

document
  .getElementById("registerButton")
  .addEventListener("click", function () {
    console.log("Registration button clicked.");
  });

fullName.addEventListener("input", function () {
  document.getElementById("nameCount").textContent =
    "Characters entered: " + fullName.value.length;
  if (document.getElementById("nameError").textContent !== "") validateName();
});

email.addEventListener("input", function () {
  if (document.getElementById("emailError").textContent !== "") validateEmail();
});

phone.addEventListener("input", function () {
  if (document.getElementById("phoneError").textContent !== "") validatePhone();
});

password.addEventListener("input", function () {
  if (document.getElementById("passwordError").textContent !== "")
    validatePassword();
  if (document.getElementById("confirmPasswordError").textContent !== "")
    validateConfirmation();
});

confirmPassword.addEventListener("input", function () {
  if (document.getElementById("confirmPasswordError").textContent !== "")
    validateConfirmation();
});

degreeProgram.addEventListener("change", function () {
  let selected = degreeProgram.value;
  if (selected === "") selected = "None";
  document.getElementById("selectedProgram").textContent =
    "Selected program: " + selected;
  if (degreeProgram.value === "") {
    document.getElementById("programCount").textContent = "0";
  } else {
    document.getElementById("programCount").textContent = "1";
  }
  if (document.getElementById("degreeError").textContent !== "")
    validateDegree();
});

terms.addEventListener("change", function () {
  if (document.getElementById("termsError").textContent !== "") validateTerms();
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nameValid = validateName();
  const emailValid = validateEmail();
  const phoneValid = validatePhone();
  const passwordValid = validatePassword();
  const confirmationValid = validateConfirmation();
  const degreeValid = validateDegree();
  const termsValid = validateTerms();

  result.replaceChildren();
  if (
    !nameValid ||
    !emailValid ||
    !phoneValid ||
    !passwordValid ||
    !confirmationValid ||
    !degreeValid ||
    !termsValid
  ) {
    result.className = "result-error";
    result.textContent =
      "The form contains errors. Please correct the highlighted fields.";
    return;
  }

  registrationCount++;
  document.getElementById("registrationCount").textContent = registrationCount;
  result.className = "result-success";

  const heading = document.createElement("h2");
  heading.textContent = "Registration successful!";
  const nameLine = document.createElement("p");
  nameLine.textContent = "Name: " + fullName.value.trim();
  const emailLine = document.createElement("p");
  emailLine.textContent = "Email: " + email.value.trim();
  const degreeLine = document.createElement("p");
  degreeLine.textContent = "Degree program: " + degreeProgram.value;
  result.appendChild(heading);
  result.appendChild(nameLine);
  result.appendChild(emailLine);
  result.appendChild(degreeLine);
});
