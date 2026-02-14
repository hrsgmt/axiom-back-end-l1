const token = null;

if (!token) {
  location.href = "/";
}

fetch("http://localhost:4000", {
  headers: {
    Authorization: "Bearer " + token
  }
})
.then(r => r.json())
.then(d => {
  if (d.error) {
    localStorage.removeItem("token");
    location.href = "/";
  }
  document.getElementById("profile").textContent =
    JSON.stringify(d.decoded, null, 2);
})
.catch(() => {
  localStorage.removeItem("token");
  location.href = "/";
});
