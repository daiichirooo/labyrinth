const track = document.getElementById("track");
const tabs = Array.from(document.querySelectorAll(".tab"));
const bg = document.querySelector(".bg");


const ORDER = ["sand", "garden", "circular"];

function setActiveTab(index){
  tabs.forEach(t => t.classList.remove("is-active"));
  const el = tabs[index];
  if (el) el.classList.add("is-active");
}

function setWork(work){
  document.body.dataset.work = work;
}

function slideTo(index){
  const clamped = Math.max(0, Math.min(2, index));
  track.style.transform = `translate3d(${-clamped * 100}%, 0, 0)`;

  const work = ORDER[clamped];
  setWork(work);
  setActiveTab(clamped);


  const u = new URL(window.location.href);
  u.searchParams.set("work", work);
  history.replaceState({}, "", u.toString());
}


function renderStory(elId, paragraphs){
  const root = document.getElementById(elId);
  if (!root) return;

  root.innerHTML = "";
  paragraphs.forEach(txt => {
    const p = document.createElement("p");
    p.textContent = txt;
    root.appendChild(p);
  });
}

function initStories(){
  renderStory("story-sand", window.STORIES?.sand || []);
  renderStory("story-garden", window.STORIES?.garden || []);
  renderStory("story-circular", window.STORIES?.circular || []);
}


tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const i = Number(tab.dataset.index);
    slideTo(i);
  });
});


window.addEventListener("mousemove", (e) => {
  const x = e.clientX / window.innerWidth - 0.5;
  const y = e.clientY / window.innerHeight - 0.5;


  const mx = x * 420;
  const my = y * 420;

  bg.style.setProperty("--mx", `${mx}px`);
  bg.style.setProperty("--my", `${my}px`);
});

window.addEventListener("mouseleave", () => {
  bg.style.setProperty("--mx", `0px`);
  bg.style.setProperty("--my", `0px`);
});


let startX = 0;
let startY = 0;
let activeIndex = 0;

function currentIndexFromURL(){
  const u = new URL(window.location.href);
  const work = u.searchParams.get("work");
  const idx = ORDER.indexOf(work);
  return idx >= 0 ? idx : 0;
}

function syncActiveIndex(){
  activeIndex = currentIndexFromURL();
}

document.addEventListener("touchstart", (e) => {
  const t = e.touches[0];
  startX = t.clientX;
  startY = t.clientY;
}, { passive: true });

document.addEventListener("touchend", (e) => {
  const t = e.changedTouches[0];
  const dx = t.clientX - startX;
  const dy = t.clientY - startY;


  if (Math.abs(dy) > Math.abs(dx)) return;


  if (dx > 60) slideTo(activeIndex - 1);
  if (dx < -60) slideTo(activeIndex + 1);

  syncActiveIndex();
}, { passive: true });


window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") slideTo(activeIndex - 1);
  if (e.key === "ArrowRight") slideTo(activeIndex + 1);
  syncActiveIndex();
});


function setupReveal(){
  const panels = Array.from(document.querySelectorAll(".panel"));

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("reveal-in");
      io.unobserve(entry.target);
    });
  }, {
    root: null,
    threshold: 0.12,
    rootMargin: "0px 0px -10% 0px"
  });

  panels.forEach(panel => {
    const ps = Array.from(panel.querySelectorAll(".story p"));
    ps.forEach((p, i) => {
      p.style.setProperty("--d", `${Math.min(i * 35, 420)}ms`);
      io.observe(p);
    });
  });
}

initStories();
setupReveal();

const initial = currentIndexFromURL();
slideTo(initial);
syncActiveIndex();

