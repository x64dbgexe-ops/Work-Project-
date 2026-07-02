redirectIfLoggedIn();

const form = document.getElementById("login-form");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim() || "Guest";

  login(email);
  window.location.href = "dashboard.html";
});
