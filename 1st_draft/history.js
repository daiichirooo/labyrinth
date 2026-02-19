const stream = document.getElementById("stream");
const clearBtn = document.getElementById("clear");


const bg = document.querySelector(".bg");

window.addEventListener("mousemove", (e) => {
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    bg.style.setProperty("--mx", `${x * 400}px`);
    bg.style.setProperty("--my", `${y * 400}px`);
});
window.addEventListener("mouseleave", () => {
    bg.style.setProperty("--mx", "0px");
    bg.style.setProperty("--my", "0px");
});


function loadHistory(){
    try{
      return JSON.parse(localStorage.getItem("LABYRINTH_HISTORY") || "[]");
    }catch{
      return [];
    }
}

function applyWorkTheme(){
  if (document.body.classList.contains("bg-mix")) return; // ←追加
  const last = localStorage.getItem("LABYRINTH_LAST") || "";
  const f = window.FRAGMENTS?.find(x => x.id === last);
  document.body.dataset.work = f?.work || "sand";
}


function render(){
    applyWorkTheme();

    const history = loadHistory();
    stream.innerHTML = "";

    history.forEach((h, i) => {

      const p = document.createElement("p");
      p.className = "item";
      p.textContent = (h.text || "").replace(/^["`]|["`]$/g, "");

      stream.appendChild(p);


      requestAnimationFrame(() => {
          setTimeout(() => p.classList.add("show"), i * 60);
      });
    });
}

clearBtn.addEventListener("click", () => {
    localStorage.setItem("LABYRINTH_HISTORY", "[]");
    render();
});

render();




