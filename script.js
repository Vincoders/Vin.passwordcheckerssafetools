const password = document.getElementById("password");
const strengthBar = document.getElementById("strength-bar");
const message = document.getElementById("message");

password.addEventListener("input", () => {
  const value = password.value;
  let strength = 0;

  if (value.length >= 8) strength++;
  if (/[A-Z]/.test(value)) strength++;
  if (/[0-9]/.test(value)) strength++;
  if (/[^A-Za-z0-9]/.test(value)) strength++;

  if (strength === 0) {
    strengthBar.style.width = "0%";
    message.textContent = "";
  } else if (strength === 1) {
    strengthBar.style.width = "25%";
    strengthBar.style.background = "red";
    message.textContent = "Weak password";
  } else if (strength === 2) {
    strengthBar.style.width = "50%";
    strengthBar.style.background = "orange";
    message.textContent = "Medium password";
  } else if (strength === 3) {
    strengthBar.style.width = "75%";
    strengthBar.style.background = "yellow";
    message.textContent = "Strong password";
  } else {
    strengthBar.style.width = "100%";
    strengthBar.style.background = "lime";
    message.textContent = "Very strong password";
  }
});
