// Postcard from Kolkata: tactile rubber-stamp studio with high-res PNG export.

export type StampId = 'bridge' | 'chai' | 'tram' | 'durga' | 'receipt' | 'victoria';
export type PostcardInk = 'sunset' | 'night';

interface StampDef {
  id: StampId;
  label: string;
  caption: string;
  colorSunset: string;
  colorNight: string;
  viewBox: string;
  svgInner: string;
  defaultSize: number; // % of postcard width
}

interface PlacedStamp {
  uid: number;
  id: StampId;
  x: number; // % (0..100)
  y: number; // % (0..100)
  rot: number; // deg
  size: number; // % of postcard width
}

export const STAMPS: readonly StampDef[] = [
  {
    id: 'bridge',
    label: 'Howrah Bridge',
    caption: 'Steel arches over Hooghly',
    colorSunset: '#c63b1b',
    colorNight: '#ff9365',
    viewBox: '0 0 120 76',
    defaultSize: 28,
    svgInner: `
      <g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M6 56 H114"/>
        <path d="M22 56 V20 L34 20 V56"/>
        <path d="M86 56 V20 L98 20 V56"/>
        <path d="M8 56 Q22 30 28 20 Q60 44 92 20 Q98 30 112 56"/>
        <path d="M28 20 L44 43 L60 32 L76 43 L92 20"/>
        <path d="M34 33 L46 56 M46 42 L58 56 M62 56 L74 42 M74 56 L86 33"/>
        <path d="M22 28 H34 M22 38 H34 M86 28 H98 M86 38 H98"/>
        <path d="M12 64 Q24 60 36 64 T60 64 T84 64 T108 64" stroke-width="2"/>
        <path d="M24 71 Q38 68 52 71 T80 71 T98 71" stroke-width="1.6" opacity="0.72"/>
      </g>`
  },
  {
    id: 'chai',
    label: 'Cutting Chai',
    caption: 'Fluted glass, ginger steam',
    colorSunset: '#8a3a18',
    colorNight: '#f4b560',
    viewBox: '0 0 88 96',
    defaultSize: 16,
    svgInner: `
      <g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M23 36 H65 L59 84 Q58 88 53 88 H35 Q30 88 29 84 Z"/>
        <path d="M25 49 Q44 53 63 49"/>
        <path d="M34 49 L36 86 M44 51 V87 M54 49 L52 86" stroke-width="1.7" opacity="0.75"/>
        <path d="M34 27 C30 20 38 15 34 8"/>
        <path d="M44 25 C40 17 48 12 44 5"/>
        <path d="M54 27 C50 20 58 15 54 8"/>
        <path d="M18 90 H70" stroke-width="1.8" opacity="0.5"/>
      </g>`
  },
  {
    id: 'tram',
    label: 'Yellow Tram',
    caption: 'Heritage Kolkata streetcar',
    colorSunset: '#1d4d44',
    colorNight: '#7dd3b0',
    viewBox: '0 0 116 84',
    defaultSize: 23,
    svgInner: `
      <g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M42 10 H74 M58 10 L50 24 L66 24 L58 10"/>
        <rect x="14" y="25" width="88" height="40" rx="8"/>
        <path d="M14 48 H102"/>
        <rect x="23" y="32" width="14" height="12" rx="2"/>
        <rect x="42" y="32" width="14" height="12" rx="2"/>
        <rect x="60" y="32" width="14" height="12" rx="2"/>
        <rect x="79" y="32" width="14" height="12" rx="2"/>
        <circle cx="23" cy="56" r="2.6" fill="currentColor"/>
        <circle cx="93" cy="56" r="2.6" fill="currentColor"/>
        <path d="M36 56 H80" stroke-width="1.8"/>
        <circle cx="32" cy="70" r="5"/>
        <circle cx="84" cy="70" r="5"/>
        <path d="M6 76 H110" stroke-width="2"/>
      </g>`
  },
  {
    id: 'durga',
    label: 'Maa Durga',
    caption: 'Autumn in North Kolkata',
    colorSunset: '#a31c2e',
    colorNight: '#ff7086',
    viewBox: '0 0 112 88',
    defaultSize: 21,
    svgInner: `
      <g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M56 12 L48 25 H64 Z"/>
        <path d="M32 28 Q56 14 80 28"/>
        <path d="M16 40 Q32 28 48 40"/>
        <path d="M64 40 Q80 28 96 40"/>
        <path d="M14 52 Q31 40 46 52 Q31 61 14 52 Z"/>
        <path d="M66 52 Q81 40 98 52 Q81 61 66 52 Z"/>
        <circle cx="31" cy="52" r="4.2" fill="currentColor"/>
        <circle cx="81" cy="52" r="4.2" fill="currentColor"/>
        <path d="M56 32 Q51 42 56 49 Q61 42 56 32 Z" fill="currentColor"/>
        <circle cx="56" cy="22" r="2.4" fill="currentColor"/>
        <path d="M56 54 L53 64 Q56 66 59 64"/>
        <path d="M45 73 Q56 79 67 73"/>
        <circle cx="40" cy="30" r="1.4" fill="currentColor"/>
        <circle cx="72" cy="30" r="1.4" fill="currentColor"/>
      </g>`
  },
  {
    id: 'receipt',
    label: 'Receipt Doodle',
    caption: '3h 58m well spent',
    colorSunset: '#2c3e6b',
    colorNight: '#d9ff52',
    viewBox: '0 0 84 100',
    defaultSize: 16,
    svgInner: `
      <g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M16 14 L22 8 L28 14 L34 8 L40 14 L46 8 L52 14 L58 8 L64 14 L68 10 V88 L62 82 L56 88 L50 82 L44 88 L38 82 L32 88 L26 82 L20 88 L16 84 Z"/>
        <path d="M26 27 H58"/>
        <path d="M26 37 H48 M54 37 H58"/>
        <path d="M26 46 H44 M52 46 H58"/>
        <path d="M26 55 H50 M55 55 H58"/>
        <path d="M24 64 H60" stroke-dasharray="3 3"/>
        <circle cx="35" cy="73" r="1.8" fill="currentColor"/>
        <circle cx="49" cy="73" r="1.8" fill="currentColor"/>
        <path d="M36 77 Q42 81 48 77"/>
      </g>`
  },
  {
    id: 'victoria',
    label: 'Victoria Memorial',
    caption: 'Marble dome on the Maidan',
    colorSunset: '#4b3d7a',
    colorNight: '#c9a8ff',
    viewBox: '0 0 116 88',
    defaultSize: 23,
    svgInner: `
      <g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M58 10 V22 M54 15 L58 11 L62 15"/>
        <path d="M40 42 C40 23 76 23 76 42"/>
        <path d="M49 42 C49 28 67 28 67 42" stroke-width="1.6" opacity="0.72"/>
        <path d="M20 42 C20 33 32 33 32 42 M26 31 V35"/>
        <path d="M84 42 C84 33 96 33 96 42 M90 31 V35"/>
        <path d="M14 42 H102 M18 42 V72 M98 42 V72"/>
        <path d="M50 72 V55 Q58 46 66 55 V72"/>
        <path d="M28 48 V72 M38 48 V72 M78 48 V72 M88 48 V72" stroke-width="1.9"/>
        <path d="M8 72 H108"/>
        <path d="M18 79 H98" stroke-width="1.7" opacity="0.65"/>
      </g>`
  }
];

const STAMP_MAP = new Map<StampId, StampDef>(STAMPS.map((s) => [s.id, s]));

function formatPostmarkDate(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
      .format(new Date())
      .toUpperCase();
  } catch {
    return 'KOLKATA';
  }
}

export interface PostcardController {
  setInk(ink: PostcardInk): void;
  setReduced(reduced: boolean): void;
}

export function initPostcardStudio(
  root: HTMLElement,
  opts: { onFirstStamp?: () => void } = {}
): PostcardController {
  const card = root.querySelector<HTMLElement>('[data-pc-card]')!;
  const layer = root.querySelector<HTMLElement>('[data-pc-layer]')!;
  const ghost = root.querySelector<HTMLElement>('[data-pc-ghost]')!;
  const status = root.querySelector<HTMLElement>('[data-pc-status]')!;
  const countEl = root.querySelector<HTMLElement>('[data-pc-count]')!;
  const postmarkDate = root.querySelector<HTMLElement>('[data-pc-date]')!;
  const messageBox = root.querySelector<HTMLElement>('.pc-message')!;
  const noteInput = root.querySelector<HTMLTextAreaElement>('[data-pc-note]')!;
  const undoBtn = root.querySelector<HTMLButtonElement>('[data-pc-undo]')!;
  const clearBtn = root.querySelector<HTMLButtonElement>('[data-pc-clear]')!;
  const saveBtn = root.querySelector<HTMLButtonElement>('[data-pc-save]')!;
  const randomBtn = root.querySelector<HTMLButtonElement>('[data-pc-random]')!;
  const stampButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-pc-stamp]'));
  const inkButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-pc-ink]'));

  postmarkDate.textContent = formatPostmarkDate();

  let activeStamp: StampId = 'bridge';
  let ink: PostcardInk = 'sunset';
  let reduced = false;
  let nextUid = 1;
  let notified = false;
  const placed: PlacedStamp[] = [];

  // Default tasteful starter stamp so the postcard feels alive on arrival.
  const starterStamps: Array<{ id: StampId; x: number; y: number; rot: number }> = [
    { id: 'bridge', x: 28, y: 46, rot: -4 },
    { id: 'chai', x: 44, y: 74, rot: 7 }
  ];

  const stampColor = (def: StampDef) => (ink === 'night' ? def.colorNight : def.colorSunset);

  function renderGhost() {
    const def = STAMP_MAP.get(activeStamp)!;
    ghost.style.width = `${def.defaultSize}%`;
    ghost.style.color = stampColor(def);
    ghost.innerHTML = `<svg viewBox="${def.viewBox}" aria-hidden="true">${def.svgInner}</svg>`;
  }

  function updateControls() {
    const count = placed.length;
    countEl.textContent = `${count} ${count === 1 ? 'stamp' : 'stamps'}`;
    undoBtn.disabled = count === 0;
    clearBtn.disabled = count === 0;
    card.classList.toggle('is-postmarked', count > 0);
  }

  function createStampElement(item: PlacedStamp, animateIn: boolean): HTMLButtonElement {
    const def = STAMP_MAP.get(item.id)!;
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'pc-placed';
    if (animateIn && !reduced) el.classList.add('is-landing');
    el.dataset.uid = String(item.uid);
    el.dataset.stampId = item.id;
    el.setAttribute('aria-label', `${def.label} stamp. Drag to move or press Backspace to remove.`);
    el.style.left = `${item.x}%`;
    el.style.top = `${item.y}%`;
    el.style.width = `${item.size}%`;
    el.style.setProperty('--rot', `${item.rot}deg`);
    el.style.color = stampColor(def);
    el.innerHTML = `<svg viewBox="${def.viewBox}" aria-hidden="true">${def.svgInner}</svg>`;

    // Drag to reposition an already-placed stamp.
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let origX = item.x;
    let origY = item.y;

    el.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      origX = item.x;
      origY = item.y;
      el.setPointerCapture(e.pointerId);
      el.classList.add('is-dragging');
    });

    el.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const rect = card.getBoundingClientRect();
      const dx = ((e.clientX - startX) / rect.width) * 100;
      const dy = ((e.clientY - startY) / rect.height) * 100;
      if (Math.abs(dx) > 0.6 || Math.abs(dy) > 0.6) moved = true;
      const nextX = Math.max(8, Math.min(92, origX + dx));
      const nextY = Math.max(12, Math.min(88, origY + dy));
      if (isInMessageZone(rect.left + (nextX / 100) * rect.width, rect.top + (nextY / 100) * rect.height)) {
        return;
      }
      item.x = nextX;
      item.y = nextY;
      el.style.left = `${item.x}%`;
      el.style.top = `${item.y}%`;
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove('is-dragging');
      if (moved) {
        status.textContent = `Moved ${def.label} stamp.`;
      }
    };
    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);

    // Keyboard nudge & delete on focused placed stamp.
    el.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 5 : 2;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        item.x = Math.max(8, item.x - step);
        el.style.left = `${item.x}%`;
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        item.x = Math.min(92, item.x + step);
        el.style.left = `${item.x}%`;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        item.y = Math.max(12, item.y - step);
        el.style.top = `${item.y}%`;
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        item.y = Math.min(88, item.y + step);
        el.style.top = `${item.y}%`;
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        e.preventDefault();
        const idx = placed.findIndex((p) => p.uid === item.uid);
        if (idx >= 0) {
          placed.splice(idx, 1);
          el.remove();
          updateControls();
          status.textContent = `Removed ${def.label} stamp.`;
        }
      }
    });

    if (animateIn && !reduced) {
      el.addEventListener('animationend', () => el.classList.remove('is-landing'), { once: true });
    }
    return el;
  }

  function spawnRipple(x: number, y: number, color: string) {
    if (reduced) return;
    const ripple = document.createElement('span');
    ripple.className = 'pc-ripple';
    ripple.style.left = `${x}%`;
    ripple.style.top = `${y}%`;
    ripple.style.borderColor = color;
    layer.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
  }

  function addStamp(id: StampId, x: number, y: number, rot?: number, animateIn = true, announce = true) {
    const def = STAMP_MAP.get(id)!;
    const clampedX = Math.max(10, Math.min(90, x));
    const clampedY = Math.max(15, Math.min(86, y));
    const angle = rot ?? Math.round((Math.random() * 16 - 8) * 10) / 10;
    const item: PlacedStamp = {
      uid: nextUid++,
      id,
      x: clampedX,
      y: clampedY,
      rot: angle,
      size: def.defaultSize
    };
    placed.push(item);
    layer.appendChild(createStampElement(item, animateIn));
    if (animateIn) spawnRipple(clampedX, clampedY, stampColor(def));
    updateControls();
    if (announce) {
      status.textContent = `Stamped ${def.label}. Tap anywhere to add another, or drag to move.`;
      if (!notified) {
        notified = true;
        opts.onFirstStamp?.();
      }
    }
  }

  function selectStamp(id: StampId) {
    activeStamp = id;
    stampButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.pcStamp === id));
    });
    renderGhost();
    const def = STAMP_MAP.get(id)!;
    status.textContent = `${def.label} inked. Click or tap the postcard to stamp.`;
  }

  function setInk(nextInk: PostcardInk) {
    ink = nextInk;
    root.dataset.ink = ink;
    inkButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.pcInk === ink));
    });
    // Recolour every placed stamp to match the active cardstock & ink palette.
    layer.querySelectorAll<HTMLElement>('.pc-placed').forEach((el) => {
      const def = STAMP_MAP.get(el.dataset.stampId as StampId);
      if (def) el.style.color = stampColor(def);
    });
    renderGhost();
  }

  // Stamp selection tray.
  stampButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectStamp(btn.dataset.pcStamp as StampId);
    });
  });

  // Ink toggle (Sunset cotton vs Night indigo).
  inkButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.pcInk as PostcardInk;
      setInk(next);
      status.textContent = next === 'night' ? 'Switched to After Hours indigo ink.' : 'Switched to Sunset cotton cardstock.';
    });
  });

  const isInMessageZone = (clientX: number, clientY: number) => {
    const r = messageBox.getBoundingClientRect();
    const pad = 4;
    return clientX >= r.left - pad && clientX <= r.right + pad && clientY >= r.top - pad && clientY <= r.bottom + pad;
  };

  // Click/tap on the postcard to stamp (never over the message lines).
  card.addEventListener('pointerdown', (e) => {
    const target = e.target as HTMLElement;
    if (target.closest('.pc-placed') || target.closest('.pc-message') || target.closest('textarea, input')) return;
    if (isInMessageZone(e.clientX, e.clientY)) {
      noteInput.focus();
      return;
    }
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    addStamp(activeStamp, x, y);
  });

  // Ghost preview follows pointer on fine-pointer devices.
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  card.addEventListener('pointermove', (e) => {
    if (!finePointer.matches || reduced) return;
    const target = e.target as HTMLElement;
    if (
      target.closest('.pc-placed') ||
      target.closest('.pc-message') ||
      target.closest('textarea, input') ||
      isInMessageZone(e.clientX, e.clientY)
    ) {
      ghost.classList.remove('is-visible');
      return;
    }
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    ghost.style.left = `${x}%`;
    ghost.style.top = `${y}%`;
    ghost.classList.add('is-visible');
  });
  card.addEventListener('pointerleave', () => ghost.classList.remove('is-visible'));

  // Keyboard stamping on the postcard canvas.
  card.addEventListener('keydown', (e) => {
    if (e.target !== card) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const x = 18 + ((placed.length * 19) % 34);
      const y = 30 + ((placed.length * 23) % 46);
      addStamp(activeStamp, x, y);
    }
  });

  // Quick random stamp button.
  randomBtn.addEventListener('click', () => {
    const pick = STAMPS[Math.floor(Math.random() * STAMPS.length)];
    selectStamp(pick.id);
    const x = 16 + Math.random() * 44;
    const y = 26 + Math.random() * 52;
    addStamp(pick.id, x, y);
  });

  // Undo & Clear.
  undoBtn.addEventListener('click', () => {
    const last = placed.pop();
    if (!last) return;
    layer.querySelector(`[data-uid="${last.uid}"]`)?.remove();
    updateControls();
    const def = STAMP_MAP.get(last.id)!;
    status.textContent = `Undid ${def.label} stamp.`;
  });

  clearBtn.addEventListener('click', () => {
    placed.length = 0;
    layer.replaceChildren();
    updateControls();
    status.textContent = 'Cleared the postcard. Tap anywhere to start stamping.';
  });

  // High-res 1600x1066 PNG export.
  saveBtn.addEventListener('click', async () => {
    const W = 1600;
    const H = 1066;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d')!;
    const isNight = ink === 'night';

    // Cardstock base.
    ctx.fillStyle = isNight ? '#131929' : '#fbf5e6';
    ctx.fillRect(0, 0, W, H);

    // Subtle paper vignette / border frame.
    ctx.strokeStyle = isNight ? 'rgba(255, 210, 145, 0.2)' : 'rgba(33, 30, 25, 0.14)';
    ctx.lineWidth = 3;
    ctx.strokeRect(26, 26, W - 52, H - 52);

    // Airmail diagonal stripes along top and bottom borders.
    const stripeColors = isNight ? ['#ff9365', '#4e6aa8'] : ['#c63b1b', '#204969'];
    for (let x = 26; x < W - 46; x += 44) {
      ctx.fillStyle = stripeColors[Math.floor(x / 44) % 2];
      ctx.globalAlpha = isNight ? 0.65 : 0.78;
      ctx.fillRect(x, 26, 22, 8);
      ctx.fillRect(x, H - 34, 22, 8);
    }
    ctx.globalAlpha = 1;

    // Header label.
    ctx.fillStyle = isNight ? 'rgba(246, 239, 226, 0.72)' : 'rgba(33, 30, 25, 0.62)';
    ctx.font = '500 22px Mono, monospace';
    ctx.textAlign = 'left';
    ctx.fillText('POST CARD · KOLKATA 700001', 64, 88);

    // Center divider rule (classic postcard layout).
    ctx.strokeStyle = isNight ? 'rgba(246, 239, 226, 0.22)' : 'rgba(33, 30, 25, 0.16)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W * 0.57, 130);
    ctx.lineTo(W * 0.57, H - 94);
    ctx.stroke();

    // Postage box in top-right.
    const bx = W - 246;
    const by = 68;
    const bw = 176;
    const bh = 204;
    ctx.save();
    ctx.setLineDash([8, 6]);
    ctx.strokeStyle = isNight ? 'rgba(255, 180, 84, 0.55)' : 'rgba(198, 59, 27, 0.55)';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(bx, by, bw, bh);
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.fillStyle = isNight ? '#ffb454' : '#c63b1b';
    ctx.font = '700 44px Display, serif';
    ctx.fillText('₹5', bx + bw / 2, by + 98);
    ctx.font = '500 18px Mono, monospace';
    ctx.fillText('HOOGHLY', bx + bw / 2, by + 144);
    ctx.fillText('AIR MAIL', bx + bw / 2, by + 170);

    // Circular Kolkata postmark cancellation if stamped.
    if (placed.length > 0) {
      const px = bx - 54;
      const py = by + 132;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-0.14);
      ctx.strokeStyle = isNight ? 'rgba(255, 180, 84, 0.72)' : 'rgba(33, 30, 25, 0.55)';
      ctx.fillStyle = ctx.strokeStyle;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, 62, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 52, 0, Math.PI * 2);
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.font = '600 14px Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('KOLKATA GPO', 0, -10);
      ctx.font = '500 13px Mono, monospace';
      ctx.fillText(postmarkDate.textContent || 'INDIA', 0, 14);
      // Wavy cancellation lines.
      ctx.beginPath();
      for (let row = -18; row <= 18; row += 12) {
        ctx.moveTo(68, row);
        ctx.bezierCurveTo(96, row - 7, 124, row + 7, 152, row);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Message / note lines on the right side.
    const msgX = W * 0.61;
    const msgW = W - msgX - 72;
    const noteText = (noteInput.value.trim() || noteInput.placeholder).slice(0, 80);

    ctx.textAlign = 'left';
    ctx.fillStyle = isNight ? '#ffb454' : '#c63b1b';
    ctx.font = 'italic 46px Display, serif';
    ctx.fillText('From Kolkata,', msgX, 378);

    // Wrap note cleanly across 2 address lines.
    ctx.fillStyle = isNight ? '#f6efe2' : '#211e19';
    ctx.font = '400 30px Body, sans-serif';
    const words = noteText.split(/\s+/);
    const lines: string[] = [];
    let current = '';
    for (const word of words) {
      const next = current ? `${current} ${word}` : word;
      if (ctx.measureText(next).width > msgW && current) {
        lines.push(current);
        current = word;
      } else {
        current = next;
      }
    }
    if (current) lines.push(current);

    for (let i = 0; i < 3; i++) {
      const ly = 472 + i * 78;
      ctx.strokeStyle = isNight ? 'rgba(246, 239, 226, 0.24)' : 'rgba(33, 30, 25, 0.22)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(msgX, ly + 16);
      ctx.lineTo(msgX + msgW, ly + 16);
      ctx.stroke();
      if (lines[i]) {
        ctx.fillText(lines[i], msgX, ly);
      }
    }

    // Draw every placed SVG stamp at exact coordinates & rotation.
    const loadSvg = (def: StampDef, color: string) =>
      new Promise<HTMLImageElement>((resolve, reject) => {
        const [, , vw, vh] = def.viewBox.split(' ').map(Number);
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${vw * 4}" height="${vh * 4}" viewBox="${def.viewBox}" style="color:${color}">${def.svgInner}</svg>`;
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      });

    for (const item of placed) {
      const def = STAMP_MAP.get(item.id)!;
      const [, , vw, vh] = def.viewBox.split(' ').map(Number);
      const drawW = (item.size / 100) * W;
      const drawH = (drawW * vh) / vw;
      const cx = (item.x / 100) * W;
      const cy = (item.y / 100) * H;
      try {
        const img = await loadSvg(def, stampColor(def));
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((item.rot * Math.PI) / 180);
        ctx.globalAlpha = isNight ? 0.94 : 0.88;
        ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
        ctx.restore();
      } catch {
        /* Skip if an SVG fails to decode. */
      }
    }

    // Footer colophon.
    ctx.textAlign = 'left';
    ctx.fillStyle = isNight ? 'rgba(246, 239, 226, 0.56)' : 'rgba(33, 30, 25, 0.5)';
    ctx.font = '500 18px Mono, monospace';
    ctx.fillText('AMAN WORKS · AMANWORKS.IN', 64, H - 56);
    ctx.textAlign = 'right';
    ctx.fillText(`${placed.length} ${placed.length === 1 ? 'STAMP' : 'STAMPS'} · MADE LOCALLY`, W - 64, H - 56);

    const link = document.createElement('a');
    link.download = 'postcard-from-kolkata.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    status.textContent = 'Downloaded postcard-from-kolkata.png.';
  });

  // Populate initial starter stamps cleanly (no animation on load).
  starterStamps.forEach((s) => addStamp(s.id, s.x, s.y, s.rot, false, false));
  selectStamp('bridge');
  status.textContent = 'Tap anywhere on the postcard to stamp, or drag a stamp to move it.';

  return {
    setInk,
    setReduced(nextReduced: boolean) {
      reduced = nextReduced;
      if (reduced) ghost.classList.remove('is-visible');
    }
  };
}
