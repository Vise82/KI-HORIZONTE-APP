function start(){
  return `<div class="intro"><img class="landscape" src="assets/horizont.png" alt=""><div class="eyebrow">Dein Arbeitsraum</div><h1>Welchen Horizont möchtest du öffnen?</h1><p>Wähle, was dich heute beschäftigt. Du kannst bleiben, vertiefen oder den Bereich wechseln.</p></div>
    <div class="grid start-horizons">
      <a class="horizon horizon-link" href="#lernen"><div class="room">5b · Einstieg · 5c & 7c · Lernwerkstatt</div>${visual('bauen',true)}<h2>Lernen</h2><p>Ich möchte mit KI lernen und dabei selbst denken: verstehen, verbessern und üben.</p><span class="tile-action">Lernen erkunden</span></a>
      <a class="horizon horizon-link blue" href="#unterricht"><div class="room">6b · Ideenwerkstatt & 6c · Materialwerkstatt</div>${visual('werkzeug',true)}<h2>Unterricht</h2><p>Ich möchte eigenes Unterrichtsmaterial weiterentwickeln und die Verbesserung kritisch prüfen.</p><span class="tile-action">An meinem Vorhaben arbeiten</span></a>
      <a class="horizon horizon-link sand" href="#pruefen"><div class="room">5d · Prüfungen weiterdenken · 5e · Täuschungsverdacht</div>${visual('produkt',true)}<h2>Prüfen</h2><p>Ich möchte zeigen, was Lernende können, Aufgaben gestalten oder einen Verdachtsfall durchdenken.</p><span class="tile-action">Arbeitsweg wählen</span></a>
      <a class="horizon horizon-link" href="#selbstlernen"><div class="room">5aF · Offenes KI-Labor</div>${visual('karte',true)}<h2>Freiraum</h2><p>Ich möchte mit dem Begleitheft gezielt nachlesen und passende Abschnitte bearbeiten.</p><span class="tile-action">Begleitheft öffnen</span></a>
    </div>
    <div class="actions"><a class="button" href="#coaches">Zu den Coaches</a>${hasNotes()?`<a class="button secondary" href="#speicher">Mein Vorhaben wieder aufnehmen</a>`:''}</div>`;
}
