const form = document.getElementById("jobForm");
const progressBar = document.getElementById("progressBar");
const formContainer = document.getElementById("formContainer");
const requiredFields = form.querySelectorAll("[required]");
const totalFields = requiredFields.length;

form.addEventListener("input", updateProgress);

function updateProgress() {
  let filled = 0;
  requiredFields.forEach((field) => {
    if (field.type === "file") {
      if (field.files.length > 0) filled++;
    } else if (field.value.trim() !== "") {
      filled++;
    }
  });
  const percent = (filled / totalFields) * 100;
  progressBar.style.width = percent + "%";
}

function clearForm() {
  form.reset();
  progressBar.style.width = "0%";
  formContainer.style.opacity = "1";
}

function validateForm() {
  let email = document.querySelector('[name="email"]').value;
  let contact = document.querySelector('[name="contact"]').value;

  //if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email))
  if (!email.value.includes("@")) {
    alert("Please enter a valid email");
    return false;
  }

  if (!/^[0-9]{10}$/.test(contact)) {
    alert("Please enter a valid 10-digit contact number");
    return false;
  }

  formContainer.classList.add("fade-out");

  setTimeout(() => {
    alert("Application submitted successfully!");
    clearForm();
  }, 800);

  return false;
}
