/* Seite drehmaterial.html: die Klipps, Musikstücke und Geräusche aus Modul 2.8.3 für das eigene Handy oder Tablet.

   Auf dem iPhone und iPad landen geladene Videos in „Dateien“, eine Schnitt-App sucht sie aber in „Fotos“. Kann der Browser Dateien
   teilen (navigator.share), gibt es deshalb einen zweiten Knopf: Er öffnet das Teilen-Menü, dort steht „Video sichern“ für alle auf
   einmal. Sonst wird ganz normal heruntergeladen. */
{
  const VERSION = (document.currentScript?.src.match(/\?.*$/) || [""])[0];
  const KLIPPS = [
    ["brunnen", "Kugel weg", 8],
    ["kugel", "Blubb", 4.5],
    ["weint", "Tränen", 5],
    ["quak", "Quak!", 6],
    ["deal", "Der Handel", 10],
    ["flucht", "Nix wie weg", 6],
    ["tuer", "Klopf, klopf", 6.5],
    ["teller", "Mahlzeit", 6],
    ["wurf", "An die Wand", 6],
    ["doch", "Doch.", 6],
  ];
  const PAKET = ["brunnen", "kugel", "quak", "deal", "flucht", "tuer"]; // für Stunde 6
  const MUSIK = [
    ["swing", "Tümpel-Swing", "fröhlich"],
    ["nebel", "Nebel im Schilf", "spannend"],
    ["seerose", "Seerose", "ruhig"],
    ["nachricht", "Tagesquak", "Nachrichten"],
    ["hopser", "Hopserlauf", "Verfolgung"],
    ["abspann", "Abspann", "feierlich"],
  ];
  const LAUTE = [
    ["klappe", "Filmklappe"],
    ["platsch", "Platsch"],
    ["klopfen", "Klopfen"],
    ["knarz", "Tür knarzt"],
    ["patsch", "Patsch"],
    ["knusper", "Chips"],
    ["bling", "Bling"],
    ["applaus", "Applaus"],
    ["quak", "Quak"],
  ];
  const nr = k => KLIPPS.findIndex(x => x[0] == k) + 1;
  const name = k =>
    `${String(nr(k)).padStart(2, "0")} ${KLIPPS[nr(k) - 1][1].replace(/[^\p{L}\p{N} -]/gu, "")}.mp4`;
  const pfad = (d, a) => `medien/film/${d}.${a}${VERSION}`;
  const spieler = (d, t) =>
    `<audio controls preload="none" src="${pfad(d, "mp3")}" aria-label="${t}"></audio>`;

  document.getElementById("inhalt").innerHTML = `
    <section class="dm-paket"><h2>Alle Klipps für Stunde 6</h2><p>Sechs kurze Videos, zusammen etwa 5 MB.</p>
      <p class="dm-knoepfe"><button type="button" data-paket="6">Paket laden</button><button type="button" class="hell" data-paket="10">Alle zehn laden</button></p><p class="dm-stand" role="status"></p>
      <details><summary>Wo sind die Videos jetzt?</summary><ul><li><b>iPhone und iPad:</b> Tippe nach dem Laden auf „In Fotos sichern“ und wähle im Menü „Videos sichern“. Danach findet sie deine Schnitt-App.</li><li><b>Android:</b> Sie liegen im Ordner „Downloads“. Die meisten Schnitt-Apps zeigen sie gleich an.</li><li><b>Computer:</b> Sie liegen im Ordner „Downloads“.</li></ul></details></section>
    <section><h2>Einzelne Klipps</h2><p>Der schwarze Streifen oben im Bild ist die Lochung eines Filmstreifens. Daran erkennt der Film-Check, was du geschnitten hast. Lass ihn stehen.</p>
      <ul class="dm-klipps">${KLIPPS.map(([k, n, s], i) => `<li><video controls preload="none" playsinline poster="bilder/paula/film-${k}.jpg" src="${pfad(k, "mp4")}"></video><div><b>${i + 1}. ${n}</b><span>${s.toLocaleString("de-DE")} Sekunden</span><a href="${pfad(k, "mp4")}" download="${name(k)}">Laden</a></div></li>`).join("")}</ul></section>
    <section><h2>Musik</h2><p>Findet deine App keine Musik aus „Dateien“? Dann nimm das Video und wähle in der App „Ton aus Video“.</p>
      <ul class="dm-toene">${MUSIK.map(([k, n, a]) => `<li><b>${n}</b><span>${a}</span>${spieler("musik-" + k, n)}<a href="${pfad("musik-" + k, "mp3")}" download="${n}.mp3">MP3</a><a href="${pfad("musik-" + k, "mp4")}" download="Musik ${n}.mp4">Video</a></li>`).join("")}</ul></section>
    <section><h2>Geräusche</h2><ul class="dm-toene kurz">${LAUTE.map(([k, n]) => `<li><b>${n}</b>${spieler("g-" + k, n)}<a href="${pfad("g-" + k, "mp3")}" download="${n}.mp3">MP3</a></li>`).join("")}</ul></section>
    <section class="dm-recht"><h2>Was darf ich damit machen?</h2><p>Bilder, Musik, Stimmen und Geräusche sind für dieses Modul selbst gemacht. Du darfst sie in jedem Schulfilm verwenden und verändern. Schreib in den Abspann: „Musik: Tümpelstudios, www.herrberglehner.de“.</p></section>`;

  /* ---------- Paket laden ---------- */
  const stand = document.querySelector(".dm-stand");
  const laden = blob => datei => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = datei;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  };
  const kannTeilen = F => {
    try {
      // Am Computer ist Herunterladen einfacher
      return matchMedia("(pointer: coarse)").matches && !!navigator.canShare?.({ files: F });
    } catch (e) {
      return false;
    }
  };
  document.querySelector(".dm-knoepfe").addEventListener("click", async e => {
    const k = e.target.closest("button");
    if (!k) return;
    const L = k.dataset.paket == 6 ? PAKET : KLIPPS.map(x => x[0]);
    const alle = [...document.querySelectorAll(".dm-knoepfe button")];
    alle.forEach(b => (b.disabled = true));
    const F = [];
    try {
      for (const [i, d] of L.entries()) {
        stand.textContent = `Video ${i + 1} von ${L.length} wird geladen …`;
        const r = await fetch(pfad(d, "mp4"));
        if (!r.ok) throw new Error(d);
        F.push(new File([await r.blob()], name(d), { type: "video/mp4" }));
      }
      if (kannTeilen(F)) {
        stand.innerHTML = '<b>Geladen.</b> <button type="button">In Fotos sichern</button>';
        stand.querySelector("button").onclick = async () => {
          try {
            await navigator.share({ files: F });
            stand.innerHTML = "<b>Fertig.</b> Jetzt findest du die Videos in deiner Schnitt-App.";
          } catch (x) {
            // Abgebrochen: Der Knopf bleibt da
          }
        };
      } else {
        for (const f of F) {
          laden(f)(f.name);
          await new Promise(r => setTimeout(r, 350)); // sonst verschluckt der Browser welche
        }
        stand.innerHTML =
          "<b>Fertig.</b> Die Videos liegen bei deinen Downloads. Fragt der Browser nach, erlaube mehrere Downloads.";
      }
    } catch (x) {
      console.error(x);
      stand.textContent = "Das hat nicht geklappt. Prüfe die Internetverbindung und versuche es noch einmal.";
    }
    alle.forEach(b => (b.disabled = false));
  });
  // Immer nur ein Ton gleichzeitig
  document.addEventListener(
    "play",
    e => document.querySelectorAll("audio, video").forEach(m => m != e.target && m.pause()),
    true,
  );
}
