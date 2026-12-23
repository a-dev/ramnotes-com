---
title: Warum ich RAMnotes gebaut habe, eine Notiz-App für den Mac
headline: "RAM und Notizen: Warum ich eine Mac-App für Notizen auf Zeit gebaut habe"
description: Warum ich RAMnotes gebaut habe, eine kleine, schnelle Mac-App für kurzlebige Notizen, und wie ich sie in meinen KI-Projekten benutze.
published: 2026-11-11
updated: 2026-12-23
---

Alles fing mit ein paar Ideen an, die ich mir für später aufheben wollte. Dann der Klassiker: Während ich noch überlegte, in welche App sie gehören, hatte ich sie wieder vergessen. Die Ideen sind weg. Dafür gibt es jetzt RAMnotes, und das ist, finde ich, sogar die bessere Idee.

Zuerst habe ich es mit Apple Notizen versucht. Die App ist toll und schnell, aber bis ich wieder bei einer bestimmten Notiz bin, dauert es mir zu lange. Lange, wichtige Notizen, die Sie auf allen Apple-Geräten haben möchten, sind dort bestens aufgehoben. Für schnelle Wegwerfnotizen ist mir das zu viel des Guten. Alte Notizen häufen sich schnell an. Wer nicht aufräumt, findet bald kaum noch etwas, und dann sind die Notizen nicht mehr viel wert.

Dann gibt es Team-Tools wie Notion und Coda sowie Wissensdatenbanken wie Obsidian. Alles gute Apps, aber die vielen Funktionen machen sie schwerfällig. Ich wollte etwas Einfaches: Die App soll schnell sein, da sein, wenn ich sie brauche, und mit einem Klick oder einem Kurzbefehl aufgehen.

Dabei fiel mir der Arbeitsspeicher im Computer ein, der RAM (Random-Access Memory). Er ist ein Kurzzeitgedächtnis: schnell beschrieben, schnell ausgelesen. Ich habe versucht, aus dieser Idee eine App zu machen, und daraus wurde RAMnotes.

|                  | RAM in Ihrem Mac                        | RAMnotes                                                             |
| ---------------- | --------------------------------------- | -------------------------------------------------------------------- |
| Inhalt           | Was Programme gerade brauchen           | Was Sie gerade brauchen                                              |
| Tempo            | Sehr schnell beschrieben und ausgelesen | Ein Kurzbefehl zum Ein- und Ausblenden                               |
| Haltbarkeit      | Bis Sie den Mac ausschalten             | Bis Sie eine Notiz für erledigt erklären                             |
| Langzeitspeicher | Das Laufwerk                            | Apple Notizen, Obsidian oder wo Sie sonst aufheben, was bleiben soll |

Je länger ich daran gearbeitet habe, desto mehr nützliche Kniffe habe ich entdeckt. Das sind meine liebsten:

## Klein und schnell

RAMnotes ist in Swift geschrieben, der nativen Sprache für Mac-Apps. Die einzige externe Bibliothek ist Sparkle, die sich um die Updates der GitHub-Version kümmert. Die ganze App ist kleiner als 10 MB und fällt Ihrem Mac kaum zur Last, denn es geht nur um reinen Text.

RAMnotes kann zusammen mit Ihrem Mac starten[^1] und bleibt unsichtbar, bis Sie es brauchen. Drücken Sie <kbd>⌃#</kbd> (Control und Raute),[^2] und Ihre Notizen sind da. Oder nur die eine, falls Sie bloß eine offen haben. Mit <kbd>Esc</kbd> oder demselben Kurzbefehl blenden Sie sie wieder aus. Sie mögen keine Kurzbefehle? Kein Problem, scrollen Sie in der Menüleiste.[^3] Einmal scrollen, und Ihre Notizen sind da. Noch einmal, und sie sind weg. Einfacher geht es kaum.

Die Einfügemarke bleibt in der Notiz, die Sie zuletzt benutzt haben. Sie machen also genau da weiter, wo Sie aufgehört haben.

Ein paar Tasten zu kennen lohnt sich:

| Tasten                          | Was sie tun                                          |
| ------------------------------- | ---------------------------------------------------- |
| <kbd>⌃#</kbd>                   | Notizen ein- oder ausblenden                         |
| <kbd>⌃⌘#</kbd>                  | Notizen zusammen mit der Notizliste einblenden       |
| <kbd>Esc</kbd>                  | Notizen ausblenden                                   |
| <kbd>⇧⌘F</kbd>                  | Alle Notizen durchsuchen                             |
| <kbd>⌘+</kbd> und <kbd>⌘−</kbd> | Text der aktuellen Notiz vergrößern oder verkleinern |

Sie können auch ewig mit einer einzigen Notiz auskommen. Es ist Ihr Kurzzeitgedächtnis, also richten Sie es ein, wie Sie möchten. Es gibt aber gute Gründe, ein paar mehr zu haben.

## Teile und herrsche

Vor langer Zeit wurden die Klebezettel erfunden, kleine Quadrate aus buntem Papier, die man an den Monitor oder auf den Schreibtisch kleben konnte. Sich Dinge so zu merken, ist ganz natürlich, und Hollywood hat schon mehr als eine Handlung um ein Passwort gestrickt, das auf so einen Zettel gekritzelt war. Dieses Passwort ist ein Paradebeispiel für das Kurzzeitgedächtnis.[^4] Heute sind unsere Handys voller Erinnerungen. Wo sind da eigentlich unsere Klebezettel geblieben?[^5]

Mit einem Klebezettel hat man etwas im Handumdrehen direkt vor der Nase, und gutes Design ist er obendrein. An den Farben kann man die Zettel unterscheiden, und man weiß noch, wo jeder ist, weil er da bleibt, wo man ihn hingeklebt hat.

RAMnotes funktioniert genauso. Behalten Sie den normalen Hintergrund oder nehmen Sie eine von sechs hellen Tönungen, dann wissen Sie, welche Notiz welche ist, bevor Sie ein Wort gelesen haben. Projekt A kann zum Beispiel grün sein, und Ihre Lernnotizen sind blau.

<ul data-stickies>
<li data-tone="green">Projekt A<br>nach den Logogrößen fragen</li>
<li data-tone="blue">Lernen<br>Kapitel 4, Seite 112</li>
<li data-tone="yellow">Café-WLAN<br>croissant2026</li>
<li data-tone="red" data-size="large">ZAHNARZT ANRUFEN</li>
</ul>

Jede Notiz hat auch ihre eigene Schriftgröße. Mit <kbd>⌘+</kbd> oder <kbd>⌘−</kbd> lassen Sie eine Notiz flüstern oder brüllen. In den Einstellungen wählen Sie Schrift, Standardgröße und Zeilenabstand. Das dient der Barrierefreiheit, und außerdem sehen Ihre Notizen dann so aus, wie es Ihnen gefällt.

Formatieren kann man in RAMnotes nichts, und das ist Absicht. Wer formatiert, verarbeitet die Information schon, und RAMnotes ist für den Moment davor. Ich habe auch nicht vor, eine visuelle Formatierung einzubauen. Seit Version 1.2.0 ist allerdings `.md` das Standardformat, damit andere Tools dieselbe Datei öffnen können. Eine Projektnotiz können Sie zum Beispiel in Obsidian öffnen, ohne sie zu exportieren.

Wenn Ihnen `.txt` für neue Notizen lieber ist, wählen Sie unter „Einstellungen → Allgemein“ die Option „Textdatei (.txt)“.

## Behalten. Benutzen.

RAMnotes macht etwas, das für eine Notiz-App ungewöhnlich ist: Ihre Notizen dürfen an verschiedenen Orten liegen.

Beim ersten Start wählen Sie einen Standardordner, den Sie später in den Einstellungen ändern können. Für Backup und Sync nehmen Sie einen Ordner in iCloud Drive, Dropbox, Google Drive oder einem anderen Clouddienst.

Am liebsten lege ich eine Notiz aber mitten in ein KI-Projekt.[^6]

Zurzeit reden viele über Andrej Karpathys Muster für eine persönliche Wissenssammlung[^7] und über ähnliche Setups, bei denen eine KI die Notizen verwaltet. Das klappt gut mit Obsidian und anderen Tools, die 10.000 Notizen fassen und daraus einen hübschen Graphen zeichnen.

Mich nervt an all diesen Tools, wie umständlich die kleinen Dinge sind, zum Beispiel einen Gedanken aufzuschreiben oder einen Link zu sichern.

Mit RAMnotes geht das so:

<ol data-steps>
<li>Legen Sie die Notiz in Ihren Projektordner.</li>
<li>Starten oder planen Sie eine Aufgabe, die die Notiz liest und das Wichtige in Ihre Wissensdatenbank übernimmt.</li>
<li>Lassen Sie die KI die Notiz danach aktualisieren: den Text löschen, einen Bericht hineinschreiben oder was immer Sie ihr aufgetragen haben.</li>
<li>Wenn Sie RAMnotes das nächste Mal öffnen, sind die Änderungen da.</li>
</ol>

Der RAM ist für die Programme auf Ihrem Computer ein schneller Kurzzeitspeicher. RAMnotes ist dasselbe für Ihren Kopf: ein Puffer für Ihre Gedanken.[^8]

Wie RAMnotes im Vergleich mit anderen Apps abschneidet, steht in [Welche Notiz-App wofür? 12 Mac-Apps im Vergleich](/articles/mac-note-taking-apps).

[^1]: Das ist standardmäßig ausgeschaltet. Schalten Sie in den Einstellungen „Bei der Anmeldung starten“ ein. Ich empfehle es, weil es das Leben leichter macht.

[^2]: Das ist der Standardkurzbefehl (auf US-Tastaturen <kbd>⌃\\</kbd>). In den Einstellungen können Sie ihn ändern. Warum Control (⌃) und nicht die Befehlstaste (⌘)? Vor langer Zeit habe ich meine Feststelltaste auf Control umgestellt, und das ist so praktisch! Ich verstehe nicht, warum das nicht der Standard ist. Mal ehrlich, wer braucht heute noch die Feststelltaste? Umstellen können Sie sie in den Systemeinstellungen. Gern geschehen.

[^3]: Die Menüleiste ist der schmale Streifen am oberen Bildschirmrand mit App-Menüs und Bedienelementen. Die Scrollgeste ist standardmäßig ausgeschaltet. Einschalten können Sie sie unter „Einstellungen → Fenster“.

[^4]: Ich will Sie nicht dazu ermuntern, Passwörter oder Schlüssel in RAMnotes aufzubewahren, auch wenn ich es selbst manchmal für kurze Zeit mache.

[^5]: Auf dem Mac gibt es seit 1994 (System 7.5) die App „Notizzettel“ (englisch „Stickies“), und auch im heutigen macOS ist sie noch dabei. Ihr Design ist so skeuomorph, dass die Zettel aussehen, als klebten sie wirklich am Bildschirm. (Kleiner Scherz.)

[^6]: Zur Erinnerung: Verschiedene Notizen (mit verschiedenen Tönungen) können in verschiedenen Projekten liegen. Ahnen Sie, worauf ich hinauswill?

[^7]: [gist.github.com/karpathy](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)

[^8]: Meine andere Idee war, die App „BufferNotes“ zu nennen. Aber RAM ist heutzutage teuer und kostbar, da ist es gut, mehr davon zu haben. Außerdem ist ein „ram“ auf Englisch ein Widder, also ein Schaf, mit dem man sich besser nicht anlegt. 🐏
