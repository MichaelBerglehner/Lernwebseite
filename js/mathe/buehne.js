/* Rahmen für Mathematik in Klasse 8 II/III: Auf dem Schulfest entsteht eine Bühne. Neben den Sprechblasen stehen Dinge von
   der Bühnentechnik statt der Crew aus Klasse 5. */
{
  const B = "bilder/mathe/buehne/";
  const [funk, licht, richtig, plan, konfetti] = ["funk", "licht", "richtig", "plan", "konfetti"].map(
    n => `${B}${n}.svg`,
  );
  MZ.figur.tausch[8] = {
    funk,
    licht,
    alba: richtig,
    "alba-jubelt": konfetti,
    deka: funk,
    "deka-jubelt": konfetti,
    "deka-schreibt": plan,
    "ham-denkt": plan,
    "ham-jubelt": konfetti,
    "ham-ups": funk,
  };
}
