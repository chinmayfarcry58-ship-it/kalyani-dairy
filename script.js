const pages = document.querySelectorAll('.page');
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');

let current = 0;
music.volume = 0.4;

function showPage(index) {
  pages.forEach((page, i) => {
    if (i < index) page.classList.add('flipped');
    else page.classList.remove('flipped');
  });
}

document.querySelectorAll('.next').forEach(btn => {
  btn.addEventListener('click', () => {
    current++;
    showPage(current);
  });
});

document.querySelector('.restart').addEventListener('click', () => {
  current = 0;
  showPage(current);
});

musicBtn.addEventListener('click', () => {
  if (music.paused) {
    music.play();
    musicBtn.textContent = '🎵 Pause Music';
  } else {
    music.pause();
    musicBtn.textContent = '▶️ Play Music';
  }
});

// Allow tap to play music on mobile
document.body.addEventListener('click', () => {
  music.play().catch(() => {});
}, { once: true });
