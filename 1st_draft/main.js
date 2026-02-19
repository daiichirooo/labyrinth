const byId = new Map(window.FRAGMENTS.map(f => [f.id, f]));

let history = [];

const elText = document.getElementById("excerpt");
const btnL = document.getElementById("btn-left");
const btnC = document.getElementById("btn-center");
const btnR = document.getElementById("btn-right");
const KEY = "LABYRINTH_HISTORY";
const LAST_KEY = "LABYRINTH_LAST";

function loadHistory(){
    try{ return JSON.parse(localStorage.getItem(KEY) || "[]"); }
    catch{ return []; }
}

function saveHistory(arr){
    localStorage.setItem(KEY, JSON.stringify(arr));
}






function firstLine(str){
    return (str || "").split("\n")[0].trim();
}

function pickRandom(arr){
    return arr[Math.floor(Math.random() * arr.length)];
}

function pickCross(f){
    const opts = (f.cross || []).map(id => byId.get(id)).filter(Boolean);
    return opts.length ? pickRandom(opts) : null;
}

function pickSand(){
    const recent = new Set(history.slice(-10));
    const pool = window.FRAGMENTS.filter(f => !recent.has(f.id));
    return pickRandom(pool.length ? pool : window.FRAGMENTS);
}


function setButtonLabelWithFade(btn, text){
    const label = btn.querySelector(".label");
    if(!label) return;

    btn.classList.remove("is-in");
    btn.classList.add("is-out");

    setTimeout(() => {
        label.textContent = text;

        btn.classList.remove("is-out");
        btn.classList.add("is-in");

        setTimeout(() => {
            btn.classList.remove("is-in")
        },1100);
    }, 500);
}


function firstThreeWords(str){
  if (!str) return "";

  const cleaned = str.replace(/^["']|["']$/g, "");

  const oneLine = cleaned.replace(/\n/g, " ").trim();

  const words = oneLine.split(/\s+/);

  return words.slice(0, 3).join(" ") + "...";
}


function wireButton(btn, frag){
    if (!frag){
        setButtonLabelWithFade(btn, "");
        btn.onclick = (e) => e.preventDefault();
        return;
    }

    setButtonLabelWithFade(btn, firstThreeWords(frag.text));

    btn.onclick = (e) => {
        e.preventDefault();
        render(frag.id);
    };
}

function attachCloudParallax(btn){
    btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;

        btn.style.setProperty("--mx", `${x * 10}px`);
        btn.style.setProperty("--my", `${y * 10}px`);
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.setProperty("--mx", `0px`);
        btn.style.setProperty("--my", `0px`);
    });
}
[btnL, btnC, btnR].forEach(attachCloudParallax);

function updateTextWithFade(newText){
    elText.classList.add("is-out");

    setTimeout(() => {
        elText.textContent = newText;

        elText.classList.remove("is-out");
        elText.classList.add("is-in");

        setTimeout(() => {
            elText.classList.remove("is-in");
        }, 1100);

    }, 500);
}

function stripOuterQuotes(str){
  return (str || "").replace(/^["']|["']$/g, "");
}



function render(id, opts = { record: true }) {
    const f = byId.get(id);
    if (!f) return;

    window.location.hash = id;

    document.body.dataset.work = String(f.work).trim();

    history.push(id);
    updateTextWithFade(stripOuterQuotes(f.text));

    const nextFrag = byId.get(f.next);
    wireButton(btnC, nextFrag);

    const crossFrag = pickCross(f);
    wireButton(btnL, crossFrag);

    const sandFrag = pickSand();
    wireButton(btnR, sandFrag);


    if (opts.record) {
    localStorage.setItem("LABYRINTH_LAST", id);

    const hist = JSON.parse(localStorage.getItem("LABYRINTH_HISTORY") || "[]");

    const last = hist[hist.length - 1];
    if (!last || last.id !== f.id) {
      hist.push({ id: f.id, work: f.work, text: f.text });
      localStorage.setItem("LABYRINTH_HISTORY", JSON.stringify(hist));
    }

    history.push(id);
    }
}


const hashId = window.location.hash.replace("#", "");
const lastId = localStorage.getItem("LABYRINTH_LAST") || "";

const startId =
  (hashId && byId.has(hashId)) ? hashId :
  (lastId && byId.has(lastId)) ? lastId :
  window.FRAGMENTS[0].id;

render(startId, { record: false });











const bg = document.querySelector(".bg");
console.log("bg element:", bg);

window.addEventListener("mousemove", (e) => {

  const x = e.clientX / window.innerWidth - 0.5;
  const y = e.clientY / window.innerHeight - 0.5;


  const mx = x * 400;
  const my = y * 400;


  bg.style.setProperty("--mx", `${mx}px`);
  bg.style.setProperty("--my", `${my}px`);
});

window.addEventListener("mouseleave", () => {
  bg.style.setProperty("--mx", `0px`);
  bg.style.setProperty("--my", `0px`);
});

document.addEventListener("mouseenter", () => {
  document.body.classList.add("is-hovering");
});
document.addEventListener("mouseleave", () => {
  document.body.classList.remove("is-hovering");
});















function setExcerptTextWithSpans(text){

  elText.innerHTML = "";


  const parts = String(text).split("\n");

  parts.forEach((line, lineIdx) => {
    for (const ch of line){
      const s = document.createElement("span");
      s.className = "ch";
      s.textContent = ch === " " ? "\u00A0" : ch;
      elText.appendChild(s);
    }
    if (lineIdx !== parts.length - 1){
      elText.appendChild(document.createElement("br"));
    }
  });
}

let lastHotIndex = -1;

function clearHeat(){
  elText.querySelectorAll(".hot, .warm, .lukewarm").forEach(n => {
    n.classList.remove("hot", "warm", "lukewarm");
  });
}

function heatAround(index){
  const chars = [...elText.querySelectorAll(".ch")];
  if (!chars.length) return;
  clearHeat();
  if (chars[index]) chars[index].classList.add("hot");

  if (chars[index - 1]) chars[index - 1].classList.add("warm");
  if (chars[index + 1]) chars[index + 1].classList.add("warm");
  if (chars[index - 2]) chars[index - 2].classList.add("lukewarm");
  if (chars[index + 2]) chars[index + 2].classList.add("lukewarm");
}

function nearestCharIndexFromEvent(e){
  const chars = [...elText.querySelectorAll(".ch")];
  if (!chars.length) return -1;

  const x = e.clientX;
  const y = e.clientY;

  let best = 0;
  let bestD = Infinity;

  for (let i = 0; i < chars.length; i++){
    const r = chars[i].getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const d = (cx - x) * (cx - x) + (cy - y) * (cy - y);
    if (d < bestD){
      bestD = d;
      best = i;
    }
  }
  return best;
}

elText.addEventListener("mousemove", (e) => {
  const idx = nearestCharIndexFromEvent(e);
  if (idx === -1) return;
  if (idx === lastHotIndex) return;
  lastHotIndex = idx;
  heatAround(idx);
});

elText.addEventListener("mouseleave", () => {
  lastHotIndex = -1;
  clearHeat();
});

function cleanText(s){
  if (!s) return "";

  let t = String(s).replace(/\r\n?/g, "\n");

  t = t.replace(/([A-Za-z])\n([A-Za-z])/g, "$1$2");

  t = t.replace(/\n+/g, " ");
  t = t.replace(/[ \t]+/g, " ").trim();

  return t;
}

function updateTextWithFade(newText){
  elText.classList.add("is-out");

  setTimeout(() => {
    elText.textContent = cleanText(newText); 

    elText.classList.remove("is-out");
    elText.classList.add("is-in");

    setTimeout(() => {
      elText.classList.remove("is-in");
    }, 1100);

  }, 500);
}

