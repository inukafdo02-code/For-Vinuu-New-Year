
const pages = [...document.querySelectorAll(".page")];

const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const particles = document.getElementById("particles");

let currentPage = Math.max(
  0,
  pages.findIndex(page => page.classList.contains("active"))
);

function showPage(index) {
  if (!pages[index]) return;

  pages[currentPage]?.classList.remove("active");
  currentPage = index;
  pages[currentPage].classList.add("active");

  window.scrollTo({ top: 0, behavior: "smooth" });
  burst(20);
}

async function startMusic() {
  if (!music) return;

  try {
    await music.play();
    if (musicToggle) musicToggle.classList.add("playing");
    if (musicLabel) musicLabel.textContent = "Music on";
  } catch (error) {
    if (musicLabel) musicLabel.textContent = "Tap music";
  }
}

// First page -> Letter page
document.getElementById("openBtn")?.addEventListener("click", () => {
  showPage(1);
  startMusic();
});

// Letter page -> Final page
document.getElementById("finalBtn")?.addEventListener("click", () => {
  showPage(2);
});

musicToggle?.addEventListener("click", () => {
  if (!music) return;

  if (music.paused) {
    startMusic();
  } else {
    music.pause();
    musicToggle.classList.remove("playing");
    if (musicLabel) musicLabel.textContent = "Music off";
  }
});

function addParticle() {
  if (!particles) return;

  const particle = document.createElement("span");
  particle.className = "particle";

  const symbols = ["♡", "♥", "✦", "❤", "🎉"];
  particle.textContent =
    symbols[Math.floor(Math.random() * symbols.length)];

  particle.style.left = Math.random() * 100 + "vw";
  particle.style.fontSize = (10 + Math.random() * 17) + "px";
  particle.style.animationDuration = (7 + Math.random() * 8) + "s";

  particles.appendChild(particle);

  setTimeout(() => particle.remove(), 16000);
}

function burst(amount) {
  for (let i = 0; i < amount; i++) {
    setTimeout(addParticle, i * 65);
  }
}

setInterval(addParticle, 520);
burst(14);
