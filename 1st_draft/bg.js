const bg = document.querySelector(".bg");

function setWork(work){
  document.body.dataset.work = work;
}


if (!document.body.dataset.work){
  setWork("sand");
}

if (bg){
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
}
