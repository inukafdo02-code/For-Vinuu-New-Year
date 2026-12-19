
const pages = [...document.querySelectorAll('.page')];
const music = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicLabel = document.getElementById('musicLabel');
const particles = document.getElementById('particles');

let currentPage = 0;

function showPage(index) {
  pages[currentPage].classList.remove('active');
  currentPage = index;
  pages[currentPage].classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  burst(18);
}

async function startMusic() {
  const source = music.querySelector('source');

  if (!source || !source.getAttribute('src')) {
    musicLabel.textContent = 'Add music.mp3';
    return;
  }

  try {
    await music.play();
    musicToggle.classList.add('playing');
    musicLabel.textContent = 'Music on';
  } catch (error) {
    musicLabel.textContent = 'Tap music';
  }
}

document.getElementById('openBtn').addEventListener('click', async () => {
  await startMusic();
  showPage(1);
});

document.getElementById('finalBtn').addEventListener('click', () => {
  showPage(2);
});

musicToggle.addEventListener('click', async () => {
  if (music.paused) {
    await startMusic();
  } else {
    music.pause();
    musicToggle.classList.remove('playing');
    musicLabel.textContent = 'Music off';
  }
});

function addParticle() {
  const p = document.createElement('span');
  p.className = 'particle';

  const symbols = ['♡', '♥', '✦', '❤', '🎉'];
  p.textContent = symbols[Math.floor(Math.random() * symbols.length)];

  p.style.left = Math.random() * 100 + 'vw';
  p.style.fontSize = (10 + Math.random() * 17) + 'px';
  p.style.animationDuration = (7 + Math.random() * 8) + 's';

  particles.appendChild(p);
  setTimeout(() => p.remove(), 16000);
}

function burst(amount) {
  for (let i = 0; i < amount; i++) {
    setTimeout(addParticle, i * 65);
  }
}

setInterval(addParticle, 520);
burst(14);
