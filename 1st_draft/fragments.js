(function () {
  const ORDER = [
    { work: "sand", prefix: "S" },
    { work: "garden", prefix: "G" },
    { work: "circular", prefix: "C" },
  ];

  const pad3 = (n) => String(n).padStart(3, "0");

  const getParas = (work) => Array.isArray(window.STORIES?.[work]) ? window.STORIES[work] : [];

  const normalizeText = (raw) => {
    let s = String(raw ?? "").trim();


    if (s.length >= 2 && s.startsWith("'") && s.endsWith("'")) {
      s = `"${s.slice(1, -1)}"`;
    }


    if (!(s.startsWith('"') && s.endsWith('"'))) {
      s = `"${s.replace(/^["`]|["`]$/g, "")}"`;
    }

    return s;
  };

  const buildCross = ({ work, idx, lens, idsByWork }) => {
    const otherWorks = ORDER.map((x) => x.work).filter((w) => w !== work);

    const thisLen = lens[work];
    const progress = thisLen <= 1 ? 0 : idx / (thisLen - 1);

    const picks = [];


    for (const ow of otherWorks) {
      const olen = lens[ow];
      if (!olen) continue;
      const oIdx = Math.round(progress * (olen - 1));
      picks.push(idsByWork[ow][oIdx]);
    }

    const isKnot = idx !== 0 && (idx % 5 === 0 || idx === thisLen - 1);
    if (isKnot) {
      const back = Math.max(0, idx - 3);
      const fwd = Math.min(thisLen - 1, idx + 2);
      if (back !== idx) picks.push(idsByWork[work][back]);
      if (fwd !== idx) picks.push(idsByWork[work][fwd]);
    }


    const selfId = idsByWork[work][idx];
    const uniq = [];
    for (const id of picks) {
      if (!id || id === selfId) continue;
      if (!uniq.includes(id)) uniq.push(id);
      if (uniq.length >= 3) break;
    }
    return uniq;
  };


  const parasByWork = {};
  const lens = {};
  const idsByWork = {};

  for (const { work, prefix } of ORDER) {
    const paras = getParas(work);
    parasByWork[work] = paras.map(normalizeText);
    lens[work] = paras.length;

    idsByWork[work] = paras.map((_, i) => `${prefix}-${pad3(i + 1)}`);
  }

  const fragments = [];

  for (const { work } of ORDER) {
    const paras = parasByWork[work];
    const ids = idsByWork[work];
    const len = paras.length;

    for (let i = 0; i < len; i++) {
      const id = ids[i];


      const next = ids[(i + 1) % len];


      const type = (i !== 0 && (i % 5 === 0 || i === len - 1)) ? "knot" : "main";

      const cross = buildCross({ work, idx: i, lens, idsByWork });

      fragments.push({
        id,
        work,
        type,
        text: paras[i],  
        next,
        cross,
      });
    }
  }

  window.FRAGMENTS = fragments;
})();
