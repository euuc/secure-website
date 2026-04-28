async function login() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  let res = await fetch("/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ username, password })
  });

  let text = await res.text();

  if (text === "success") {
    window.location = "dashboard.html";
  } else {
    document.getElementById("msg").innerText = "Login Failed";
  }
}

async function checkAuth() {
  let res = await fetch("/check");
  let text = await res.text();

  if (text !== "ok") {
    window.location = "/";
  }
}

async function logout() {
  await fetch("/logout");
  window.location = "/";
}