/* Python-Werkstatt, Teil 10: Zeilen ordnen. Links entsteht das Programm, rechts liegen die Zeilen durcheinander.
   Ein Klick legt eine Zeile unten ans Programm oder wieder zurück, mit Ziehen kommt sie genau an die richtige Stelle.

   const P = PUZZLE(Element, { text: Lösung, falsch: ["überzählige Zeile", …], aenderung() })
     P.text()      das Programm, wie es gerade daliegt
     P.marke(n)    Zeile n rot markieren
     P.mischen()   von vorn anfangen
     P.hilf()      legt die nächste richtige Zeile hin und gibt einen Satz dazu zurück */
const PUZZLE = (el, { text, falsch = [], aenderung = () => {} }) => {
  // Leere Zeilen und reine Kommentare gehören nicht zum Rätsel
  const soll = text.split("\n").filter(z => z.trim() && !/^\s*#/.test(z));
  const alle = [...soll, ...falsch].map((t, i) => ({ t, i }));
  el.classList.add("pyz");
  el.innerHTML =
    '<div class="pyz-ort pyz-hin"><b>Dein Programm</b><ol></ol></div><div class="pyz-ort pyz-her"><b>Diese Zeilen liegen herum</b><ol></ol></div>';
  const [hin, her] = el.querySelectorAll("ol");
  const misch = L => {
    // Nie zufällig schon in der richtigen Reihenfolge
    for (let versuch = 0; versuch < 20; versuch++) {
      L = [...L].sort(() => Math.random() - 0.5);
      if (L.length < 3 || L.some((x, i) => x.i != i)) break;
    }
    return L;
  };
  const bau = x => {
    const li = document.createElement("li");
    li.tabIndex = 0;
    li.dataset.i = x.i;
    li.innerHTML = `<code>${PYFARBEN(x.t)[0]}</code>`;
    return li;
  };
  const mischen = () => {
    hin.replaceChildren();
    her.replaceChildren(...misch(alle).map(bau));
    aenderung();
  };
  const zeilen = () => [...hin.children].filter(l => l.dataset.i !== undefined).map(l => alle[l.dataset.i].t);
  const sauber = () =>
    el.querySelectorAll(".p-nein,.p-ja").forEach(l => l.classList.remove("p-nein", "p-ja"));
  const lege = (li, ort, vor = null) => {
    sauber();
    ort.insertBefore(li, vor);
    aenderung();
  };

  /* Ziehen: Die Zeile folgt dem Finger, dazwischen zeigt eine Lücke, wo sie landet */
  el.addEventListener("pointerdown", e => {
    const li = e.target.closest("li[data-i]");
    if (!li || e.button) return;
    const [x0, y0] = [e.clientX, e.clientY];
    const r = li.getBoundingClientRect();
    let geist = null;
    let luecke = null;
    const bewegt = m => {
      if (!geist) {
        if (Math.hypot(m.clientX - x0, m.clientY - y0) < 7) return;
        geist = li.cloneNode(true);
        geist.className = "pyz-geist";
        geist.style.width = r.width + "px";
        document.body.append(geist);
        luecke = document.createElement("li");
        luecke.className = "pyz-luecke";
        luecke.style.height = r.height + "px";
        li.replaceWith(luecke);
      }
      m.preventDefault();
      geist.style.transform = `translate(${r.left + m.clientX - x0}px,${r.top + m.clientY - y0}px)`;
      const L = [hin, her].find(o => {
        const b = o.parentElement.getBoundingClientRect();
        return (
          m.clientX > b.left && m.clientX < b.right && m.clientY > b.top - 30 && m.clientY < b.bottom + 60
        );
      });
      if (!L) return;
      const nach = [...L.children].find(
        k => k != luecke && m.clientY < k.getBoundingClientRect().top + k.offsetHeight / 2,
      );
      if (luecke.nextSibling != (nach || null) || luecke.parentElement != L)
        L.insertBefore(luecke, nach || null);
    };
    const los = m => {
      removeEventListener("pointermove", bewegt);
      removeEventListener("pointerup", los);
      removeEventListener("pointercancel", los);
      if (geist) {
        geist.remove();
        luecke.replaceWith(li);
        sauber();
        aenderung();
      } else if (m.type == "pointerup") lege(li, li.parentElement == hin ? her : hin);
    };
    addEventListener("pointermove", bewegt, { passive: false });
    addEventListener("pointerup", los);
    addEventListener("pointercancel", los);
  });
  el.addEventListener("keydown", e => {
    const li = e.target.closest("li[data-i]");
    if (!li) return;
    if (e.key == "Enter" || e.key == " ") lege(li, li.parentElement == hin ? her : hin);
    else if (e.key == "ArrowUp" && li.previousSibling) lege(li, li.parentElement, li.previousSibling);
    else if (e.key == "ArrowDown" && li.nextSibling) lege(li, li.parentElement, li.nextSibling.nextSibling);
    else return;
    e.preventDefault();
    e.stopPropagation();
    li.focus();
  });

  mischen();
  return {
    text: () => zeilen().join("\n"),
    marke: n => hin.children[n - 1]?.classList.add("p-nein"),
    mischen,
    hilf() {
      const Z = zeilen();
      let i = 0;
      while (i < soll.length && Z[i] == soll[i]) i++;
      if (i == soll.length) return "Alle Zeilen liegen richtig. Drück auf Start.";
      const li = [...hin.children]
        .slice(i)
        .concat([...her.children])
        .find(l => alle[l.dataset.i].t == soll[i]);
      sauber();
      hin.insertBefore(li, hin.children[i] || null);
      li.classList.add("p-ja");
      aenderung();
      return `Zeile ${i + 1} liegt jetzt richtig.${i ? ` Die ersten ${i + 1} Zeilen stimmen.` : ""}`;
    },
  };
};
