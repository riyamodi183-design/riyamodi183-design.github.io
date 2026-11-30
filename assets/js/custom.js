// ============================================
// LABORATORY WORK 11 - JAVASCRIPT CONTACT FORM
// ============================================


// Get the form and its elements
const contactForm = document.getElementById("contactForm");

const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const address = document.getElementById("address");

const rating1 = document.getElementById("rating1");
const rating2 = document.getElementById("rating2");
const rating3 = document.getElementById("rating3");

const submitBtn = document.getElementById("submitBtn");
const clearBtn = document.getElementById("clearBtn");

const formOutput = document.getElementById("formOutput");
const averageOutput = document.getElementById("averageOutput");


// ============================================
// 1. VALIDATION FUNCTIONS
// ============================================


// Check first name
function validateFirstName() {
    const value = firstName.value.trim();

    if (value === "") {
        showError(firstName, "First name is required.");
        return false;
    }

    if (!/^[A-Za-zÀ-ž]+$/.test(value)) {
        showError(firstName, "Only letters are allowed.");
        return false;
    }

    showSuccess(firstName);
    return true;
}


// Check last name
function validateLastName() {
    const value = lastName.value.trim();

    if (value === "") {
        showError(lastName, "Last name is required.");
        return false;
    }

    if (!/^[A-Za-zÀ-ž]+$/.test(value)) {
        showError(lastName, "Only letters are allowed.");
        return false;
    }

    showSuccess(lastName);
    return true;
}


// Check email
function validateEmail() {
    const value = email.value.trim();

    if (value === "") {
        showError(email, "Email is required.");
        return false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(value)) {
        showError(email, "Enter a valid email address.");
        return false;
    }

    showSuccess(email);
    return true;
}


// Check phone
function validatePhone() {
    const digits = phone.value.replace(/\D/g, "");

    if (digits.length !== 11 || !digits.startsWith("3706")) {
        showError(phone, "Enter a Lithuanian number: +370 6xx xxxxx");
        return false;
    }

    showSuccess(phone);
    return true;
}


// Check address
function validateAddress() {
    const value = address.value.trim();

    if (value === "") {
        showError(address, "Address is required.");
        return false;
    }

    showSuccess(address);
    return true;
}


// Check rating
function validateRating(input) {
    const value = input.value;

    if (value === "") {
        showError(input, "Rating is required.");
        return false;
    }

    const number = Number(value);

    if (number < 1 || number > 10 || !Number.isInteger(number)) {
        showError(input, "Rating must be a whole number from 1 to 10.");
        return false;
    }

    showSuccess(input);
    return true;
}


// ============================================
// 2. ERROR AND SUCCESS DISPLAY
// ============================================


function showError(input, message) {
    input.classList.add("invalid");
    input.classList.remove("valid");

    const errorElement = input.parentElement.querySelector(".error-message");
    errorElement.textContent = message;
}


function showSuccess(input) {
    input.classList.remove("invalid");
    input.classList.add("valid");

    const errorElement = input.parentElement.querySelector(".error-message");
    errorElement.textContent = "";
}


// ============================================
// 3. CHECK THE ENTIRE FORM
// ============================================


function validateForm() {
    const firstNameValid = validateFirstName();
    const lastNameValid = validateLastName();
    const emailValid = validateEmail();
    const phoneValid = validatePhone();
    const addressValid = validateAddress();

    const rating1Valid = validateRating(rating1);
    const rating2Valid = validateRating(rating2);
    const rating3Valid = validateRating(rating3);

    return (
        firstNameValid &&
        lastNameValid &&
        emailValid &&
        phoneValid &&
        addressValid &&
        rating1Valid &&
        rating2Valid &&
        rating3Valid
    );
}


// ============================================
// 4. ENABLE / DISABLE SUBMIT BUTTON
// ============================================


function updateSubmitButton() {
    submitBtn.disabled = !validateForm();
}


// ============================================
// 5. REAL-TIME VALIDATION
// ============================================


firstName.addEventListener("input", updateSubmitButton);
lastName.addEventListener("input", updateSubmitButton);
email.addEventListener("input", updateSubmitButton);
address.addEventListener("input", updateSubmitButton);

rating1.addEventListener("input", updateSubmitButton);
rating2.addEventListener("input", updateSubmitButton);
rating3.addEventListener("input", updateSubmitButton);


// ============================================
// 6. PHONE NUMBER FORMATTING
// Lithuanian format: +370 6xx xxxxx
// ============================================


phone.addEventListener("input", function () {

    // Keep digits only
    let digits = phone.value.replace(/\D/g, "");

    // If the user starts with 8, convert it to 370
    if (digits.startsWith("8")) {
        digits = "370" + digits.substring(1);
    }

    // If the user starts with 0, convert it to 370
    if (digits.startsWith("0")) {
        digits = "370" + digits.substring(1);
    }

    // If the number does not start with 370, add 370
    if (!digits.startsWith("370")) {
        digits = "370" + digits;
    }

    // Limit to 11 digits
    digits = digits.substring(0, 11);

    // Format the phone number
    if (digits.length <= 3) {
        phone.value = "+" + digits;
    }
    else if (digits.length <= 6) {
        phone.value = "+" + digits.substring(0, 3) + " " + digits.substring(3);
    }
    else {
        phone.value =
            "+" + digits.substring(0, 3) +
            " " + digits.substring(3, 6) +
            " " + digits.substring(6);
    }

    updateSubmitButton();
});


// ============================================
// 7. SUBMIT FORM
// ============================================


contactForm.addEventListener("submit", function (event) {

    // Prevent page reload
    event.preventDefault();

    // Validate everything
    if (!validateForm()) {
        return;
    }

    // Create JavaScript object
    const formData = {
        firstName: firstName.value.trim(),
        lastName: lastName.value.trim(),
        email: email.value.trim(),
        phone: phone.value,
        address: address.value.trim(),
        rating1: Number(rating1.value),
        rating2: Number(rating2.value),
        rating3: Number(rating3.value)
    };

    // Display object in console
    console.log(formData);

    // Display submitted data on website
    formOutput.innerHTML = `
        <h3>Submitted Information</h3>
        <p><strong>First name:</strong> ${formData.firstName}</p>
        <p><strong>Last name:</strong> ${formData.lastName}</p>
        <p><strong>Email:</strong> ${formData.email}</p>
        <p><strong>Phone number:</strong> ${formData.phone}</p>
        <p><strong>Address:</strong> ${formData.address}</p>
        <p><strong>Rating 1:</strong> ${formData.rating1}</p>
        <p><strong>Rating 2:</strong> ${formData.rating2}</p>
        <p><strong>Rating 3:</strong> ${formData.rating3}</p>
    `;

    formOutput.style.display = "block";


    // Calculate average rating
    const average =
        (formData.rating1 +
         formData.rating2 +
         formData.rating3) / 3;

    // Display average
    averageOutput.innerHTML = `
        ${formData.firstName} ${formData.lastName}: 
        Average rating = ${average.toFixed(2)}
    `;

    averageOutput.style.display = "block";
});


// ============================================
// 8. CLEAR FORM
// ============================================


clearBtn.addEventListener("click", function () {

    // Clear all input fields
    contactForm.reset();

    // Remove validation styles
    const inputs = contactForm.querySelectorAll("input");

    inputs.forEach(function (input) {
        input.classList.remove("valid");
        input.classList.remove("invalid");
    });

    // Clear error messages
    const errors = contactForm.querySelectorAll(".error-message");

    errors.forEach(function (error) {
        error.textContent = "";
    });

    // Clear submitted information
    formOutput.innerHTML = "";
    formOutput.style.display = "none";

    // Clear average rating
    averageOutput.innerHTML = "";
    averageOutput.style.display = "none";

    // Disable submit button again
    submitBtn.disabled = true;
});
