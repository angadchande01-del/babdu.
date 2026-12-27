const modalIds = ["surpriseModal", "anniversaryModal"];

function openModal(id) {
  const modal = document.getElementById(id);
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}
function closeModal(id) {
  const modal = document.getElementById(id);
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

document.getElementById("surpriseBtn").addEventListener("click", () => openModal("surpriseModal"));
document.getElementById("finalBtn").addEventListener("click", () => openModal("anniversaryModal"));

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => closeModal(button.dataset.close));
});

modalIds.forEach(id => {
  const modal = document.getElementById(id);
  modal.addEventListener("click", event => {
    if (event.target === modal) closeModal(id);
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") modalIds.forEach(closeModal);
});

const heartLayer = document.querySelector(".hearts");
function makeHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 15) + "px";
  heart.style.animationDuration = (7 + Math.random() * 7) + "s";
  heartLayer.appendChild(heart);
  setTimeout(() => heart.remove(), 15000);
}
setInterval(makeHeart, 850);
