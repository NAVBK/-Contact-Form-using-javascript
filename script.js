document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Prevent actual form submission
// Ensure the form exists before adding the event listener
const form = document.getElementById("contactForm");
if (!form) {
    console.error("Form with id 'contactForm' not found.");
    return;
}
  let isValid = true;

  // Elements
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const successMessage = document.getElementById("successMessage");

  // Reset messages
  document.querySelectorAll(".error").forEach(el => el.textContent = "");
  successMessage.textContent = "";

  // Validate Name
  if (nameInput.value.trim() === "") {
    nameInput.nextElementSibling.textContent = "Name is required.";
    isValid = false;
  }

  // Validate Email with regex
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailInput.value.trim() === "") {
    emailInput.nextElementSibling.textContent = "Email is required.";
    isValid = false;
  } else if (!emailPattern.test(emailInput.value.trim())) {
    emailInput.nextElementSibling.textContent = "Enter a valid email address.";
    isValid = false;
  }

  // Validate Message
  if (messageInput.value.trim() === "") {
    messageInput.nextElementSibling.textContent = "Message cannot be empty.";
    isValid = false;
  }

  // Success
  if (isValid) {
    successMessage.textContent = "✅ Message sent successfully!";
    // Clear form
    nameInput.value = "";
    emailInput.value = "";
    messageInput.value = "";
  }
});
