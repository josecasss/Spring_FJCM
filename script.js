const times  = ['day', 'dusk', 'night'];
const labels = ['Change Time of Day', 'Watch the Sunset', 'Bring Back the Sun'];
let timeIndex = 0;

const btn = document.getElementById('btnTime');
btn.addEventListener('click', e => {
  e.stopPropagation();
  timeIndex = (timeIndex + 1) % times.length;
  document.body.className = times[timeIndex] === 'day' ? '' : times[timeIndex];
  btn.textContent = labels[timeIndex];
});

const starsEl = document.getElementById('stars');
for (let i = 0; i < 80; i++) {
  const s = document.createElement('div');
  s.className = 'star';
  const size = Math.random() * 3 + 1;
  s.style.cssText = `
    width:${size}px; height:${size}px;
    top:${Math.random() * 55}%;
    left:${Math.random() * 100}%;
    animation-delay:${Math.random() * 3}s;
    animation-duration:${1.5 + Math.random() * 2}s;
  `;
  starsEl.appendChild(s);
}

const cloudData = [
  { w: 120, h: 40, top: 12, speed: 28, delay: 0 },
  { w: 90,  h: 30, top: 22, speed: 40, delay: -12 },
  { w: 150, h: 50, top: 8,  speed: 50, delay: -25 },
  { w: 80,  h: 28, top: 18, speed: 35, delay: -6 },
];

cloudData.forEach(({ w, h, top, speed, delay }) => {
  const c = document.createElement('div');
  c.className = 'cloud';
  c.style.cssText = `
    width:${w}px; height:${h}px; top:${top}%;
    animation-duration:${speed}s;
    animation-delay:${delay}s;
  `;
  const b1 = document.createElement('div');
  b1.style.cssText = `width:${h * 1.2}px; height:${h * 1.2}px; top:${-h * 0.5}px; left:${w * 0.15}px;`;
  const b2 = document.createElement('div');
  b2.style.cssText = `width:${h}px; height:${h}px; top:${-h * 0.3}px; left:${w * 0.45}px;`;
  c.append(b1, b2);
  document.body.appendChild(c);
});

const grassEl = document.getElementById('grass');
for (let i = 0; i < 60; i++) {
  const b = document.createElement('div');
  b.className = 'blade';
  const h = 20 + Math.random() * 35;
  b.style.cssText = `
    left:${(i / 60) * 100 + Math.random() * 1.5}%;
    height:${h}px;
    animation-delay:${Math.random() * 2}s;
    animation-duration:${1.5 + Math.random() * 1.5}s;
  `;
  grassEl.appendChild(b);
}

const flowerEmojis = ['🌸', '🌼', '🌺', '🌻', '💐', '🌷', '🏵️'];
let count = 0;
const counterEl = document.getElementById('counter');

document.addEventListener('click', e => {
  if (e.target === btn) return;
  const emoji = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
  const flower = document.createElement('div');
  flower.className = 'flower';
  flower.textContent = emoji;
  flower.style.left = (e.clientX - 16) + 'px';
  flower.style.top  = (e.clientY - 32) + 'px';
  document.body.appendChild(flower);
  count++;
  counterEl.textContent = `Flowers: ${count}`;
});
