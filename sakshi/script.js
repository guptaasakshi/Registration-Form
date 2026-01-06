document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("registrationForm");
  
    // Input fields
    const nameField = document.getElementById("name");
    const programField = document.getElementById("program");
    const batchYearField = document.getElementById("batchYear");
    const emailField = document.getElementById("email");
    const mobNoField = document.getElementById("mobNo");
    const addressField = document.getElementById("address");
  
    // Error messages
    const nameError = document.getElementById("nameError");
    const programError = document.getElementById("programError");
    const batchYearError = document.getElementById("batchYearError");
    const emailError = document.getElementById("emailError");
    const mobNoError = document.getElementById("mobNoError");
    const addressError = document.getElementById("addressError");
  
    // Helper function to show or hide error messages
    const showError = (field, errorElement, message) => {
      if (message) {
        errorElement.textContent = message;
        errorElement.style.display = "block";
        field.classList.add("error");
      } else {
        errorElement.style.display = "none";
        field.classList.remove("error");
      }
    };
  
    // Validation functions
    const validateName = () => {
      const name = nameField.value.trim();
      if (!name.match(/^[a-zA-Z\s]+$/)) {
        showError(nameField, nameError, "Name should only contain alphabets.");
        return false;
      }
      showError(nameField, nameError, "");
      return true;
    };
  
    const validateProgram = () => {
      if (!programField.value) {
        showError(programField, programError, "Please select a program.");
        return false;
      }
      showError(programField, programError, "");
      return true;
    };
  
    const validateBatchYear = () => {
      const batchYear = batchYearField.value.trim();
      if (!batchYear.match(/^\d{4}$/)) {
        showError(batchYearField, batchYearError, "Batch year should be in YYYY format.");
        return false;
      }
      showError(batchYearField, batchYearError, "");
      return true;
    };
  
    const validateEmail = () => {
      const email = emailField.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.match(emailPattern)) {
        showError(emailField, emailError, "Please enter a valid email address.");
        return false;
      }
      showError(emailField, emailError, "");
      return true;
    };
  
    const validateMobNo = () => {
      const mobNo = mobNoField.value.trim();
      if (!mobNo.match(/^\d{10}$/)) {
        showError(mobNoField, mobNoError, "Mobile number must be 10 digits.");
        return false;
      }
      showError(mobNoField, mobNoError, "");
      return true;
    };
  
    const validateAddress = () => {
      const address = addressField.value.trim();
      if (address === "") {
        showError(addressField, addressError, "Address is required.");
        return false;
      }
      showError(addressField, addressError, "");
      return true;
    };
  
    // Form submission handler
    form.addEventListener("submit", (e) => {
      e.preventDefault();
  
      const isNameValid = validateName();
      const isProgramValid = validateProgram();
      const isBatchYearValid = validateBatchYear();
      const isEmailValid = validateEmail();
      const isMobNoValid = validateMobNo();
      const isAddressValid = validateAddress();
  
      if (isNameValid && isProgramValid && isBatchYearValid && isEmailValid && isMobNoValid && isAddressValid) {
        alert("Registration Successful!");
        form.reset();
      } else {
        alert("Please fix the errors in the form.");
      }
    });
  
    // Real-time validation
    nameField.addEventListener("input", validateName);
    programField.addEventListener("change", validateProgram);
    batchYearField.addEventListener("input", validateBatchYear);
    emailField.addEventListener("input", validateEmail);
    mobNoField.addEventListener("input", validateMobNo);
    addressField.addEventListener("input", validateAddress);
  });
  