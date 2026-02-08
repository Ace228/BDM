/* PASSWORD */
function checkPassword() {
  const pass = document.getElementById("password").value;
  const error = document.getElementById("error");

  if (pass === "0804") {
    window.location.href = "surprise.html";
  } else {
    error.textContent = "Mali ang password 🥺";
  }
}

/* HEARTS */
const hearts = document.querySelector(".hearts");
if (hearts) {
  setInterval(() => {
    const h = document.createElement("span");
    h.textContent = "💗";
    h.style.left = Math.random()*100 + "vw";
    h.style.animationDuration = (6 + Math.random()*4) + "s";
    hearts.appendChild(h);
    setTimeout(() => h.remove(), 10000);
  }, 400);
}
