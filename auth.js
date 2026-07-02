const AUTH_KEY = "mrg_logged_in";
const USER_KEY = "mrg_user_email";

function isLoggedIn() {
  return sessionStorage.getItem(AUTH_KEY) === "true";
}

function login(email) {
  sessionStorage.setItem(AUTH_KEY, "true");
  sessionStorage.setItem(USER_KEY, email || "user");
}

function logout() {
  sessionStorage.removeItem(AUTH_KEY);
  sessionStorage.removeItem(USER_KEY);
}

function getUserEmail() {
  return sessionStorage.getItem(USER_KEY) || "";
}

function getUserDisplayName() {
  const email = getUserEmail();
  if (!email) {
    return "Agent";
  }

  const name = email.split("@")[0];
  return name.charAt(0).toUpperCase() + name.slice(1);
}

function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = "index.html";
  }
}

function redirectIfLoggedIn() {
  if (isLoggedIn()) {
    window.location.href = "dashboard.html";
  }
}
