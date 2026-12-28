/* Bewegliche Zeichnungen für das Prüfungstraining. Aufruf in den Inhalten: { art: "werkzeug", name:
   "dreieckschar", daten: {...} }
   dreieckschar: p = [a, b, c] der Parabel, g = [m, t] der Geraden, x = [kleinster, größter, Startwert], b =
   Abstand des dritten Punkts, fenster = [x von, x bis, y von, y bis]
   pyramide: ac, bd, am, h = Längen der Pyramide mit Drachenviereck als Grundfläche, x = [von, bis, Startwert]
   für den Punkt P auf der Kante CS */
const WERKZEUGE = (() => {
  const { de } = ANTWORT;
  const z = (x, n = 2) => x.toFixed(n).replace(".", ",").replace("-", "−");
  const T = (x, y, s, c = "#11181b", a = "middle", k = 16) =>
    `<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}" font-size="${k}">${s}</text>`;
  const tief = (s, i) => `${s}<tspan dy="4" font-size=".72em">${i}</tspan>`;
  const regler = (name, von, bis, wert, schritt) =>
    `<label class="schieber"><span>${name}</span><input type="range" min="${von}" max="${bis}" step="${schritt}" value="${wert}"></label>`;
  const werte = L =>
    `<dl class="werte">${L.map(([n, k]) => `<div><dt>${n}</dt><dd data-w="${k}"></dd></div>`).join("")}</dl>`;

  return {
    dreieckschar: {
      bau(el, d) {
        const [x0, x1, y0, y1] = d.fenster;
        const U = 26;
        const X = x => 12 + (x - x0) * U;
        const Y = y => 12 + (y1 - y) * U;
        const B = (x1 - x0) * U + 24;
        const H = (y1 - y0) * U + 24;
        const p = x => d.p[0] * x * x + d.p[1] * x + d.p[2];
        const g = x => d.g[0] * x + d.g[1];
        const linie = f => {
          let s = "";
          let an = false;
          for (let i = 0; i <= 300; i++) {
            const x = x0 + ((x1 - x0) * i) / 300;
            const y = f(x);
            if (y >= y0 && y <= y1) {
              s += (an ? "L" : "M") + X(x).toFixed(1) + " " + Y(y).toFixed(1);
              an = true;
            } else {
              an = false;
            }
          }
          return s;
        };
        let G = "";
        for (let i = Math.ceil(x0); i <= x1; i++) G += `M${X(i)} ${Y(y0)}V${Y(y1)}`;
        for (let i = Math.ceil(y0); i <= y1; i++) G += `M${X(x0)} ${Y(i)}H${X(x1)}`;
        el.innerHTML = `<svg class="tafelbild" viewBox="0 0 ${B} ${H}" role="img" aria-label="Parabel und Gerade mit einem Dreieck, das sich mit dem Regler bewegt"><path d="${G}" stroke="#c7d9ea" fill="none"/><path d="M${X(x0)} ${Y(0)}H${X(x1)}M${X(0)} ${Y(y0)}V${Y(y1)}" stroke="#11181b" stroke-width="2.4"/>${[
          -4, -2, 2, 4, 6, 8, 10,
        ]
          .filter(i => i > x0 && i < x1)
          .map(i => T(X(i), Y(0) + 16, de(i), "#11181b", "middle", 12))
          .join("")}${[-4, -2, 2, 4].map(i => T(X(0) - 6, Y(i) + 4, de(i), "#11181b", "end", 12)).join("")}
  <path d="${linie(p)}" fill="none" stroke="#1766b0" stroke-width="4"/><path d="${linie(g)}" fill="none" stroke="#d8342a" stroke-width="4"/><path class="drei" fill="#ffd21f80" stroke="#e0720c" stroke-width="3.5" stroke-linejoin="round"/><g class="pkt"></g></svg>${regler("x", d.x[0], d.x[1], d.x[2], 0.1)}${werte(
    [
      ["x", "x"],
      ["Länge der Strecke AC", "l"],
      ["Flächeninhalt", "f"],
    ],
  )}`;
        const R = el.querySelector("input");
        const W = k => el.querySelector(`[data-w="${k}"]`);
        const zeig = () => {
          const x = +R.value;
          const a = p(x);
          const c = g(x);
          const m = (a + c) / 2;
          el.querySelector(".drei").setAttribute(
            "d",
            `M${X(x)} ${Y(a)}L${X(x)} ${Y(c)}L${X(x + d.b)} ${Y(m)}Z`,
          );
          el.querySelector(".pkt").innerHTML = [
            [x, a, "A", -10, -8, "end"],
            [x, c, "C", -10, 18, "end"],
            [x + d.b, m, "B", 10, 5, "start"],
          ]
            .map(
              ([u, v, n, dx, dy, q]) =>
                `<circle cx="${X(u)}" cy="${Y(v)}" r="5"/>${T(X(u) + dx, Y(v) + dy, n, "#11181b", q)}`,
            )
            .join("");
          W("x").textContent = z(x, 1);
          W("l").textContent = z(a - c);
          W("f").textContent = z(((a - c) * d.b) / 2);
        };
        R.oninput = zeig;
        zeig();
      },
    },

    pyramide: {
      bau(el, d) {
        const U = 30;
        const q = 0.5 * Math.SQRT1_2;
        const S = (x, y, h) => [50 + (x + y * q) * U, 36 + (d.h + (d.bd / 2) * q - h - y * q) * U];
        const pf = (...L) => "M" + L.map(p => p.map(v => v.toFixed(1)).join(" ")).join("L");
        const mc = d.ac - d.am;
        const cs = Math.hypot(mc, d.h);
        const A = S(0, 0, 0);
        const C = S(d.ac, 0, 0);
        const M = S(d.am, 0, 0);
        const Bp = S(d.am, -d.bd / 2, 0);
        const D = S(d.am, d.bd / 2, 0);
        const Sp = S(d.am, 0, d.h);
        const s = (P, c = "#11181b", w = 3.5, e = "") =>
          `<path d="${P}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${e}/>`;
        const g = 'stroke-dasharray="8 7"';
        el.innerHTML = `<svg class="tafelbild" viewBox="0 0 ${d.ac * U + 100} ${(d.h + d.bd * q) * U + 72}" role="img" aria-label="Schrägbild einer Pyramide mit einem Punkt P, der sich auf der Kante CS bewegt"><path class="klein" fill="#8ed0ff73"/>${s(pf(A, D, C), undefined, 2.4, g)}${s(pf(A, C), undefined, 2.4, g)}${s(pf(Bp, D), undefined, 2.4, g)}${s(pf(Sp, D), undefined, 2.4, g)}${s(pf(Sp, M), "#d8342a", 2.4, g)}${s(pf(A, Bp, C))}${s(pf(A, Sp, Bp))}${s(pf(Sp, C))}<path class="mp" fill="none" stroke="#1766b0" stroke-width="4"/><g class="pkt"></g></svg>${regler("x", d.x[0], d.x[1], d.x[2], 0.1)}${werte(
          [
            ["x = CP", "x"],
            ["Länge von MP", "l"],
            ["Höhe von P", "h"],
            ["Volumen von BCDP", "v"],
          ],
        )}`;
        const R = el.querySelector("input");
        const W = k => el.querySelector(`[data-w="${k}"]`);
        const zeig = () => {
          const x = +R.value;
          const t = x / cs;
          const px = d.ac - mc * t;
          const ph = d.h * t;
          const P = S(px, 0, ph);
          el.querySelector(".mp").setAttribute("d", pf(M, P));
          el.querySelector(".klein").setAttribute("d", pf(Bp, C, P) + "Z" + pf(Bp, D, P) + "Z");
          el.querySelector(".pkt").innerHTML =
            [
              [A, "A", -13, 6],
              [Bp, "B", 0, 22],
              [C, "C", 13, 6],
              [D, "D", 13, -6],
              [Sp, "S", 0, -11],
              [M, "M", -13, -8],
            ]
              .map(
                ([p, n, dx, dy]) =>
                  `<circle cx="${p[0]}" cy="${p[1]}" r="4.5"/>${T(p[0] + dx, p[1] + dy, n)}`,
              )
              .join("") +
            `<circle cx="${P[0]}" cy="${P[1]}" r="6.5" fill="#1766b0"/>${T(P[0] + 16, P[1] - 4, "P", "#1766b0")}`;
          W("x").textContent = z(x, 1) + " cm";
          W("l").textContent = z(Math.hypot(px - d.am, ph)) + " cm";
          W("h").textContent = z(ph) + " cm";
          W("v").textContent = z((((d.bd * mc) / 2) * ph) / 3) + " cm³";
        };
        R.oninput = zeig;
        zeig();
      },
    },
  };
})();
