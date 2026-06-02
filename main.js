import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { CATEGORIES, BUDGET } from "./parts.js";

// ----------------------------------------------------------------------------
// Scene setup
// ----------------------------------------------------------------------------
const stage = document.getElementById("stage");
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0e1116);

const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 200);
camera.position.set(12, 7, 20);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
stage.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, -0.5, 0);
controls.minDistance = 8;
controls.maxDistance = 40;

scene.add(new THREE.AmbientLight(0xffffff, 0.55));
const key = new THREE.DirectionalLight(0xffffff, 1.1);
key.position.set(8, 12, 10);
scene.add(key);
const fill = new THREE.DirectionalLight(0x88aaff, 0.4);
fill.position.set(-10, 5, 6);
scene.add(fill);

// Desk + ground
const DESK_TOP = -4.2;
const desk = new THREE.Mesh(
  new THREE.BoxGeometry(24, 0.5, 14),
  new THREE.MeshStandardMaterial({ color: 0x2a2118, roughness: 0.9 })
);
desk.position.y = DESK_TOP - 0.25;
scene.add(desk);
const ground = new THREE.Mesh(
  new THREE.CircleGeometry(40, 48),
  new THREE.MeshStandardMaterial({ color: 0x0b0e13, roughness: 1 })
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -8;
scene.add(ground);

function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", resize);

// ----------------------------------------------------------------------------
// Helpers
// ----------------------------------------------------------------------------
function mat(color, rough = 0.6, metal = 0.1) {
  return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, flatShading: true });
}
function box(w, h, d, color, rough, metal) {
  return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, rough, metal));
}
function cyl(r, hgt, color, seg = 16) {
  return new THREE.Mesh(new THREE.CylinderGeometry(r, r, hgt, seg), mat(color));
}
// stable accent color derived from a part's name
function accent(name, light = 0.55) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return new THREE.Color().setHSL((h % 360) / 360, 0.62, light);
}
const isRGB = (n) => /rgb|aura|lightsync|lightspeed|gaming|argb/i.test(n);
const num = (n, re) => { const m = n.match(re); return m ? parseFloat(m[1]) : null; };

// ----------------------------------------------------------------------------
// Slot positions (inside the case, which sits centered on the desk)
// ----------------------------------------------------------------------------
const SLOT = {
  motherboard: new THREE.Vector3(0, 0.6, -1.4),
  cpu:         new THREE.Vector3(-0.5, 2.0, -1.0),
  cooler:      new THREE.Vector3(-0.5, 2.0, -0.4),
  ram:         new THREE.Vector3(1.2, 2.0, -1.0),
  storage:     new THREE.Vector3(1.4, -0.6, -1.1),
  gpu:         new THREE.Vector3(0.1, -0.6, -0.4),
  psu:         new THREE.Vector3(0, -3.1, -0.7),
  // peripherals on the desk
  monitor:     new THREE.Vector3(7.6, DESK_TOP, -1.4),
  keyboard:    new THREE.Vector3(0.4, DESK_TOP, 3.4),
  mouse:       new THREE.Vector3(3.9, DESK_TOP, 3.7),
  accessory:   new THREE.Vector3(-7.8, DESK_TOP, 0.6),
};

// ----------------------------------------------------------------------------
// Builders -- receive the full option {name, price, desc} so they can vary.
// ----------------------------------------------------------------------------
const BUILDERS = {
  case(opt) {
    const g = new THREE.Group();
    const tall = opt.price >= 250 ? 9 : opt.price <= 90 ? 7 : 8;
    const ac = accent(opt.name, 0.6);
    const W = 5.4, D = 4.2, H = tall;
    const shell = mat(0x20262f, 0.7, 0.2);
    const panel = (w, h, d) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), shell);
    const t = 0.15;
    const back = panel(W, H, t); back.position.set(0, H / 2 - 4, -2); g.add(back);
    const bottom = panel(W, t, D); bottom.position.set(0, -4, 0); g.add(bottom);
    const top = panel(W, t, D); top.position.set(0, H - 4, 0); g.add(top);
    const left = panel(t, H, D); left.position.set(-W / 2, H / 2 - 4, 0); g.add(left);
    const strip = box(0.12, H, 0.12, ac.getHex(), 0.4, 0.6);
    strip.position.set(W / 2 - 0.1, H / 2 - 4, D / 2 - 0.1); g.add(strip);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const f = box(0.3, 0.3, 0.3, 0x14181f);
      f.position.set(sx * (W / 2 - 0.4), -4.05, sz * (D / 2 - 0.4)); g.add(f);
    }
    return g;
  },

  motherboard(opt) {
    const g = new THREE.Group();
    const board = box(3.6, 4.0, 0.12, 0x14321f, 0.85, 0.1);
    g.add(board);
    for (const [x, y, w, h] of [[-1.1, -1.2, 0.7, 0.7], [0.9, -1.3, 0.6, 0.5], [-1.2, 1.3, 0.5, 0.5]]) {
      const c = box(w, h, 0.18, 0x3a4654, 0.5, 0.4); c.position.set(x, y, 0.12); g.add(c);
    }
    for (let i = 0; i < 2; i++) {
      const r = box(0.12, 1.6, 0.14, 0x2a3340); r.position.set(1.0 + i * 0.35, 1.0, 0.1); g.add(r);
    }
    if (/wi.?fi/i.test(opt.name)) { const a = cyl(0.05, 1.2, 0x70d0ff); a.position.set(-1.6, 1.4, 0.2); g.add(a); }
    return g;
  },

  cpu(opt) {
    const g = new THREE.Group();
    const sz = THREE.MathUtils.clamp(0.6 + opt.price / 900, 0.65, 1.0);
    const base = box(sz, sz, 0.12, 0x0c0f14, 0.6, 0.3);
    const lid = box(sz * 0.7, sz * 0.7, 0.1, 0xc8ccd2, 0.3, 0.85); lid.position.z = 0.1;
    g.add(base, lid);
    return g;
  },

  cooler(opt) {
    const g = new THREE.Group();
    const liquid = /liquid|aio|kraken|nautilus|titan|\b240\b|\b360\b/i.test(opt.name);
    if (liquid) {
      const pump = box(1.0, 1.0, 0.5, 0x14181f, 0.4, 0.5); pump.position.z = 0.25; g.add(pump);
      const ring = cyl(0.35, 0.06, isRGB(opt.name) ? accent(opt.name).getHex() : 0x4ea1ff);
      ring.rotation.x = Math.PI / 2; ring.position.z = 0.55; g.add(ring);
      const rad = box(3.6, 0.8, 0.4, 0x2a3340, 0.7); rad.position.set(0, 2.0, 0.2); g.add(rad);
      for (const sx of [-0.35, 0.35]) { const tube = cyl(0.08, 2.0, 0x14181f); tube.position.set(sx, 1.0, 0.3); g.add(tube); }
    } else {
      const fins = new THREE.Group();
      for (let i = 0; i < 7; i++) { const fin = box(1.1, 0.05, 0.9, 0xb8bdc6, 0.4, 0.7); fin.position.y = i * 0.18; fins.add(fin); }
      fins.position.set(0, 0.2, 0.3); g.add(fins);
      const fan = cyl(0.55, 0.18, 0x2a3340); fan.rotation.z = Math.PI / 2; fan.position.set(0.75, 0.8, 0.3); g.add(fan);
    }
    return g;
  },

  ram(opt) {
    const g = new THREE.Group();
    const gb = num(opt.name, /(\d+)\s*GB/i) || 16;
    const sticks = gb >= 32 ? 2 : 1;
    const ac = isRGB(opt.name) ? accent(opt.name).getHex() : 0x46d39a;
    for (let i = 0; i < sticks; i++) {
      const s = box(0.14, 1.7, 0.6, 0x14181f, 0.6, 0.3); s.position.x = i * 0.4;
      const top = box(0.16, 0.3, 0.62, ac, 0.4, 0.5); top.position.set(i * 0.4, 0.85, 0);
      g.add(s, top);
    }
    return g;
  },

  storage(opt) {
    const g = new THREE.Group();
    if (/hdd|barracuda|wd black/i.test(opt.name)) {
      const drive = box(1.6, 1.0, 1.2, 0x2a3340, 0.6, 0.4); g.add(drive);
      const label = box(1.0, 0.6, 0.02, 0xc8ccd2); label.position.z = 0.61; g.add(label);
    } else if (/nvme|990 pro|m\.2/i.test(opt.name)) {
      const m = box(0.25, 1.4, 0.12, 0x3a4654, 0.5, 0.4); m.rotation.z = Math.PI / 2; g.add(m);
      const chip = box(0.4, 0.5, 0.14, accent(opt.name).getHex()); g.add(chip);
    } else {
      const slab = box(1.4, 1.0, 0.2, accent(opt.name).getHex(), 0.5, 0.4); g.add(slab);
      const label = box(0.6, 0.4, 0.22, 0xe6edf3); label.position.set(-0.3, 0.2, 0); g.add(label);
    }
    return g;
  },

  gpu(opt) {
    const g = new THREE.Group();
    const big = opt.price >= 500;
    const W = big ? 3.8 : 2.9, H = big ? 1.2 : 0.9;
    const shroud = box(W, H, 1.3, 0x14181f, 0.6, 0.3); g.add(shroud);
    const fans = opt.price >= 450 ? 3 : 2;
    for (let i = 0; i < fans; i++) {
      const fan = cyl(0.42, 0.1, 0x2a3340, 20); fan.rotation.x = Math.PI / 2;
      fan.position.set(-W / 2 + 0.7 + i * ((W - 1.0) / Math.max(1, fans - 1)), -H / 2 + 0.02, 0.7);
      g.add(fan);
    }
    const strip = box(W * 0.9, 0.08, 0.08, accent(opt.name).getHex(), 0.4, 0.6);
    strip.position.set(0, H / 2 - 0.1, 0.66); g.add(strip);
    const pcb = box(W, 0.5, 0.12, 0x14321f); pcb.position.set(0, -H / 2 - 0.2, -0.5); g.add(pcb);
    return g;
  },

  psu(opt) {
    const g = new THREE.Group();
    const psu = box(2.6, 1.4, 3.2, 0x14181f, 0.7, 0.2); g.add(psu);
    const fan = cyl(0.55, 0.1, 0x2a3340, 20); fan.rotation.z = Math.PI / 2; fan.position.set(0, 0.72, 0);
    const w = num(opt.name, /(\d{3,4})\s*W/i) || 650;
    const wc = w >= 1000 ? 0x46d39a : w >= 850 ? 0x4ea1ff : 0xffd84e;
    const badge = box(0.6, 0.3, 0.02, wc); badge.position.set(0.8, 0, 1.61);
    g.add(fan, badge);
    return g;
  },

  // ---- peripherals (sit on the desk; origin at desk surface) ----
  monitor(opt) {
    const g = new THREE.Group();
    const inches = num(opt.name, /(\d{2}(?:\.\d)?)\s*(?:"|″|inch)/i) || 27;
    const W = THREE.MathUtils.clamp(inches / 27 * 3.6, 3.0, 5.2);
    const H = W * 0.6;
    const curved = inches >= 34 || /curved|ultra.?wide/i.test(opt.name);
    const base = box(1.8, 0.15, 1.1, 0x14181f); base.position.y = 0.08; g.add(base);
    const neck = box(0.35, 1.6, 0.25, 0x2a3340); neck.position.y = 0.9; g.add(neck);
    const bezel = box(W, H, 0.18, 0x0c0f14, 0.5, 0.3); bezel.position.y = 1.9 + H / 2;
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(W - 0.2, H - 0.2),
      new THREE.MeshStandardMaterial({
        color: accent(opt.name, 0.55), emissive: accent(opt.name, 0.5),
        emissiveIntensity: 1.0, roughness: 0.35, side: THREE.DoubleSide,
      })
    );
    screen.position.set(0, 1.9 + H / 2, 0.11);
    g.add(bezel, screen);
    if (curved) bezel.scale.z = 1.4;
    g.rotation.y = 0.4; // angle the screen toward the chair / user
    return g;
  },

  keyboard(opt) {
    const g = new THREE.Group();
    const compact = /75%|68|compact|pebble/i.test(opt.name);
    const W = compact ? 2.6 : 3.4, D = 1.1;
    const base = box(W, 0.18, D, 0x1b212b, 0.7); base.position.y = 0.09; g.add(base);
    const keyMat = isRGB(opt.name) ? accent(opt.name, 0.5) : new THREE.Color(0x3a4654);
    const cols = Math.round(W / 0.28), rows = 4;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const k = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.08, 0.2), mat(keyMat.getHex(), 0.6));
      k.position.set(-W / 2 + 0.2 + c * 0.28, 0.2, -D / 2 + 0.22 + r * 0.24);
      g.add(k);
    }
    g.rotation.y = 0.15;
    return g;
  },

  mouse(opt) {
    const g = new THREE.Group();
    const body = box(0.7, 0.42, 1.2, isRGB(opt.name) ? accent(opt.name, 0.45).getHex() : 0x2a3340, 0.5);
    body.position.y = 0.21; g.add(body);
    const hump = box(0.66, 0.2, 0.7, body.material.color.getHex(), 0.5); hump.position.set(0, 0.4, -0.1); g.add(hump);
    const wheel = box(0.08, 0.12, 0.18, 0x0c0f14); wheel.position.set(0, 0.5, -0.45); g.add(wheel);
    return g;
  },

  accessory(opt) {
    const g = new THREE.Group();
    const n = opt.name;
    if (/chair|titan|iskur|insignia|gamer gear/i.test(n)) {
      const ac = accent(n, 0.5).getHex();
      const seat = box(1.6, 0.3, 1.6, 0x1b212b); seat.position.y = 1.6; g.add(seat);
      const back = box(1.6, 2.2, 0.3, ac, 0.6); back.position.set(0, 2.8, -0.7); g.add(back);
      const post = cyl(0.15, 1.6, 0x14181f); post.position.y = 0.8; g.add(post);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const leg = box(0.9, 0.12, 0.18, 0x14181f); leg.position.set(Math.cos(a) * 0.5, 0.1, Math.sin(a) * 0.5);
        leg.rotation.y = -a; g.add(leg);
        const wheel = cyl(0.12, 0.1, 0x0c0f14, 10); wheel.rotation.z = Math.PI / 2;
        wheel.position.set(Math.cos(a) * 0.95, 0.1, Math.sin(a) * 0.95); g.add(wheel);
      }
    } else if (/tablet|wacom|huion|kamvas|intuos/i.test(n)) {
      const slab = box(2.4, 0.18, 1.7, 0x1b212b, 0.6); slab.position.y = 0.1; g.add(slab);
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.3),
        new THREE.MeshStandardMaterial({ color: accent(n, 0.5), emissive: accent(n, 0.3), emissiveIntensity: 0.5 }));
      screen.rotation.x = -Math.PI / 2; screen.position.set(0, 0.2, 0); g.add(screen);
      const pen = cyl(0.06, 1.0, 0x2a3340); pen.rotation.z = Math.PI / 2.3; pen.position.set(1.0, 0.3, 0.6); g.add(pen);
    } else {
      // headset
      const ac = isRGB(n) ? accent(n, 0.5).getHex() : 0x2a3340;
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.12, 12, 24, Math.PI), mat(ac, 0.6));
      band.position.y = 1.6; g.add(band);
      for (const sx of [-1, 1]) {
        const cup = cyl(0.45, 0.4, 0x14181f); cup.rotation.z = Math.PI / 2;
        cup.position.set(sx * 0.9, 0.8, 0); g.add(cup);
        const pad = cyl(0.3, 0.42, ac); pad.rotation.z = Math.PI / 2; pad.position.set(sx * 0.78, 0.8, 0); g.add(pad);
      }
    }
    return g;
  },
};

// ----------------------------------------------------------------------------
// State
// ----------------------------------------------------------------------------
const selected = {};
const installed = {};
const anims = [];
const maxOrder = Math.max(...CATEGORIES.map((c) => c.order));

function nextStepOrder() {
  for (const c of [...CATEGORIES].sort((a, b) => a.order - b.order)) {
    if (!selected[c.id]) return c.order;
  }
  return maxOrder + 1;
}
function isUnlocked(cat) {
  return CATEGORIES.filter((c) => c.order < cat.order).every((c) => selected[c.id]);
}

function install(cat, opt) {
  if (installed[cat.id]) {
    if (installed[cat.id].group) scene.remove(installed[cat.id].group);
    const idx = anims.findIndex((a) => a.id === cat.id);
    if (idx >= 0) anims.splice(idx, 1);
    delete installed[cat.id];
  }
  selected[cat.id] = opt.id;

  const group = BUILDERS[cat.id](opt);
  if (group) {
    const target = SLOT[cat.id] ? SLOT[cat.id].clone() : new THREE.Vector3(0, 0, 0);
    const startY = target.y + 9;
    group.position.set(target.x, startY, target.z);
    scene.add(group);
    installed[cat.id] = { group };
    anims.push({ id: cat.id, group, from: startY, to: target.y, t: 0 });
  } else {
    installed[cat.id] = { group: null };
  }
  showInfo(cat, opt);
  renderUI();
}

function reset() {
  for (const id in installed) if (installed[id].group) scene.remove(installed[id].group);
  for (const k in selected) delete selected[k];
  for (const k in installed) delete installed[k];
  anims.length = 0;
  document.getElementById("info-card").classList.add("hidden");
  renderUI();
}

// ----------------------------------------------------------------------------
// UI
// ----------------------------------------------------------------------------
const elCats = document.getElementById("categories");
const elTotal = document.getElementById("total");
const elBudget = document.getElementById("budget");
const elFill = document.getElementById("budget-fill");
const elMsg = document.getElementById("budget-msg");
const elBanner = document.getElementById("step-banner");

function priceOf(catId) {
  const cat = CATEGORIES.find((c) => c.id === catId);
  const opt = cat.options.find((o) => o.id === selected[catId]);
  return opt ? opt.price : 0;
}
function total() { return Object.keys(selected).reduce((s, id) => s + priceOf(id), 0); }

function buildCategoryList() {
  elCats.innerHTML = "";
  for (const cat of [...CATEGORIES].sort((a, b) => a.order - b.order)) {
    const wrap = document.createElement("div");
    wrap.className = "category";
    wrap.dataset.cat = cat.id;
    const head = document.createElement("div");
    head.className = "category-head";
    head.innerHTML = `<span class="step-num">${cat.order + 1}</span> ${cat.label}`;
    wrap.appendChild(head);
    for (const opt of cat.options) {
      const btn = document.createElement("button");
      btn.className = "option";
      btn.dataset.cat = cat.id;
      btn.dataset.opt = opt.id;
      btn.innerHTML = `<span>${opt.name}</span><span class="price">$${opt.price}</span>`;
      btn.addEventListener("click", () => {
        if (!isUnlocked(cat)) return;
        install(cat, opt);
      });
      wrap.appendChild(btn);
    }
    elCats.appendChild(wrap);
  }
}

function renderUI() {
  const t = total();
  elTotal.textContent = `$${t}`;
  elBudget.textContent = `$${BUDGET}`;
  elFill.style.width = Math.min(100, (t / BUDGET) * 100) + "%";
  const over = t > BUDGET;
  elFill.style.background = over ? "var(--bad)" : "var(--good)";

  const filledCount = Object.keys(selected).length;
  const allFilled = filledCount === CATEGORIES.length;
  elMsg.className = "";
  if (over) { elMsg.classList.add("over"); elMsg.textContent = `$${t - BUDGET} over budget — swap a part for a cheaper one.`; }
  else if (allFilled) { elMsg.classList.add("done"); elMsg.textContent = `Build complete! $${BUDGET - t} under budget.`; }
  else { elMsg.textContent = `${filledCount} of ${CATEGORIES.length} parts chosen.`; }

  for (const cat of CATEGORIES) {
    const wrap = elCats.querySelector(`.category[data-cat="${cat.id}"]`);
    const unlocked = isUnlocked(cat);
    wrap.classList.toggle("filled", !!selected[cat.id]);
    wrap.querySelectorAll(".option").forEach((btn) => {
      btn.classList.toggle("selected", selected[cat.id] === btn.dataset.opt);
      btn.disabled = !unlocked;
      btn.style.opacity = unlocked ? "1" : "0.4";
      btn.style.cursor = unlocked ? "pointer" : "not-allowed";
    });
  }

  const nso = nextStepOrder();
  if (nso > maxOrder) { elBanner.style.display = allFilled ? "block" : "none"; elBanner.textContent = allFilled ? "Your battlestation is complete!" : ""; }
  else { const c = CATEGORIES.find((x) => x.order === nso); elBanner.style.display = "block"; elBanner.textContent = `Step ${nso + 1}: choose a ${c.label}`; }
}

function showInfo(cat, opt) {
  document.getElementById("info-card").classList.remove("hidden");
  document.getElementById("info-title").textContent = opt.name;
  document.getElementById("info-desc").textContent = `$${opt.price} — ${opt.desc}`;
  document.getElementById("info-teaches").textContent = cat.teaches;
  const link = document.getElementById("info-link");
  if (opt.link) {
    link.href = opt.link;
    link.classList.remove("hidden");
  } else {
    link.classList.add("hidden");
  }
}

document.getElementById("reset").addEventListener("click", reset);

// ----------------------------------------------------------------------------
// Animation loop
// ----------------------------------------------------------------------------
const clock = new THREE.Clock();
function easeOutBack(x) { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); }

function tick() {
  const dt = clock.getDelta();
  for (let i = anims.length - 1; i >= 0; i--) {
    const a = anims[i];
    a.t = Math.min(1, a.t + dt / 0.7);
    a.group.position.y = a.from + (a.to - a.from) * Math.min(1, easeOutBack(a.t));
    if (a.t >= 1) { a.group.position.y = a.to; anims.splice(i, 1); }
  }
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}

buildCategoryList();
renderUI();
resize();
tick();
