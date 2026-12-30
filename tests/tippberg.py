"""Modul 1.1: Benutzt jedes Level nur bekannte Tasten? Stimmt die Auswertung? Ein Roboter spielt alle Level durch,
sammelt 210 Sterne, öffnet die Truhe und schreibt den Tipptest. Dauert etwa fünf Minuten."""

import zipfile

from playwright.sync_api import sync_playwright

from seite import *

FEHLER = []


def pruef(name, ist, soll=True):
    ok = ist == soll
    print(("ok      " if ok else "FALSCH  ") + name + ("" if ok else f": {ist!r} statt {soll!r}"))
    if not ok:
        FEHLER.append(name)


# ---------- Auswertung der Abschrift ----------
V = (
    "Früh am Morgen brachen Frieda und Karl auf. Die Luft war klar, und unter ihnen lag das ganze Tal im Nebel. "
    "Frieda ging voraus.\nKarl zählte leise seine Schritte. Bei hundert blieb er stehen. Sind wir bald da, fragte er."
)
FAELLE = [
    ("ohne Fehler", V, 0),
    ("ein Buchstabe falsch", V.replace("brachen", "bracheb"), 1),
    ("zwei Fehler in einem Wort", V.replace("brachen", "brchaeb"), 1),
    ("klein statt groß", V.replace("Morgen", "morgen"), 1),
    ("Komma fehlt", V.replace("klar,", "klar"), 1),
    ("ein Wort fehlt", V.replace("ganze ", ""), 1),
    ("kurzes Wort fehlt", V.replace("im Nebel", "Nebel"), 1),
    ("zwei Wörter fehlen", V.replace("das ganze ", ""), 2),
    ("ein Satz fehlt", V.replace(" Frieda ging voraus.", ""), 1),
    ("eine Zeile fehlt", V.replace("Luft war klar, und unter ihnen ", ""), 1),
    ("Wort doppelt", V.replace("lag", "lag lag"), 1),
    ("Leerzeichen fehlt", V.replace("ihnen lag", "ihnenlag"), 1),
    ("Leerzeichen zu viel", V.replace("ihnen lag", "ihnen  lag"), 1),
    ("Wort getrennt", V.replace("Schritte", "Schri tte"), 1),
    ("Absatz fehlt", V.replace("\n", " "), 1),
    ("Absatz zu viel", V.replace("lag das", "lag\ndas"), 1),
    ("gleicher Fehler zweimal zählt einmal", V.replace("Frieda", "Freida"), 1),
    ("Abbruch: letztes Wort zählt nicht", V[: V.index("Tal")] + "Tla", 0),
    ("Fehler im letzten Wort am Ende", V[:-3] + "re.", 1),
]


def spiele(g, n):
    """Spielt das sichtbare Level mit Tastendrücken durch und wartet auf das Ergebnis."""
    return g.evaluate("""async () => {
      const w = t => new Promise(r => setTimeout(r, t)), L = TIPPEN.jetzt();
      const druck = k => { const o = TASTATUR.ort(k); if (o?.gross) document.dispatchEvent(new KeyboardEvent("keydown", {key: "Shift", code: o.finger < 5 ? "ShiftRight" : "ShiftLeft", bubbles: true}));
        document.dispatchEvent(new KeyboardEvent("keydown", {key: k == "\\n" ? "Enter" : k, bubbles: true, cancelable: true})); };
      druck(" ");
      for (let i = 0; i < 60000 && L.lage == "lauf"; i++) {
        let k = null;
        if (L.gondeln) { const q = L.gondeln[L.dran]; if (q && L.t > q.t - q.takt * .2) k = q.c; }
        else if (L.G) k = L.wort[L.i]?.[L.n] || " ";
        else if (L.nuesse) { const z = L.jetzt || L.nuesse[0]; k = z && z.t[z.n]; }
        else if (L.sp) k = L.wartet ? null : L.s.runden[L.i]?.[L.n];
        else k = L.text[L.pos];
        if (k) druck(k);
        if (!k || L.gondeln || i % 25 == 0) await w(k ? 0 : 4);
      }
      await w(1200);
      return {level: L.s.level || "start", lage: L.lage, stern: TIPPSTAND.level(L.s.level)?.sterne ?? null, genau: L.w("genau").textContent, weiter: document.querySelector(".vor").classList.contains("bereit")};
    }""")


with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    c = b.new_context(viewport={"width": 1366, "height": 650}, accept_downloads=True)
    c.grant_permissions(["clipboard-read", "clipboard-write"])
    # Alles läuft achtmal so schnell
    c.add_init_script(
        "{const n=performance.now.bind(performance),r=requestAnimationFrame.bind(window);performance.now=()=>n()*8;window.requestAnimationFrame=f=>r(()=>f(performance.now()))}"
    )
    U = server()
    g = c.new_page()
    er = []
    g.on("pageerror", lambda e: er.append(str(e)))
    g.route("https://**", lambda r: r.abort())
    g.goto(U + "informatik.html#6-i11")
    g.wait_for_timeout(300)

    for name, text, soll in FAELLE:
        pruef("Auswertung: " + name, g.evaluate("([v,t])=>BEWERTEN.pruefe(v,t).anzahl", [V, text]), soll)
    pruef("Anschläge: Großbuchstaben doppelt", g.evaluate("BEWERTEN.anschlaege('Der Igel: ja')"), 15)

    # ---------- Inhalte: nur bekannte Tasten, fünf Level je Etappe ----------
    K = g.evaluate(
        "THEMEN.i11.kapitel.map(k=>k.schritte.map(s=>({art:s.art,level:s.level,start:s.start,min:s.min,zusatz:s.zusatz,fremd:s.fremd||'',form:s.form,t:(s.runden||(s.art=='probetest'?[s.text]:[])).map(r=>r.replace(/^~/,'')).join(' '),ab:TIPPSTAND.ab((s.runden||(s.art=='probetest'?[s.text]:[])).join(' ').replace(/[~?]/g,''))})))"
    )
    pruef("14 Etappen", len(K), 14)
    for n, k in enumerate(K, 1):
        L = [s for s in k if s["level"]]
        zuviel = [
            s["level"] for s in L if s["ab"] > (n - 1 if s["level"].endswith("-1") and n > 1 else n) or not s["ab"]
        ]
        pruef(f"Etappe {n}: nur bekannte Tasten", zuviel, [])
        pruef(
            f"Etappe {n}: fünf Level",
            [s["level"] for s in L if "x" not in s["level"]],
            [f"{n}-{i}" for i in range(1, 6)],
        )
        zeit = sum(s["min"] or 0 for s in k if not s["zusatz"])
        pruef(f"Etappe {n}: {zeit} Minuten", 33 <= zeit <= 43)

    # ---------- Alle Level spielen ----------
    g.goto(U + "informatik.html#6-i11-1")
    g.wait_for_timeout(250)
    for n in range(1, 15):
        anker = g.evaluate("[...document.querySelectorAll('.folie')].map((f,i)=>[i,!!f.querySelector('.tb')])")
        for i, tb in anker:
            if tb:
                r = spiele(g, n)
                gut = r["lage"] == "ende" and r["weiter"] and (r["level"] == "start" or r["stern"] == 3)
                if not gut:
                    print("   ", r)
                    FEHLER.append(f"Level {r['level']}")
            elif g.evaluate("!!document.querySelector('.folie:not([hidden]) .tt-ort')"):
                g.click(".folie:not([hidden]) .los")
                text = g.evaluate("THEMEN.i11.kapitel[13].schritte.find(s=>s.art=='probetest').text")
                g.keyboard.insert_text(text.replace("Nebel", "Nbeel"))
                g.click(".tt-fertig")
                g.click(".tt-fertig")
                g.wait_for_timeout(100)
                pruef(
                    "Probetest: ein Fehler, drei Sterne",
                    g.inner_text(".tt-kopf p").strip() + str(g.evaluate("TIPPSTAND.level('14-2').sterne")),
                    "1 Fehler3",
                )
            if i < len(anker) - 1:
                g.evaluate("document.querySelector('.vor').click()")
                g.wait_for_timeout(30)
        pruef(f"Etappe {n}: 15 Sterne", g.evaluate(f"TIPPSTAND.etappe({n})"), 15)
        # Spielstand über den Code in die nächste Etappe mitnehmen
        if n < 14:
            code = g.evaluate("TIPPSTAND.code()")
            g.goto("about:blank")
            g.goto(U + f"informatik.html#6-i11-{n + 1}")
            g.wait_for_timeout(250)
            g.fill(".tk-eingabe input", code.lower())
            g.click(".tk-eingabe button")
            g.wait_for_timeout(100)
            pruef(f"Code nach Etappe {n}", g.evaluate("TIPPSTAND.gesamt()"), 15 * n)
    pruef("Alle Sterne", g.evaluate("[TIPPSTAND.gesamt(),TIPPSTAND.buchstaben().join('')]"), [210, "ZEHNFINGERHELD"])

    # ---------- Fehler, Rücktaste, Hinweise ----------
    g.goto("about:blank")
    g.goto(U + "informatik.html#6-i11-7/7")
    g.wait_for_timeout(300)
    g.keyboard.press("Space")
    g.keyboard.type("Frx")
    pruef("Fehler bleibt stehen", g.evaluate("[TIPPEN.jetzt().pos,TIPPEN.jetzt().fehler]"), [3, 1])
    g.keyboard.press("Backspace")
    g.keyboard.type("ieda ")
    pruef(
        "Rücktaste löscht",
        g.evaluate("[TIPPEN.jetzt().pos,TIPPEN.jetzt().fehler,document.querySelectorAll('.tb-rolle .nein').length]"),
        [7, 1, 0],
    )
    g.keyboard.press("Escape")
    pruef("Esc bricht ab", g.evaluate("TIPPEN.jetzt().lage"), "start")
    # Nach dem Level geht es mit Enter weiter, ohne Stern noch einmal von vorn
    spiele(g, 7)
    g.wait_for_timeout(400)
    g.keyboard.press("Enter")
    g.wait_for_timeout(100)
    pruef("Enter blättert weiter", g.evaluate("location.hash"), "#6-i11-7/8")
    g.keyboard.press("Space")
    g.evaluate("(()=>{const L=TIPPEN.jetzt();L.pos=L.gezaehlt=20;L.fehler=9;TIPPEN.ende(L,{})})()")
    g.wait_for_timeout(1500)
    g.keyboard.press("Enter")
    g.wait_for_timeout(100)
    pruef("Enter wiederholt ohne Stern", g.evaluate("[location.hash,TIPPEN.jetzt().lage]"), ["#6-i11-7/8", "start"])
    U_ = [("d", "k", "hand"), ("e", "r", "nachbar"), ("i", "e", "dreher"), ("F", "f", "gross"), ("a", " ", "leer")]
    pruef(
        "Ursachen erkannt",
        [g.evaluate("([a,b])=>TIPPEN.ursache(a,b,a=='i'?'e':'x','q')", [a, x]) for a, x, _ in U_],
        [u for *_, u in U_],
    )

    # ---------- Tipptest: erstellen, schreiben, auswerten ----------
    g.goto(U + "tipptest.html")
    g.wait_for_timeout(200)
    g.fill("[name=n]", "Probe")
    g.fill("[name=t]", V)
    g.click("[data-tu=link]")
    g.wait_for_timeout(200)
    link = g.evaluate("navigator.clipboard.readText()")
    with g.expect_download() as d:
        g.click("[data-tu=datei]")
    d.value.save_as("/tmp/w/testdatei.json")
    g.goto("about:blank")
    g.goto(U + "tipptest.html")
    g.wait_for_timeout(200)
    g.set_input_files(".lk-knoepfe .lk-datei input", "/tmp/w/testdatei.json")
    g.wait_for_timeout(200)
    pruef("Testdatei wieder geöffnet", [g.input_value("[name=n]"), g.input_value("[name=t]")], ["Probe", V])
    D = []
    for name, text in (
        ("Anna Berger", V),
        ("Ben Zirner", V.replace("Luft", "Lfut").replace("ganze ", "")),
        ("Cem Aydin", V[:120]),
    ):
        h = c.new_page()
        h.on("pageerror", lambda e: er.append(str(e)))
        h.goto(link)
        h.wait_for_timeout(200)
        h.fill("[name=name]", name)
        h.click("form button")
        h.click(".lk-weiter")
        h.click(".lk-los")
        h.keyboard.insert_text(text)
        h.click(".tt-fertig")
        h.click(".tt-fertig")
        with h.expect_download() as d:
            h.click(".lk-sichern")
        D.append("/tmp/w/" + d.value.suggested_filename)
        d.value.save_as(D[-1])
        h.close()
    g.goto(U + "tipptest.html#auswerten")
    g.wait_for_timeout(200)
    g.set_input_files(".lk-datei input", D)
    g.wait_for_timeout(300)
    Z = [r.split("\t") for r in g.inner_text("tbody").strip().split("\n")]
    pruef("Tipptest: sortiert nach Nachnamen", [z[0] for z in Z], ["Cem Aydin", "Anna Berger", "Ben Zirner"])
    pruef("Tipptest: Fehler", [z[4] for z in Z], ["0", "0", "2"])
    pruef("Tipptest: Noten", [z[5] for z in Z], ["5", "1", "2"])

    # ---------- Dasselbe in Word: Datei bauen, „tippen“ und auswerten ----------
    g.goto("about:blank")
    g.goto(U + "tipptest.html")
    g.wait_for_timeout(200)
    W = 'Der Igel sagt: "Heute ist ein guter Tag!"\nEr geht um 8 Uhr los. Am Bach trifft er Frieda.'
    g.fill("[name=n]", "In Word")
    g.fill("[name=t]", W)
    g.select_option("[name=b]", "1")
    pruef("Word: andere Knöpfe", [g.is_visible("[data-tu=link]"), g.is_visible("[data-tu=word]")], [False, True])
    for knopf, ziel in (("word", "leer.docx"), ("datei", "test-word.json")):
        with g.expect_download() as d:
            g.click(f"[data-tu={knopf}]")
        d.value.save_as("/tmp/w/" + ziel)
    leer = zipfile.ZipFile("/tmp/w/leer.docx")

    def tippe(name, text):
        """Name in die Tabelle, Text darunter, typografische Zeichen wie in Word"""
        x = leer.read("word/document.xml").decode()
        x = x.replace("</w:pPr></w:p></w:tc>", f"</w:pPr><w:r><w:t>{name}</w:t></w:r></w:p></w:tc>", 1)
        P = "".join(f'<w:p><w:r><w:t xml:space="preserve">{z}</w:t></w:r></w:p>' for z in text.split("\n"))
        x = x.replace("</w:tbl>", "</w:tbl>" + P)
        with zipfile.ZipFile(f"/tmp/w/{name or 'ohne'}.docx", "w") as z:
            for n in leer.namelist():
                z.writestr(n, x if n == "word/document.xml" else leer.read(n))
        return f"/tmp/w/{name or 'ohne'}.docx"

    schoen = W.replace(' "', " „").replace('!"', "!“")
    D = [tippe("Anna Berger", schoen), tippe("Ben Zirner", schoen.replace("Igel", "Iegl").replace("8 Uhr", "8  Uhr"))]
    with zipfile.ZipFile("/tmp/w/word.zip", "w") as z:
        z.write(D[0], "Anna Berger_1_assignsubmission_file/In Word.docx")
        z.write(D[1], "Ben Zirner_2_assignsubmission_file/In Word.docx")
        z.write(D[0], "Cem Aydin_3_assignsubmission_file/In Word.docx")
    g.goto(U + "tipptest.html#auswerten")
    g.wait_for_timeout(200)
    g.set_input_files(".lk-datei input", "/tmp/w/word.zip")
    g.wait_for_timeout(400)
    pruef("Word: Vorlage fehlt noch", "Word-Dateien fehlt die Vorlage" in g.inner_text("#inhalt"), True)
    g.set_input_files(".lk-datei input", "/tmp/w/test-word.json")
    g.wait_for_timeout(400)
    Z = [r.split("\t") for r in g.inner_text("tbody").strip().split("\n")]
    pruef("Word: Namen", [z[0] for z in Z], ["Cem Aydin", "Anna Berger", "Ben Zirner"])
    pruef("Word: Fehler", [z[4] for z in Z], ["0", "0", "2"])
    pruef("Word: fremder Name fällt auf", "Anna Berger" in Z[0][6], True)
    pruef("Keine Programmfehler", er, [])
    b.close()

print("\nAlles in Ordnung" if not FEHLER else f"\n{len(FEHLER)} Fehler: {FEHLER}")
