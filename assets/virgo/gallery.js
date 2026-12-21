const video = document.querySelector('#virgo video');
const playButton = document.querySelector('#virgo .clip button');
playButton.hidden = false;
playButton.addEventListener('click', () => video.play());
video.addEventListener('play', () => {
  playButton.hidden = true;
}, { once: true });

const viewer = document.querySelector('#virgo-viewer');
const photos = [...document.querySelectorAll('#virgo .photos a')];
const preview = viewer.querySelector('img');
const counter = viewer.querySelector('span');
let current = 0;

function showPhoto(index) {
  current = (index + photos.length) % photos.length;
  const link = photos[current];
  preview.src = link.href;
  preview.alt = link.querySelector('img').alt;
  counter.textContent = `${current + 1} / ${photos.length}`;
}

photos.forEach((link, index) => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || !viewer.showModal) return;
    event.preventDefault();
    showPhoto(index);
    viewer.showModal();
  });
});

viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
  if (event.target.matches('button[data-step]')) {
    showPhoto(current + Number(event.target.dataset.step));
  }
});

viewer.querySelector('button[autofocus]').addEventListener('click', () => viewer.close());
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showPhoto(current - 1);
  if (event.key === 'ArrowRight') showPhoto(current + 1);
});
