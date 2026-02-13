// ===========================
// PASSWORD (SET YOURS HERE)
// ===========================
const SITE_PASSWORD = "nekohwa"; // <- change this

// Optional: if true, remembers unlock on same device
const REMEMBER_UNLOCK = false;
const UNLOCK_KEY = "crumbs_unlocked_v1";

// -----------------------------
// GSAP setup
// -----------------------------
if (window.gsap && window.DrawSVGPlugin) {
  gsap.registerPlugin(DrawSVGPlugin);
}

// -----------------------------
// 1) YOUR EXISTING GSAP SVG ANIMATION (INLINE SVG REQUIRED)
// -----------------------------
var strokesLeftBottom = $('#LeftBottomGroup_1_ path[id^=Stroke]').toArray().reverse();
var strokesLeftTop = $('#LeftTopGroup_1_ path[id^=Stroke]').toArray().reverse();
var strokesRightBottom = $('#RightBottomGroup_1_ path[id^=Stroke]').toArray().reverse();
var strokesRightTop = $('#RightTopGroup_1_ path[id^=Stroke]').toArray().reverse();

var stemGroup1 = ['#Stem2_1_', '#Stem3_1_', '#Stem4_1_', '#Stem5a_1_', '#Stem5b_1_', '#Stem6_1_', '#Stem7a_1_', '#Stem7b_1_', '#Stem7c_1_', '#Stem8_1_'];
var stemGroup2 = ['#Stem17_1_', '#Stem18_1_', '#Stem19_1_', '#Stem20a_1_', '#Stem20b_1_', '#Stem21_1_', '#Stem22a_1_', '#Stem22b_1_', '#Stem22c_1_', '#Stem23_1_'];
var stemGroup3 = ['#Stem10_1_', '#Stem11_1_', '#Stem12a_1_', '#Stem12b_1_'];
var stemGroup4 = ['#Stem26_1_', '#Stem27_1_', '#Stem28a_1_', '#Stem28b_1_'];
var stemGroup5 = ['#Stem13a_1_', '#Stem13b_1_', '#Stem13c_1_'];
var stemGroup6 = ['#Stem29a_1_', '#Stem29b_1_', '#Stem29c_1_'];
var stemVarsFrom = { drawSVG: "0% 0%", autoAlpha: 1 };
var stemVarsTo = { drawSVG: "0% 100%", duration:2, stagger:0.5 };

var leafGroup1 = ['#Leaf2_1_','#Leaf17_1_'];
var leafGroup2 = ['#Leaf4_1_','#Leaf5a_1_', '#Leaf5b_1_'];
var leafGroup3 = ['#Leaf19_1_','#Leaf20a_1_', '#Leaf20b_1_'];
var leafGroup4 = ['#Leaf11_1_','#Leaf12a_1_', '#Leaf12b_1_'];
var leafGroup5 = ['#Leaf27_1_','#Leaf28a_1_', '#Leaf28b_1_'];
var leafGroup6 = ['#Leaf13a_1_','#Leaf13b_1_', '#Leaf13c_1_'];
var leafGroup7 = ['#Leaf29a_1_','#Leaf29b_1_', '#Leaf29c_1_'];

var budGroup1 = ['#Bud3_1_', '#Bud6_1_'];
var budGroup2 = ['#Bud18_1_', '#Bud21_1_'];
var budGroup3 = ['#Bud7a_1_', '#Bud7b_1_', '#Bud7c_1_', '#Bud8_1_'];
var budGroup4 = ['#Bud22a_1_', '#Bud22b_1_', '#Bud22c_1_', '#Bud23_1_'];
var budGroup5 = ['#Bud10_1_', '#Bud26_1_'];

var dots = $('#Dots_1_');

var tl = gsap.timeline({ paused: true })
  .set('#Footer_group_1_', {autoAlpha: 1})
  .fromTo( ['#Stem16_1_','#Stem1_1_'], {drawSVG: "0% 0%" }, {duration:1.5, drawSVG: "0% 100%" }, 'start')
  .fromTo('#BaseGroup16_1_ path', {autoAlpha: 1, scale: 0, transformOrigin: '-10% 130%'}, {duration:1, scale:1}, 1.2, 'flower1')
  .fromTo('#PinkFlowerGroup16_1_', {autoAlpha: 1, scale: 0, transformOrigin: '35% 110%'}, {duration:2, scale:1}, 'flower1-=0.55')
  .fromTo('#BaseGroup1_1_ path', {autoAlpha: 1, scale: 0, transformOrigin: '90% 130%'}, {duration:1, scale:1}, 1.2, 'flower1')
  .fromTo('#PinkFlowerGroup1_1_', {autoAlpha: 1, scale: 0, transformOrigin: '65% 110%'}, {duration:2, scale:1}, 'flower1-=0.55')
  .fromTo( ['#Stem9_1_','#Stem25_1_'], {drawSVG: "0% 0%",  autoAlpha: 1 }, {duration:2, drawSVG: "0% 100%" }, 'flower1+=0.5')
  .fromTo('#BaseGroup9_1_ path', {autoAlpha: 1, scale: 0, transformOrigin: '-10% 130%'}, {duration:1, scale:1}, 'flower2-=0.5')
  .fromTo('#PinkFlowerGroup9_1_', {autoAlpha: 1, scale: 0, transformOrigin: '5% 110%'}, {duration:2, scale:1}, 'flower2')
  .fromTo('#BaseGroup25_1_ path', {autoAlpha: 1, scale: 0, transformOrigin: '105% 130%'}, {duration:1, scale:1}, 'flower2-=0.5')
  .fromTo('#PinkFlowerGroup25_1_', {autoAlpha: 1, scale: 0, transformOrigin: '95% 110%'}, {duration:2, scale:1}, 'flower2')

  // stems
  .fromTo(stemGroup1, stemVarsFrom, stemVarsTo, 'start+=0.1')
  .fromTo(stemGroup2, stemVarsFrom, stemVarsTo, 'start+=0.1')
  .fromTo(stemGroup3, stemVarsFrom, stemVarsTo, 'flower2-=1.5')
  .fromTo(stemGroup4, stemVarsFrom, stemVarsTo, 'flower2-=1.5')
  .fromTo(stemGroup5, stemVarsFrom, stemVarsTo, 'flower3-=1')
  .fromTo(stemGroup6, stemVarsFrom, stemVarsTo, 'flower3-=1')

  // leaves
  .fromTo(leafGroup1, {autoAlpha: 1, scale: 0, transformOrigin:gsap.utils.wrap(["80% 45%", "20% 45%"]) }, {duration:2, scale:1}, 'flower1-=1')
  .fromTo(leafGroup2, {autoAlpha: 1, scale: 0, transformOrigin:gsap.utils.wrap(["80% 25%", "60% 35%", "70% 75%"]) }, {duration:2, stagger:0.5, scale:1}, 'flower1')
  .fromTo(leafGroup3, {autoAlpha: 1, scale: 0, transformOrigin:gsap.utils.wrap(["20% 25%", "40% 35%", "30% 75%"]) }, {duration:2, stagger:0.5, scale:1}, 'flower1')
  .fromTo(leafGroup4, {autoAlpha: 1, scale: 0, transformOrigin:gsap.utils.wrap(["90% 70%", "100% 100%", "0% 90%"]) }, {duration:2, stagger:0.5, scale:1}, 'flower2')
  .fromTo(leafGroup5, {autoAlpha: 1, scale: 0, transformOrigin:gsap.utils.wrap(["10% 70%", "0% 100%", "100% 90%"]) }, {duration:2, stagger:0.5, scale:1}, 'flower2')
  .fromTo(leafGroup6, {autoAlpha: 1, scale: 0, transformOrigin:gsap.utils.wrap(["0% 90%", "10% 50%", "70% 60%"]) }, {duration:2, stagger:0.5, scale:1}, 'flower3')
  .fromTo(leafGroup7, {autoAlpha: 1, scale: 0, transformOrigin:gsap.utils.wrap(["100% 90%", "90% 50%", "30% 60%"]) }, {duration:2, stagger:0.5, scale:1}, 'flower3')

  // buds
  .fromTo(budGroup1, {autoAlpha: 1, scale: 0, transformOrigin:gsap.utils.wrap(['220% -10%', '55% 100%']) }, {duration:2, scale:1, stagger:2.75}, 'flower1-=0.75')
  .fromTo(budGroup2, {autoAlpha: 1, scale: 0, transformOrigin:gsap.utils.wrap(['-120% -10%', '45% 100%']) }, {duration:2, scale:1, stagger:2.75}, 'flower1-=0.75')
  .fromTo(budGroup3, {autoAlpha: 1, scale: 0, transformOrigin:gsap.utils.wrap(['10% 110%', '0% 100%', '0% 100%', '80% 100%']) }, {duration:2, scale:1, stagger:0.5},  'flower2')
  .fromTo(budGroup4, {autoAlpha: 1, scale: 0, transformOrigin:gsap.utils.wrap(['90% 110%', '100% 100%', '100% 100%', '20% 100%']) }, {duration:2, scale:1, stagger:0.5}, 'flower2')
  .fromTo(budGroup5, {autoAlpha: 1, scale: 0, transformOrigin:gsap.utils.wrap(['-50% 120%', '150% 120%']) }, {duration:2, scale:1},  'flower2-=0.5')

  // strokes
  .fromTo(strokesLeftBottom, stemVarsFrom, { drawSVG: "0% 100%", duration:2, stagger:1 }, 1)
  .fromTo(strokesRightBottom, stemVarsFrom, { drawSVG: "0% 100%", duration:2, stagger:1 }, 1)
  .fromTo(strokesLeftTop, stemVarsFrom, { drawSVG: "0% 100%", duration:2, stagger:1 }, 'flower1+=0.5')
  .fromTo(strokesRightTop, stemVarsFrom, { drawSVG: "0% 100%", duration:2, stagger:1 }, 'flower1+=0.5')

  // dots
  .fromTo(dots, {autoAlpha: 0}, {duration: 1.2, autoAlpha: 1, ease: "expo.out"}, 'flower3+=1')
  .fromTo(dots, {scale: 0, transformOrigin: '50% 50%' }, {duration: 1.2, scale: 1, ease: "expo.out"}, 'flower3');

// -----------------------------
// Lilies bloom loop
// -----------------------------
function startLilies() {
  const lilies = document.querySelectorAll("#lily-cluster .lily");
  if (!lilies.length) return;

  gsap.set(lilies, { transformOrigin: "50% 55%" });

  gsap.fromTo(
    lilies,
    { opacity: 0, scale: 0.75, y: 10 },
    { opacity: 1, scale: 1, y: 0, duration: 1.2, stagger: 0.08, ease: "expo.out" }
  );

  gsap.to(lilies, {
    scale: 1.03,
    duration: 1.8,
    yoyo: true,
    repeat: -1,
    stagger: { each: 0.12, yoyo: true },
    ease: "sine.inOut"
  });

  gsap.to("#lily-cluster .petals", {
    opacity: 0.92,
    duration: 2.6,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut"
  });
}

// -----------------------------
// Sparkles
// -----------------------------
function spawnSparkles() {
  const host = document.getElementById("sparkles");
  if (!host) return;

  host.innerHTML = "";

  const count = 18;
  for (let i = 0; i < count; i++) {
    const s = document.createElement("div");
    s.className = "sparkle";
    s.style.left = (40 + Math.random() * 20) + "%";
    s.style.top  = (35 + Math.random() * 30) + "%";
    host.appendChild(s);

    gsap.to(s, {
      opacity: 1,
      duration: 0.25,
      delay: Math.random() * 1.2,
      yoyo: true,
      repeat: -1,
      repeatDelay: 0.6 + Math.random() * 1.4,
      ease: "sine.inOut"
    });

    gsap.to(s, {
      x: (Math.random() * 20 - 10),
      y: (Math.random() * 20 - 10),
      duration: 2.2 + Math.random() * 1.6,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut"
    });

    gsap.to(s, {
      scale: 1.6,
      duration: 1.4 + Math.random(),
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut"
    });
  }
}

// -----------------------------
// LETTER MODAL open/close
// -----------------------------
function setupLetterModal() {
  const modal = document.getElementById("letterModal");
  const openBtn = document.getElementById("openLetterBtn");
  const closeBtn = document.getElementById("closeLetterBtn");
  const backdrop = modal?.querySelector(".modal-backdrop");

  if (!modal || !openBtn || !closeBtn || !backdrop) return;

  const open = () => {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");

    gsap.fromTo(
      ".modal-card",
      { y: 22, opacity: 0, scale: 0.98 },
      { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: "expo.out" }
    );
  };

  const close = () => {
    gsap.to(".modal-card", {
      y: 14,
      opacity: 0,
      scale: 0.985,
      duration: 0.22,
      ease: "power2.in",
      onComplete: () => {
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
      }
    });
  };

  openBtn.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  backdrop.addEventListener("click", close);

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) close();
  });
}

// -----------------------------
// LOGIN logic (opaque, blocks content)
// -----------------------------
function unlockApp() {
  const overlay = document.getElementById("loginOverlay");
  const app = document.getElementById("app");

  // reveal app
  app.classList.remove("is-locked");
  app.removeAttribute("aria-hidden");

  // fade out overlay
  gsap.to(overlay, {
    opacity: 0,
    duration: 0.35,
    ease: "power2.out",
    onComplete: () => {
      overlay.style.display = "none";
    }
  });

  // start animations AFTER unlock so nothing leaks
  tl.restart(true);
  startLilies();
  spawnSparkles();
  setupLetterModal();

  if (REMEMBER_UNLOCK) {
    try { sessionStorage.setItem(UNLOCK_KEY, "1"); } catch (_) {}
  }
}

function setupLogin() {
  const overlay = document.getElementById("loginOverlay");
  const form = document.getElementById("loginForm");
  const input = document.getElementById("pwInput");
  const err = document.getElementById("loginError");

  if (!overlay || !form || !input || !err) return;

  // Ensure overlay is fully opaque and visible
  overlay.style.opacity = "1";

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    err.textContent = "";

    const entered = (input.value || "").trim();
    if (entered === SITE_PASSWORD) {
      unlockApp();
    } else {
      err.textContent = "Wrong password.";
      input.value = "";
      input.focus();

      gsap.fromTo(
        ".login-card",
        { x: -6 },
        { x: 6, duration: 0.08, yoyo: true, repeat: 4, ease: "power1.inOut" }
      );
    }
  });

  // focus
  setTimeout(() => input.focus(), 100);
}

// -----------------------------
// Boot
// -----------------------------
window.addEventListener("load", () => {
  // IMPORTANT: don't start animations here anymore.
  // We start them only after unlockApp()
  setupLogin();
});
