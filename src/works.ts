import { CompositionLab } from './motion/CompositionLab';
import { profileContent } from './content/profile';

const root = document.documentElement;
const get = <T extends HTMLElement = HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
const button = (selector: string) => get<HTMLButtonElement>(selector);
const preference = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const motion = button('.motion-toggle');
let paused = root.dataset.motion === 'reduced';
let reduced = paused || preference.matches;

// Schedule the lab only while its springs are moving.
let frame = 0;
let previous = 0;
function requestLabFrame() {
  if (frame) return;
  frame = requestAnimationFrame((now) => {
    frame = 0;
    const elapsed = Math.min((now - previous) / 1000, 0.05);
    previous = now;
    if (lab.update(elapsed)) requestLabFrame();
  });
}
const lab = new CompositionLab(requestLabFrame, new AbortController().signal);

const revealTargets = Array.from(
  document.querySelectorAll<HTMLElement>('.story, .story-end, .clients a, .bio > *, footer .signoff')
);

function syncRevealState() {
  if (reduced) {
    revealTargets.forEach((element) => element.classList.add('is-visible'));
  }
}

function updateMotion() {
  reduced = paused || preference.matches;
  root.dataset.motion = reduced ? 'reduced' : 'full';
  motion.disabled = preference.matches;
  motion.setAttribute('aria-pressed', String(reduced));
  motion.title = reduced ? 'Resume motion' : 'Pause motion';
  motion.setAttribute('aria-label', motion.title);
  if (reduced) {
    document.getAnimations().forEach((animation) => animation.cancel());
    scene.style.removeProperty('--tilt-x');
    scene.style.removeProperty('--tilt-y');
    scene.classList.remove('is-tilting');
    document.querySelectorAll<HTMLElement>('.pill, .contact-link').forEach((el) => {
      el.style.removeProperty('translate');
    });
  }
  syncRevealState();
  lab.setReduced(reduced);
}
motion.onclick = () => {
  paused = !paused;
  try {
    localStorage.setItem('aman-gallery-motion', paused ? 'paused' : 'on');
  } catch {
    /* Session-only when storage is unavailable. */
  }
  updateMotion();
};
preference.addEventListener('change', updateMotion);
root.classList.add('active', 'js');

const gestures = new WeakMap<HTMLElement, Animation>();
function animate(element: HTMLElement, keyframes: Keyframe[], duration: number, easing = 'cubic-bezier(.16,1,.3,1)') {
  if (reduced) return;
  gestures.get(element)?.cancel();
  const animation = element.animate(keyframes, { duration, easing });
  gestures.set(element, animation);
  return animation;
}

const clock = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata',
  hour: 'numeric',
  minute: '2-digit'
});
const menuTime = document.querySelector<HTMLElement>('[data-menu-time]');
function tick() {
  const formatted = clock.format(new Date());
  get('time').textContent = formatted;
  if (menuTime) menuTime.textContent = formatted;
}
tick();
setInterval(tick, 30000);

const scene = get('.scene');
const bubble = get('output.speech');
const nightView = get('.night-view');
const lamp = button('.lamp');
const lighting = button('.lighting');
const menuLighting = button('.menu-lighting');
const nightImage = new Image();
nightImage.onload = () => {
  nightView.style.backgroundImage = 'url("' + nightImage.currentSrc + '")';
};
function loadNight() {
  if (nightImage.src) return;
  nightImage.sizes = get<HTMLSourceElement>('.scene source').sizes;
  nightImage.srcset = '/works/night810.avif 810w, /works/night1200.avif 1200w, /works/night1536.avif 1536w';
  nightImage.onerror = () => {
    nightImage.onerror = null;
    nightImage.removeAttribute('srcset');
    nightImage.src = '/works/night810.webp';
  };
  nightImage.src = '/works/night810.webp';
}
// Warm the night desk illustration once idle so toggling feels instantaneous.
const win = window as Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
};
if (win.requestIdleCallback) {
  win.requestIdleCallback(loadNight, { timeout: 2200 });
} else {
  setTimeout(loadNight, 1500);
}

new IntersectionObserver(([entry]) => scene.classList.toggle('away', !entry.isIntersecting)).observe(scene);

// Adaptive top hairline reading progress thread + visited section tracking.
const scrollThread = document.querySelector<HTMLElement>('.scroll-thread');
const threadColors: Record<string, string> = {
  home: '#c63b1b',
  work: '#1e1c19',
  zestt: '#ffd198',
  'wedding-save-the-date': '#ffe4ac',
  about: '#c63b1b',
  contact: '#ff8966'
};
const visitedLabels: Record<string, string> = {
  home: 'Desk',
  work: 'InternetReceipt',
  zestt: 'Zestt',
  'wedding-save-the-date': 'Shaadi Picture',
  lab: 'Lab'
};
const visited = new Set<string>(['Desk']);

let scrollPending = false;
function updateScrollProgress() {
  scrollPending = false;
  if (!scrollThread || reduced) return;
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const ratio = Math.min(1, Math.max(0, window.scrollY / max));
  scrollThread.style.setProperty('--progress', ratio.toFixed(4));
}
window.addEventListener(
  'scroll',
  () => {
    if (scrollPending || reduced) return;
    scrollPending = true;
    requestAnimationFrame(updateScrollProgress);
  },
  { passive: true }
);
updateScrollProgress();

const sectionObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const id = entry.target.id;
      const color = threadColors[id];
      if (color) {
        root.style.setProperty('--thread-color', root.classList.contains('night') && id === 'home' ? '#ff9365' : color);
      }
      const label = visitedLabels[id];
      if (label) visited.add(label);
    }
  },
  { rootMargin: '-40% 0px -45% 0px' }
);
for (const id of ['home', 'work', 'zestt', 'wedding-save-the-date', 'about', 'lab', 'contact']) {
  const el = document.getElementById(id);
  if (el) sectionObserver.observe(el);
}

// Smooth editorial reveals (never hides content under reduced motion or no-JS).
if (!reduced) {
  revealTargets.forEach((element) => element.classList.add('reveal-item'));
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
  );
  revealTargets.forEach((element) => revealObserver.observe(element));
}
updateMotion();

// Subtle GPU-composited desk tilt & specular sheen on fine-pointer desktops.
if (finePointer.matches) {
  scene.addEventListener('pointermove', (event) => {
    if (reduced || event.pointerType !== 'mouse') return;
    const rect = scene.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    const rx = (0.5 - ny) * 2.6;
    const ry = (nx - 0.5) * 2.6;
    scene.classList.add('is-tilting');
    scene.style.setProperty('--tilt-x', rx.toFixed(2) + 'deg');
    scene.style.setProperty('--tilt-y', ry.toFixed(2) + 'deg');
    scene.style.setProperty('--sheen-x', (nx * 100).toFixed(1) + '%');
    scene.style.setProperty('--sheen-y', (ny * 100).toFixed(1) + '%');
  });
  scene.addEventListener('pointerleave', () => {
    scene.classList.remove('is-tilting');
    scene.style.setProperty('--tilt-x', '0deg');
    scene.style.setProperty('--tilt-y', '0deg');
  });

  // Subtle magnetic micro-pull on primary pills and header contact button.
  document.querySelectorAll<HTMLElement>('.pill, .contact-link').forEach((el) => {
    el.addEventListener('pointermove', (event) => {
      if (reduced || event.pointerType !== 'mouse' || (el as HTMLButtonElement).disabled) return;
      const rect = el.getBoundingClientRect();
      const dx = ((event.clientX - rect.left) / rect.width - 0.5) * 7;
      const dy = ((event.clientY - rect.top) / rect.height - 0.5) * 5;
      el.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.removeProperty('translate');
    });
  });
}

let timeout = 0;
function say(message: string) {
  clearTimeout(timeout);
  bubble.textContent = message;
  bubble.hidden = false;
  animate(bubble, [{ transform: 'scale(.78)' }, { transform: 'scale(1.04)' }, { transform: 'none' }], 330);
  timeout = window.setTimeout(() => (bubble.hidden = true), 3500);
}
let hellos = 0;
let chai = 0;
button('.person').onclick = () => {
  const lines = ['Hello from Kolkata!', 'Chai? It’s by the laptop.', 'That printer owes me 3 hours.'];
  say(lines[hellos++ % lines.length]);
  animate(
    get('.person'),
    [{ rotate: '0deg' }, { rotate: '-24deg' }, { rotate: '14deg' }, { rotate: '0deg' }],
    430
  );
};
button('.chai').onclick = () => {
  chai++;
  say(
    chai === 1
      ? 'One chai, on the house.'
      : chai === 2
        ? 'Two cups. Now we’re talking.'
        : 'I’ll put the kettle back on.'
  );
};

function applyLighting(sourceControl: HTMLElement) {
  loadNight();
  const commit = () => {
    const night = root.classList.toggle('night');
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', night ? '#171c2b' : '#faf6eb');
    lamp.setAttribute('aria-pressed', String(night));
    lamp.dataset.hint = night ? 'Back to sunset' : 'After hours';
    get('.lamp span').textContent = night ? '☀' : '☾';
    const nextLabel = night ? 'Sunset <span>☀</span>' : 'After hours <span>☾</span>';
    lighting.innerHTML = nextLabel;
    menuLighting.innerHTML = nextLabel;
    menuLighting.setAttribute('aria-pressed', String(night));
    if (window.scrollY < window.innerHeight * 0.6) {
      root.style.setProperty('--thread-color', night ? '#ff9365' : '#c63b1b');
    }
    say(night ? 'Just one more commit…' : 'Back before sunset.');
  };

  if (reduced || !document.startViewTransition || sourceControl === menuLighting) {
    commit();
    return;
  }
  const rect = sourceControl.getBoundingClientRect();
  root.style.setProperty('--origin', rect.left + rect.width / 2 + 'px ' + (rect.top + rect.height / 2) + 'px');
  root.dataset.transition = 'lamp';
  const transition = document.startViewTransition(commit);
  transition.finished.finally(() => {
    if (root.dataset.transition === 'lamp') delete root.dataset.transition;
  });
}

for (const control of [lamp, lighting, menuLighting]) {
  control.onpointerenter = loadNight;
  control.onfocus = loadNight;
  control.onclick = () => applyLighting(control);
}

// Smooth height animation for all native <details> accordions while preserving semantics.
function animateDetails(details: HTMLDetailsElement) {
  const summary = details.querySelector('summary');
  if (!summary) return;
  let running: Animation | undefined;
  summary.addEventListener('click', (event) => {
    if (reduced) return;
    event.preventDefault();
    running?.cancel();
    const startHeight = details.offsetHeight;
    if (details.open) {
      const endHeight = summary.offsetHeight + parseFloat(getComputedStyle(details).paddingTop) + parseFloat(getComputedStyle(details).paddingBottom);
      details.style.overflow = 'hidden';
      running = details.animate(
        { height: [`${startHeight}px`, `${Math.max(summary.offsetHeight, endHeight)}px`] },
        { duration: 280, easing: 'cubic-bezier(.16,1,.3,1)' }
      );
      running.onfinish = () => {
        details.open = false;
        details.style.overflow = '';
        running = undefined;
      };
      running.oncancel = () => {
        details.style.overflow = '';
      };
    } else {
      details.open = true;
      const endHeight = details.offsetHeight;
      details.style.overflow = 'hidden';
      running = details.animate(
        { height: [`${startHeight}px`, `${endHeight}px`] },
        { duration: 360, easing: 'cubic-bezier(.16,1,.3,1)' }
      );
      running.onfinish = () => {
        details.style.overflow = '';
        running = undefined;
      };
      running.oncancel = () => {
        details.style.overflow = '';
      };
    }
  });
}
document.querySelectorAll<HTMLDetailsElement>('details').forEach(animateDetails);

const menu = get<HTMLDialogElement>('#menu');
button('.menu-toggle').onclick = () => menu.showModal();
menu.querySelectorAll('a').forEach(
  (link) =>
    (link.onclick = () => {
      menu.close();
      if (link.hash === '#lab') get<HTMLDetailsElement>('#lab').open = true;
    })
);
document.querySelectorAll('dialog').forEach((dialog) => {
  dialog.querySelector<HTMLButtonElement>('.close')!.onclick = () => dialog.close();
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    )
      dialog.close();
  });
});
const labDetails = get<HTMLDetailsElement>('#lab');
function revealLab() {
  if (location.hash === '#lab') labDetails.open = true;
}
revealLab();
window.addEventListener('hashchange', revealLab);
document
  .querySelectorAll('a[href="#lab"]')
  .forEach((link) => link.addEventListener('click', () => (labDetails.open = true)));

// Only explicit desk jumps use the iris. Keep normal anchor history and native scrolling elsewhere.
document.querySelectorAll<HTMLAnchorElement>('.hero a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (
      reduced ||
      !document.startViewTransition ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    const rect = link.getBoundingClientRect();
    root.style.setProperty(
      '--origin',
      rect.left + rect.width / 2 + 'px ' + (rect.top + rect.height / 2) + 'px'
    );
    const panel = get(link.hash);
    document.startViewTransition(() => {
      history.pushState(null, '', link.hash);
      panel.scrollIntoView({ behavior: 'instant' });
      panel.focus({ preventScroll: true });
      animate(
        panel.querySelector<HTMLElement>('.machine,.menu-card')!,
        [
          { transform: 'translateY(50px) rotate(-6deg)' },
          { transform: 'translateY(-3px) rotate(1deg)', offset: 0.75 },
          { transform: 'none' }
        ],
        640
      );
    });
  });
});

const days = [
  {
    name: 'The Tab Collector',
    order: '#042',
    art: 'collector',
    quote: 'I’ll read these later.',
    stats: '47 tabs opened · 23 closed',
    sites: { YouTube: 84, GitHub: 52, Reddit: 38, Wikipedia: 23, Figma: 21, Spotify: 20 }
  },
  {
    name: 'The Night Owl',
    order: '#043',
    art: 'owl',
    quote: 'I’m going to bed early.',
    stats: '14 episodes · “just one more”',
    sites: { Netflix: 72, YouTube: 43, Reddit: 38, Spotify: 27 }
  },
  {
    name: 'The Rabbit Holer',
    order: '#044',
    art: 'rabbit',
    quote: 'One quick question.',
    stats: '19 hops · coffee to Byzantium',
    sites: { Wikipedia: 108, Google: 16, Archive: 12, YouTube: 8 }
  },
  {
    name: 'The Regular',
    order: '#045',
    art: 'regular',
    quote: 'Just checking in. Again.',
    stats: 'Checked 11 times · nothing changed',
    sites: { Reddit: 53, GitHub: 36, Google: 23, Notion: 10 }
  },
  {
    name: 'The Deep Diver',
    order: '#046',
    art: 'diver',
    quote: 'I’m in the zone.',
    stats: '3 hours · zero notifications',
    sites: { Figma: 79, GitHub: 45, Notion: 31, Google: 17 }
  }
] satisfies {
  name: string;
  order: string;
  art: string;
  quote: string;
  stats: string;
  sites: Record<string, number>;
}[];
const slip = get('.slip');
const printerLed = get('.slot b');
const character = get<HTMLImageElement>('.character');
const billEl = get('#bill');
let prints = 0;
let ledTimer = 0;

function duration(minutes: number) {
  if (minutes < 60) return minutes + 'm';
  return Math.floor(minutes / 60) + 'h ' + String(minutes % 60).padStart(2, '0') + 'm';
}
function pair(label: string, value: string) {
  const row = document.createElement('div');
  const term = document.createElement('dt');
  const description = document.createElement('dd');
  term.textContent = label;
  description.textContent = value;
  row.append(term, description);
  return row;
}
function hopCharacter() {
  animate(
    character,
    [
      { transform: 'translateY(0)' },
      { transform: 'translateY(-28px) rotate(-9deg)' },
      { transform: 'translateY(0) rotate(3deg)' },
      { transform: 'none' }
    ],
    520,
    'cubic-bezier(.22,1.38,.36,1)'
  );
}
character.onclick = () => {
  hopCharacter();
};

function printDay() {
  prints++;
  const sample = days[prints % days.length];
  const sites = Object.entries(sample.sites);
  const rows = sites.map(([site, minutes], index) => {
    const row = pair(site, duration(minutes));
    if (!reduced) {
      row.classList.add('line-in');
      row.style.animationDelay = 120 + index * 42 + 'ms';
    }
    return row;
  });
  get('.sites').replaceChildren(...rows);
  const total = sites.reduce((sum, [, minutes]) => sum + minutes, 0);
  get('.slip .total b').textContent = duration(total);
  get('.slip-meta').textContent = `ORDER ${sample.order} · LOCAL ONLY`;
  get('.slip-stats').textContent = sample.stats;
  const minutes = total % 60;
  billEl.textContent = Math.floor(total / 60) + ' hours' + (minutes ? ' and ' + minutes + ' minutes' : '');
  billEl.classList.remove('is-updated');
  void billEl.offsetWidth;
  if (!reduced) billEl.classList.add('is-updated');
  get('.slip mark').textContent = sample.name;
  get('.slip q').textContent = sample.quote;
  character.src = '/works/' + sample.art + '.png';
  visited.add('InternetReceipt');

  clearTimeout(ledTimer);
  printerLed.classList.remove('printing');
  void printerLed.offsetWidth;
  if (!reduced) {
    printerLed.classList.add('printing');
    ledTimer = window.setTimeout(() => printerLed.classList.remove('printing'), 680);
  }
  animate(
    slip,
    [
      { transform: 'translateY(-96%)' },
      { transform: 'translateY(-48%)', offset: 0.36 },
      { transform: 'translateY(-45%)', offset: 0.48 },
      { transform: 'translateY(1%)', offset: 0.92 },
      { transform: 'none' }
    ],
    680
  );
  hopCharacter();
}

button('#print').onclick = printDay;
// Sideways pulls tear off a day. Vertical movement stays with the browser.
type Pull = { id: number; start: number; last: number; time: number; speed: number };
let pull: Pull | undefined;
slip.onpointerdown = (event) => {
  if (reduced || !event.isPrimary || event.button !== 0) return;
  gestures.get(slip)?.cancel();
  slip.setPointerCapture(event.pointerId);
  pull = { id: event.pointerId, start: event.clientX, last: event.clientX, time: event.timeStamp, speed: 0 };
};
slip.onpointermove = (event) => {
  if (pull?.id !== event.pointerId) return;
  const dx = event.clientX - pull.start;
  const angle = Math.tanh(dx / 150) * -22;
  pull.speed = (event.clientX - pull.last) / Math.max(1, event.timeStamp - pull.time);
  pull.last = event.clientX;
  pull.time = event.timeStamp;
  slip.style.transform = 'rotate(' + angle + 'deg)';
  slip.classList.toggle('is-tearing', Math.abs(dx) > 62);
};
function release(event: PointerEvent) {
  if (!pull || pull.id !== event.pointerId) return;
  const dx = pull.last - pull.start;
  const flick = event.timeStamp - pull.time < 90 && Math.abs(pull.speed) > 0.48 && Math.abs(dx) > 24;
  const start = slip.style.transform;
  pull = undefined;
  slip.classList.remove('is-tearing');
  slip.style.removeProperty('transform');
  if (event.type === 'pointerup' && (Math.abs(dx) > 62 || flick)) {
    printDay();
  } else if (start) {
    animate(
      slip,
      [
        { transform: start },
        { transform: 'rotate(' + Math.sign(dx) * 2 + 'deg)', offset: 0.6 },
        { transform: 'none' }
      ],
      340
    );
  }
}
slip.onpointerup = release;
slip.onlostpointercapture = release;
slip.onpointercancel = release;

// Zestt — From table to live kitchen queue.
const items = Array.from(document.querySelectorAll<HTMLButtonElement>('.choices button'));
const order = button('#order');
const ticket = get('.ticket');
const menuPage = get('.menu-page');
const reset = button('.ticket button');
let orders = 0;
let statusTimers: number[] = [];
const selected = () => items.filter((item) => item.getAttribute('aria-pressed') === 'true');
function clearOrderTimers() {
  statusTimers.forEach((id) => clearTimeout(id));
  statusTimers = [];
}
function syncOrderLabel() {
  const count = selected().length;
  order.disabled = !count;
  order.textContent = count ? `Send ${count} ${count === 1 ? 'item' : 'items'} to kitchen` : 'Send to kitchen';
}
function choose(item: HTMLButtonElement, checked: boolean) {
  item.setAttribute('aria-pressed', String(checked));
  const icon = item.querySelector('span')!;
  icon.textContent = checked ? '✓' : '＋';
  if (checked) animate(icon, [{ scale: '.5' }, { scale: '1.35' }, { scale: '1' }], 280);
}
items.forEach(
  (item) =>
    (item.onclick = () => {
      choose(item, item.getAttribute('aria-pressed') !== 'true');
      syncOrderLabel();
    })
);
order.onclick = () => {
  clearOrderTimers();
  orders++;
  visited.add('Zestt');
  get('.ticket ul').replaceChildren(
    ...selected().map((item) => {
      const line = document.createElement('li');
      line.textContent = '1 × ' + (item.dataset.dish ?? item.firstChild!.textContent);
      return line;
    })
  );
  menuPage.inert = true;
  ticket.dataset.stage = '0';
  ticket.hidden = false;
  get('.ticket h3').focus({ preventScroll: true });
  const status = get('.ticket output');
  status.textContent = 'In the queue';
  statusTimers.push(
    window.setTimeout(() => {
      ticket.dataset.stage = '1';
      status.textContent = 'Preparing your order';
    }, 900),
    window.setTimeout(() => {
      ticket.dataset.stage = '2';
      status.textContent = 'On its way to Table 07';
    }, 2300)
  );
};
reset.onclick = () => {
  clearOrderTimers();
  ticket.hidden = true;
  ticket.dataset.stage = '0';
  menuPage.inert = false;
  items.forEach((item) => choose(item, false));
  syncOrderLabel();
  items[0].focus({ preventScroll: true });
  animate(
    menuPage,
    [
      { opacity: 0, transform: 'translateY(10px)' },
      { opacity: 1, transform: 'none' }
    ],
    300
  );
};

const videoDialog = get<HTMLDialogElement>('#video-dialog');
const video = get<HTMLVideoElement>('video');
const walkthrough = new URL('../assets/zestt/guest-walkthrough.mp4', import.meta.url).href;
videoDialog.onclose = () => video.pause();
button('[data-open-video]').onclick = () => {
  if (!video.src) {
    video.poster = new URL('../assets/zestt/guest-poster.jpg', import.meta.url).href;
    video.src = walkthrough;
  }
  videoDialog.showModal();
  void video.play().catch(() => {
    /* Native controls can resume playback. */
  });
};
video.onerror = () => {
  const link = get<HTMLAnchorElement>('.video-error');
  link.href = walkthrough;
  link.hidden = false;
};

// The Shaadi Picture — clickable poster + button synced together.
const poster = get('.poster');
const reveal = button('#reveal');
function toggleCurtains() {
  const drawn = poster.classList.toggle('drawn');
  reveal.textContent = drawn ? 'Return to the poster' : 'Draw the curtains';
  reveal.setAttribute('aria-pressed', String(drawn));
  if (drawn) visited.add('Shaadi Picture');
}
reveal.onclick = toggleCurtains;
poster.onclick = toggleCurtains;

// Interactive About portrait reaction.
const portrait = get('.portrait');
const portraitCaption = portrait.querySelector('span')!;
const portraitNotes = ['Kolkata, India', 'Chai > espresso', 'Still shipping', 'Kolkata, India'];
let portraitStep = 0;
portrait.onclick = () => {
  portraitStep = (portraitStep + 1) % portraitNotes.length;
  portraitCaption.textContent = portraitNotes[portraitStep];
  animate(
    portrait.querySelector('img')!,
    [{ rotate: '0deg', scale: '1' }, { rotate: '10deg', scale: '1.05' }, { rotate: '-3deg', scale: '1' }, { rotate: '0deg', scale: '1' }],
    460,
    'cubic-bezier(.22,1.38,.36,1)'
  );
};

// Footer copy email pill.
const copy = button('.copy');
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(profileContent.email);
    copy.textContent = '✓ Copied';
    copy.classList.add('is-copied');
  } catch {
    const range = document.createRange();
    range.selectNodeContents(get('.contact-button'));
    window.getSelection()?.removeAllRanges();
    window.getSelection()?.addRange(range);
    copy.textContent = 'Email selected';
  }
  animate(copy, [{ scale: '0.92' }, { scale: '1.06' }, { scale: '1' }], 260);
  setTimeout(() => {
    copy.textContent = 'Copy';
    copy.classList.remove('is-copied');
  }, 2400);
};

const receipt = get<HTMLDialogElement>('#souvenir');
const visitedLine = get('.stub-visited');
const tally = () =>
  Object.entries({ Hellos: hellos, 'Cups of chai': chai, 'Days printed': prints, 'Lunch orders': orders });
button('#keepsake').onclick = () => {
  get('.stub dl').replaceChildren(...tally().map(([label, count]) => pair(label, String(count))));
  const explored = Array.from(visited).join(' · ');
  if (explored) {
    visitedLine.textContent = 'Explored: ' + explored;
    visitedLine.hidden = false;
  }
  receipt.showModal();
};
button('#save').onclick = () => {
  const canvas = document.createElement('canvas');
  const w = 720;
  const h = 980;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  // Draw thermal receipt paper with serrated top and bottom edges.
  ctx.fillStyle = '#fffaf0';
  ctx.beginPath();
  ctx.moveTo(0, 14);
  for (let x = 0; x < w; x += 24) {
    ctx.lineTo(x + 12, 0);
    ctx.lineTo(x + 24, 14);
  }
  ctx.lineTo(w, h - 14);
  for (let x = w; x > 0; x -= 24) {
    ctx.lineTo(x - 12, h);
    ctx.lineTo(x - 24, h - 14);
  }
  ctx.closePath();
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#6b6457';
  ctx.font = '20px Mono, monospace';
  ctx.fillText('VISITOR STUB · LOCAL ONLY', w / 2, 74);

  ctx.fillStyle = '#c63b1b';
  ctx.font = '86px Display, serif';
  ctx.fillText('Aman Works.', w / 2, 166);

  ctx.font = '26px Mono, monospace';
  ctx.fillStyle = '#211e19';
  ctx.fillText('Kolkata, India', w / 2, 224);
  ctx.fillText('----------------------------------', w / 2, 276);

  [...tally(), ['Total', '₹0']].forEach(([key, value], index) => {
    const y = 342 + index * 68;
    ctx.textAlign = 'left';
    ctx.fillStyle = index === 4 ? '#c63b1b' : '#211e19';
    ctx.fillText(String(key), 84, y);
    ctx.textAlign = 'right';
    ctx.fillText(String(value), w - 84, y);
  });

  ctx.textAlign = 'center';
  ctx.fillStyle = '#211e19';
  ctx.fillText('----------------------------------', w / 2, 668);

  ctx.fillStyle = '#5d5649';
  ctx.font = '20px Mono, monospace';
  const explored = Array.from(visited).join(' · ');
  ctx.fillText('Explored: ' + explored.slice(0, 44), w / 2, 718);

  ctx.fillStyle = '#211e19';
  ctx.font = '26px Mono, monospace';
  ctx.fillText('Thanks for dropping by.', w / 2, 780);

  // Barcode strip.
  let bx = 130;
  const pattern = [4, 6, 3, 4, 8, 5, 3, 7, 5, 3, 9, 4, 3, 6, 5, 4, 8, 5, 3, 7, 4, 5, 8, 4, 6, 3, 4, 9, 5, 3, 7, 5];
  ctx.fillStyle = '#1d1a16';
  pattern.forEach((step, i) => {
    if (i % 2 === 0) ctx.fillRect(bx, 822, step * 2.8, 56);
    bx += step * 3.1;
  });

  ctx.fillStyle = '#6b6457';
  ctx.font = '22px Mono, monospace';
  ctx.fillText('amanworks.in', w / 2, 924);

  const download = document.createElement('a');
  download.download = 'aman-works-receipt.png';
  download.href = canvas.toDataURL();
  download.click();
};
