const video = document.querySelector('#hero-video');
const canvas = document.querySelector('#fallback-canvas');
const media = document.querySelector('#hero-media');
const toggle = document.querySelector('#video-toggle');

function drawFallback() {
  const rect = canvas.getBoundingClientRect();
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, rect.width * scale);
  canvas.height = Math.max(1, rect.height * scale);
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  const w = rect.width, h = rect.height;
  ctx.fillStyle = '#c6cbcc'; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(17,19,21,.12)'; ctx.lineWidth = 1;
  for (let x = w * .48; x < w; x += 42) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
  for (let y = 32; y < h; y += 42) { ctx.beginPath(); ctx.moveTo(w * .4, y); ctx.lineTo(w, y); ctx.stroke(); }
  const cx = w * .68, cy = h * .45;
  const glow = ctx.createRadialGradient(cx, cy, 25, cx, cy, Math.min(w, h) * .48);
  glow.addColorStop(0, 'rgba(235,237,236,.88)'); glow.addColorStop(1, 'rgba(143,151,153,0)');
  ctx.fillStyle = glow; ctx.fillRect(w * .35, 0, w * .65, h);
  ctx.strokeStyle = 'rgba(35,42,45,.45)'; ctx.lineWidth = 14;
  ctx.beginPath(); ctx.arc(cx, cy, Math.min(w, h) * .19, -.5, Math.PI * 1.7); ctx.stroke();
  ctx.strokeStyle = '#0ea5b7'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(cx, cy, Math.min(w, h) * .19, -.48, .38); ctx.stroke();
  ctx.fillStyle = 'rgba(17,19,21,.78)'; ctx.font = '10px IBM Plex Mono, monospace'; ctx.fillText('ROBOSTUDIO / MACHINE STUDY 09', w * .52, h * .82);
}

function showFallback() { video.classList.remove('ready'); canvas.hidden = false; }
video.addEventListener('loadeddata', () => { video.classList.add('ready'); canvas.hidden = true; });
video.addEventListener('error', showFallback);
if (video.readyState >= 2) { video.classList.add('ready'); canvas.hidden = true; } else { drawFallback(); }
window.addEventListener('resize', drawFallback, { passive: true });

toggle.addEventListener('click', () => {
  if (video.paused) { video.play().catch(showFallback); toggle.innerHTML = 'PAUSE LOOP <span aria-hidden="true">Ⅱ</span>'; toggle.setAttribute('aria-pressed', 'false'); }
  else { video.pause(); toggle.innerHTML = 'PLAY LOOP <span aria-hidden="true">▶</span>'; toggle.setAttribute('aria-pressed', 'true'); }
});

document.querySelectorAll('.project-row').forEach((row) => {
  row.addEventListener('toggle', () => {
    if (row.open) document.querySelectorAll('.project-row').forEach((other) => { if (other !== row) other.open = false; });
  });
});

const email = 'engineering@robostudio.studio';
document.querySelector('#copy-email').addEventListener('click', async () => {
  const status = document.querySelector('.copy-status');
  try { await navigator.clipboard.writeText(email); status.textContent = 'ADDRESS COPIED'; }
  catch { status.textContent = email; }
});

document.querySelector('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = `Build enquiry — ${data.get('type')}`;
  const body = `Work email: ${data.get('email')}\nProject type: ${data.get('type')}\nTarget timeline: ${data.get('timeline')}\n\nBrief:\n${data.get('brief')}`;
  window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!reduceMotion.matches) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      const offset = Math.min(window.scrollY * .045, 28);
      media.style.setProperty('--media-shift', `${offset}px`);
      media.style.transform = `translateY(${offset}px)`;
      ticking = false;
    });
  }, { passive: true });
}
