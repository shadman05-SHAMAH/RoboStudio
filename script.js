const video = document.querySelector('#hero-video');
const canvas = document.querySelector('#fallback-canvas');
const media = document.querySelector('#hero-media');
const loopToggle = document.querySelector('#video-toggle');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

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

function updateLoopControl() {
  const paused = video.paused;
  loopToggle.setAttribute('aria-pressed', String(paused));
  loopToggle.setAttribute('aria-label', paused ? 'Resume hero video' : 'Pause hero video');
  loopToggle.firstChild.textContent = paused ? 'RESUME LOOP ' : 'PAUSE LOOP ';
  loopToggle.querySelector('span').textContent = paused ? '▶' : 'Ⅱ';
}

function startLoop() {
  if (reduceMotion.matches) {
    video.pause();
    updateLoopControl();
    return;
  }
  video.play().catch(updateLoopControl);
}

function showFallback() {
  video.classList.remove('ready');
  video.pause();
  canvas.hidden = false;
  updateLoopControl();
}

video.addEventListener('loadeddata', () => {
  video.classList.add('ready');
  canvas.hidden = true;
  startLoop();
});
video.addEventListener('error', showFallback);
video.addEventListener('play', updateLoopControl);
video.addEventListener('pause', updateLoopControl);
if (video.readyState >= 2) { video.classList.add('ready'); canvas.hidden = true; startLoop(); } else { drawFallback(); updateLoopControl(); }
window.addEventListener('resize', drawFallback, { passive: true });

loopToggle.addEventListener('click', () => {
  if (video.paused) video.play().catch(updateLoopControl);
  else video.pause();
});
reduceMotion.addEventListener('change', (event) => {
  if (event.matches) video.pause();
  else if (video.readyState >= 2) video.play().catch(updateLoopControl);
  updateLoopControl();
});

document.querySelectorAll('.project-row').forEach((row) => {
  row.addEventListener('toggle', () => {
    row.querySelector('summary').setAttribute('aria-expanded', String(row.open));
    if (row.open) document.querySelectorAll('.project-row').forEach((other) => { if (other !== row) other.open = false; });
  });
});

const email = 'engineering@robostudio.studio';
document.querySelector('#copy-email').addEventListener('click', async () => {
  const status = document.querySelector('.copy-status');
  try { await navigator.clipboard.writeText(email); status.textContent = 'COPIED'; }
  catch { status.textContent = `COPY FAILED — ${email}`; }
});

document.querySelector('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  const data = new FormData(event.currentTarget);
  const subject = `Build enquiry — ${data.get('type')}`;
  const body = `Work email: ${data.get('email')}\nProject type: ${data.get('type')}\nTarget timeline: ${data.get('timeline')}\n\nBrief:\n${data.get('brief')}`;
  document.querySelector('#form-status').textContent = 'Opening your email app with a project draft…';
  document.querySelector('#contact-form .submit-button').firstChild.textContent = 'OPENING EMAIL ';
  window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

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
