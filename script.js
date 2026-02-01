const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const question = document.getElementById("question");
const music = document.getElementById("music");

let yesSize = 18;

/* YES grows slowly */
setInterval(() => {
  yesSize += 1;
  yesBtn.style.fontSize = yesSize + "px";
}, 1200);

/* NO moves very fast everywhere */
setInterval(() => {
  const card = document.querySelector(".card");
  const maxX = card.clientWidth - noBtn.offsetWidth;
  const maxY = card.clientHeight - noBtn.offsetHeight;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}, 120);

/* YES click */
yesBtn.addEventListener("click", () => {
  question.innerText = "YAY! 💕 I knew it! 🌻❤️";
  noBtn.style.display = "none";
});

/* Floating hearts */
setInterval(() => {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}, 400);

/* Music play on first tap (mobile-safe) */
document.body.addEventListener("click", () => {
  music.play().catch(() => {});
}, { once: true });
