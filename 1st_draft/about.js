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


const paras = Array.from(document.querySelectorAll(".para"));

function reveal(){
  paras.forEach((p, i) => {
    requestAnimationFrame(() => {
      setTimeout(() => p.classList.add("show"), i * 110);
    });
  });
}

reveal();
