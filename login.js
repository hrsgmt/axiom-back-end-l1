const API = "http://localhost:4000";

window.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("loginBtn");

  btn.onclick = async () => {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
      const res = await fetch(API + "/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.token) {
        localStorage.setItem("token", data.token);
        window.location.href = "dashboard.html";
      } else {
        alert(data.error || "Login failed");
      }

    } catch (e) {
      alert("Network error");
    }
  };
});
