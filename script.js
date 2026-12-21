// BMI calculation

function calculateBMI() {
  // Get input elements
  let name = document.getElementById("name").value.trim();
  let height = Number(document.getElementById("height").value);
  let weight = Number(document.getElementById("weight").value);

  // Validate inputs
  if (name === "" || height <= 0 || weight <= 0) {
    alert("Please enter valid details in all fields.");
    return;
  }

  // Convert height from centimeters to meters
  height = height / 100;

  // Calculate BMI
  let bmi = weight / (height * height);

  // Determine BMI category
  let category = "";

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal weight";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  // Display result
  document.getElementById("greeting").textContent = "Hello, " + name + "! Here is your result:";

  document.getElementById("bmiOutput").textContent = "Your BMI is " + bmi.toFixed(2);

  document.getElementById("category").textContent = category;

  // Hide calculator and show result
  document.getElementById("hero").style.display = "none";
  document.getElementById("result").style.display = "block";
}

// Go back to calculator

function goBack() {
  document.getElementById("hero").style.display = "block";
  document.getElementById("result").style.display = "none";
}

// Dark mode functionality

let themeToggle = document.getElementById("themeToggle");
let themeIcon = themeToggle.querySelector("i");

// Apply saved theme when page loads

let savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  themeIcon.classList.replace("fa-moon", "fa-sun");
  themeToggle.setAttribute("aria-label", "Enable light mode");
  themeToggle.setAttribute("aria-pressed", "true");
}

// Toggle theme when button is clicked

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  let isDarkMode = document.body.classList.contains("dark-mode");

  if (isDarkMode) {
    themeIcon.classList.replace("fa-moon", "fa-sun");

    themeToggle.setAttribute("aria-label", "Enable light mode");
    themeToggle.setAttribute("aria-pressed", "true");

    localStorage.setItem("theme", "dark");
  } else {
    themeIcon.classList.replace("fa-sun", "fa-moon");

    themeToggle.setAttribute("aria-label", "Enable dark mode");
    themeToggle.setAttribute("aria-pressed", "false");

    localStorage.setItem("theme", "light");
  }
});
