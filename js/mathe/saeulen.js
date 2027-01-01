/* Säulendiagramm zeichnen.

   SAEULEN.bild({ werte: [4000, 13000], namen: ["Mo", "Di"], klein: 1000, gross: 5000, bis: 15000, gelb: 1 })
     werte, namen   Höhe und Beschriftung jeder Säule
     klein, gross   Abstand der dünnen und der dicken Linien, an den dicken steht eine Zahl
     bis            so weit geht die Skala
     gelb           Nummer der Säule, die gelb ist */
const SAEULEN = (() => {
  const { de } = MZ;

  function bild({ werte, namen, klein, gross, bis, gelb = -1 }) {
    const [oben, unten, links] = [14, 264, 92];
    const b = 74; // Platz für eine Säule
    const W = links + werte.length * b + 16;
    const y = w => Math.round((unten - (w / bis) * (unten - oben)) * 10) / 10;
    let duenn = "";
    let dick = "";
    let zahlen = "";
    for (let w = 0; w <= bis; w += klein) {
      if (w % gross) duenn += `M${links} ${y(w)}H${W}`;
      else {
        dick += `M${links - 7} ${y(w)}H${W}`;
        zahlen += `<text class="skala" x="${links - 13}" y="${y(w) + 6.5}">${de(w)}</text>`;
      }
    }
    const saeulen = werte
      .map(
        (w, i) =>
          `<rect class="saeule${i == gelb ? " gelb" : ""}" x="${links + i * b + 17}" y="${y(w)}" width="${b - 34}" height="${Math.round((unten - y(w)) * 10) / 10}"/><text x="${links + i * b + b / 2}" y="${unten + 27}">${namen[i]}</text>`,
      )
      .join("");
    return `<svg class="ma-saeulen" viewBox="0 0 ${W} 298" style="max-width:${Math.round(W * 1.15)}px" role="img" aria-label="Säulendiagramm mit ${werte.length} Säulen: ${namen.join(", ")}"><path class="duenn" d="${duenn}"/><path class="dick" d="${dick}"/>${saeulen}<path class="achse" d="M${links} ${oben - 8}V${unten}H${W}"/>${zahlen}</svg>`;
  }

  return { bild };
})();
