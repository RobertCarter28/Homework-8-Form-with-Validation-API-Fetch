
const form = document.getElementById("contactForm");

const fields = [
  "name",
  "email",
  "phone",
  "message"
];

function showError(field, message) {
  document.getElementById(field + "Error").textContent = message;
  document.getElementById(field).setAttribute("aria-invalid", "true");
}

function clearError(field) {
  document.getElementById(field + "Error").textContent = "";
  document.getElementById(field).removeAttribute("aria-invalid");
}

// Clear errors when the user starts correcting a field
fields.forEach(field => {
  document.getElementById(field).addEventListener("input", () => {
    clearError(field);
    document.getElementById("status").textContent = "";
  });
});

// Form validation
form.addEventListener("submit", async function(event) {
  event.preventDefault();

  let valid = true;

  fields.forEach(field => {
    const input = document.getElementById(field);
    const value = input.value.trim();

    if (value === "") {
      showError(field, "This field is required.");
      valid = false;
    } else if (
      field === "email" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      showError(field, "Please enter a valid email address.");
      valid = false;
    } else {
      clearError(field);
    }
  });

  if (!valid) {
    document.getElementById("status").textContent =
      "Please correct the errors above.";

    const firstInvalid = document.querySelector('[aria-invalid="true"]');
    firstInvalid.focus();
    return;
  }

  document.getElementById("status").textContent =
    "Form submitted successfully! Loading API data...";

  // Bonus: Fetch data from a free public API
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos/1"
    );

    if (!response.ok) {
      throw new Error("API request failed");
    }

    const data = await response.json();

    document.getElementById("apiResult").textContent =
      "API Result: " + data.title;

    document.getElementById("status").textContent =
      "Success! All fields are valid.";

  } catch (error) {
    document.getElementById("apiResult").textContent =
      "Unable to load API data: " + error.message;
  }
});
