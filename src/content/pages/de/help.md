---
title: Hilfe
description: Wie Sie in RAMnotes Notizen einblenden, schreiben, finden, einfärben und ablegen und was Sie tun können, wenn eine Notiz nicht gesichert wird.
updated: 2026-12-23
---

RAMnotes bewahrt kurze Notizen als Markdown-Dateien (`.md`) oder Textdateien (`.txt`) in einem Ordner Ihrer Wahl auf. Ein Kurzbefehl blendet Ihre Notizen ein. Derselbe Kurzbefehl blendet sie wieder aus.

## Erste Schritte

1. Öffnen Sie RAMnotes. Beim ersten Mal werden Sie in einem Willkommensfenster gebeten, einen Ordner für Ihre Notizen zu wählen.
2. Klicken Sie auf **Notizordner wählen …** und wählen Sie einen Ordner aus. Um einen Ordner anzulegen, klicken Sie auf **Neuer Ordner**. Danach öffnet sich die Notizliste.

   <picture>
     <source srcset="/images/welcome-dark.webp" media="(prefers-color-scheme: dark)">
     <img data-window src="/images/welcome-light.webp" width="480" height="350" alt="Das Fenster „Willkommen bei RAMnotes“. Es fordert Sie auf, einen neuen oder vorhandenen Ordner für Ihre Notizen zu wählen, und hat zwei Tasten: „RAMnotes beenden“ und „Notizordner wählen“.">
   </picture>

3. Drücken Sie <kbd>⌘N</kbd>, um eine Notiz zu erstellen. Jede Notiz öffnet sich in einem eigenen Fenster.
4. Geben Sie Ihren Text ein. RAMnotes sichert ihn automatisch.
5. Drücken Sie <kbd>Esc</kbd>, um Ihre Notizen auszublenden.

Neue Notizen sind standardmäßig Markdown-Dateien (ab Version 1.2.0). Eine leere Notiz bleibt im Ordner, bis Sie sie löschen.

Um alle Befehle zu sehen, drücken Sie in einem beliebigen RAMnotes-Fenster <kbd>⇧⌘?</kbd>.

## Notizen ein- und ausblenden

Drücken Sie in einer beliebigen App <kbd>⌃#</kbd> (Control und Raute, auf US-Tastaturen <kbd>⌃\\</kbd>), um Ihre geöffneten Notizen einzublenden. Drücken Sie den Kurzbefehl noch einmal, um sie auszublenden. Eine ausgeblendete Notiz bleibt geöffnet, und ihre Datei ändert sich nicht.

Sobald Ihre Notizen erscheinen, können Sie in der zuletzt verwendeten Notiz sofort schreiben. Wenn keine Notiz geöffnet ist, zeigt RAMnotes die Notizliste.

Um Ihre Notizen zusammen mit der Notizliste einzublenden, drücken Sie <kbd>⌃⌘#</kbd>.

Um die Notizliste zu öffnen, drücken Sie in RAMnotes <kbd>⌘L</kbd>. Drücken Sie den Kurzbefehl in der Notizliste noch einmal, um sie auszublenden.

Sie können Ihre Notizen auch mit <kbd>Esc</kbd> ausblenden. Ist ein Menü oder ein Dialogfenster geöffnet, schließt das erste <kbd>Esc</kbd> nur dieses.

### Notizen automatisch ausblenden

Wenn Sie drei Minuten lang eine andere App verwenden, werden Ihre Notizen ausgeblendet. Um die Dauer zu ändern, öffnen Sie **Einstellungen → Fenster** und verwenden **Notizen bei Inaktivität ausblenden**. Wenn Ihre Notizen eingeblendet bleiben sollen, wählen Sie **Nie**.

### Symbole im Dock und in der Menüleiste

RAMnotes hat ein Symbol im Dock und eines in der Menüleiste (ab Version 1.3.0).

- Klicken Sie auf das Symbol im Dock, um Ihre Notizen einzublenden.
- Klicken Sie auf das Symbol in der Menüleiste, um ein Menü zu öffnen. Dort können Sie eine Notiz erstellen, Ihre Notizen oder die Notizliste einblenden, die Einstellungen öffnen oder RAMnotes beenden.

Um ein Symbol auszublenden, öffnen Sie **Einstellungen → Allgemein** und deaktivieren **Symbol im Dock anzeigen** oder **Symbol in der Menüleiste anzeigen**. Sie können beide Symbole ausblenden. Ihre Kurzbefehle funktionieren weiterhin. Sie können auch RAMnotes noch einmal öffnen, um Ihre Notizen einzublenden.

### In der Menüleiste scrollen

Sie können Ihre Notizen einblenden, indem Sie in der Menüleiste scrollen. Die Menüleiste ist der schmale Streifen am oberen Bildschirmrand. Diese Geste ist standardmäßig ausgeschaltet.

1. Öffnen Sie **Einstellungen → Fenster** und suchen Sie den Abschnitt **Gesten in der Menüleiste**.
2. Schalten Sie **Vertikales Scrollen in der Menüleiste zeigt Notizen** ein. Bewegen Sie dann den Zeiger auf die Menüleiste und scrollen Sie nach oben oder unten, um Ihre Notizen einzublenden.
3. Wenn Sie auch die Notizliste sehen möchten, schalten Sie **Horizontales Scrollen in der Menüleiste zeigt Notizen und die Notizliste** ein. Scrollen Sie dann nach links oder rechts.

Scrollen Sie noch einmal, um Ihre Notizen auszublenden. Die Geste funktioniert mit einem Trackpad oder einer Maus mit präzisem Scrollen. Wenn die Geste nicht funktioniert, lesen Sie die Statusmeldung unter den Optionen.

## Notizen schreiben

RAMnotes zeigt genau den Text, den Sie eingeben. In einer Markdown-Notiz sehen Sie das `#` vor einer Überschrift und die Sternchen um `**bold**`. Um den Text formatiert zu sehen, öffnen Sie dieselbe Datei in einem Markdown-Betrachter.

Die macOS-Befehle für Rechtschreibung, Grammatik und Dienste funktionieren auch in RAMnotes.

Jede Notiz hat ihre eigene Schriftgröße. Mit <kbd>⌘+</kbd> wird der Text größer, mit <kbd>⌘−</kbd> kleiner. Mit <kbd>⌘0</kbd> stellen Sie die Standardgröße wieder ein. RAMnotes speichert die Schriftgröße auf diesem Mac und ändert die Datei nicht.

### Links

RAMnotes erkennt Web- und E-Mail-Links in Ihrem Text. So öffnen Sie einen Link:

1. Halten Sie <kbd>⌘</kbd> gedrückt und bewegen Sie den Zeiger auf den Link. Der Link wird unterstrichen.
2. Klicken Sie auf den Link.

Sie können auch die Einfügemarke in einen Link setzen und <kbd>⌥⌘Zeilenschalter</kbd> drücken.

Wenn Sie formatierten Text einsetzen oder in eine Notiz ziehen, behält RAMnotes die Wörter und die Links, aber nicht die Formatierung. Aus einem Link auf den Wörtern „release notes“ wird zum Beispiel `[release notes](https://example.com)`. Das funktioniert in Markdown- und Textnotizen gleich.

RAMnotes liest Ihre Zwischenablage nur, wenn Sie etwas einsetzen.

### Notizfenster schließen

Drücken Sie <kbd>⌘W</kbd> oder klicken Sie auf die Taste zum Schließen. RAMnotes sichert Ihre letzten Änderungen, bevor sich das Fenster schließt. Die Notiz bleibt in der Notizliste. Um sie wieder zu öffnen, wählen Sie sie in der Liste aus und drücken den <kbd>Zeilenschalter</kbd>.

## Notizen finden

1. Drücken Sie <kbd>⇧⌘F</kbd>. Die Notizliste öffnet sich, und die Einfügemarke steht im Suchfeld.
2. Geben Sie ein oder mehrere Wörter ein.
3. Wählen Sie mit <kbd>↑</kbd> oder <kbd>↓</kbd> ein Ergebnis aus.
4. Drücken Sie den <kbd>Zeilenschalter</kbd>, um die Notiz zu öffnen.

So funktioniert die Suche:

- RAMnotes durchsucht Dateinamen und Notiztexte.
- Groß- und Kleinschreibung spielt keine Rolle.
- Wenn Sie zwei oder mehr Wörter eingeben, findet RAMnotes nur Notizen, die alle diese Wörter enthalten.
- Jedes Ergebnis zeigt einen Ausschnitt mit der Fundstelle.
- Die zuletzt bearbeiteten Notizen stehen oben. Ist das Suchfeld leer, zeigt die Liste alle Notizen.

Um in der geöffneten Notiz zu suchen, drücken Sie <kbd>⌘F</kbd>.

## Notizen einfärben

Eine Tönung gibt einer Notiz eine helle Hintergrundfarbe. So erkennen Sie Ihre Notizen schnell wieder. Verwenden Sie zum Beispiel Grün für alle Notizen zu Projekt A und Blau für alle Lernnotizen.

Um eine Tönung festzulegen, klicken Sie im Notizfenster auf die Taste mit der Farbpalette. Sie können auch **Darstellung → Hintergrundtönung** wählen. Zur Auswahl stehen **Keine Farbe**, **Grau**, **Blau**, **Grün**, **Gelb**, **Rot** und **Lila**.

In der Notizliste zeigt ein kleiner farbiger Punkt die Tönung jeder Notiz. RAMnotes speichert die Tönungen auf diesem Mac. Eine Tönung ändert die Datei nicht, und eine Kopie der Datei enthält die Tönung nicht.

## Wo Ihre Notizen liegen

### Der Standardordner

RAMnotes legt neue Notizen im Standardordner ab. Diesen Ordner wählen Sie, wenn Sie RAMnotes zum ersten Mal öffnen. Um ihn im Finder zu öffnen, wählen Sie **Ablage → Notizordner im Finder zeigen**.

So verwenden Sie einen anderen Ordner:

1. Öffnen Sie **Einstellungen → Allgemein**.
2. Klicken Sie auf **Standardordner wählen …** und wählen Sie einen Ordner aus.
3. Wenn Ihre Notizen mit umziehen sollen, lassen Sie **Vorhandene Notizen an den neuen Speicherort bewegen** aktiviert. Wenn sie im alten Ordner bleiben sollen, deaktivieren Sie die Option.
4. Falls macOS danach fragt, erlauben Sie RAMnotes den Zugriff auf den Ordner.

Notizen, die Sie aus anderen Ordnern hinzugefügt haben, bewegt RAMnotes nicht.

RAMnotes liest die `.md`- und `.txt`-Dateien, die direkt im Standardordner liegen. Unterordner liest es nicht. Eine Notizdatei darf höchstens 20 MB groß sein.

### Dateiformat wählen

1. Öffnen Sie **Einstellungen → Allgemein**.
2. Wählen Sie bei **Standardformat für neue Dateien** die Option **Markdown-Format (.md)** für `.md`-Dateien oder **Textdatei (.txt)** für `.txt`-Dateien.

RAMnotes verwendet dieses Format für jede neue Notiz. Öffnen und bearbeiten können Sie jederzeit beide Formate. Beide verwenden UTF-8-Text.

Enthält der Standardordner Notizen im anderen Format, fragt RAMnotes, ob Sie sie konvertieren möchten. Wenn Sie zustimmen, ändert sich die Endung jeder Datei. Wenn Sie ablehnen, bleiben die Dateien, wie sie sind. Der Text Ihrer Notizen ändert sich nicht.

Notizen in Unterordnern oder anderen Ordnern konvertiert RAMnotes nicht. Gibt es schon eine Datei mit dem neuen Namen, ändert RAMnotes keine der beiden Dateien.

### Mit iCloud Drive oder einem anderen Clouddienst synchronisieren

Wenn Sie ein Backup Ihrer Notizen haben und sie synchronisieren möchten, wählen Sie einen Standardordner in iCloud Drive, Dropbox, Google Drive oder einem ähnlichen Dienst. Dieser Dienst synchronisiert die Dateien. RAMnotes sendet Ihre Notizen nicht an einen Server.

### Dateien aus anderen Ordnern hinzufügen

Eine Notiz kann in jedem Ordner liegen, zum Beispiel in einem Projektordner. Um `.md`- oder `.txt`-Dateien hinzuzufügen, die Sie schon haben, wählen Sie **Ablage → Vorhandene Dateien hinzufügen …**. RAMnotes lässt jede Datei in ihrem Ordner.

### Notiz in einen anderen Ordner bewegen

1. Klicken Sie in der Notizliste bei gedrückter Control-Taste auf die Notiz und wählen Sie **Bewegen nach …**.
2. Wählen Sie einen Ordner. Sie können auch den Dateinamen ändern.
3. Klicken Sie auf **Bewegen**.

Um eine Notiz in den Standardordner zurückzubewegen, gehen Sie genauso vor und wählen den Standardordner.

### Notiz im Standardordner umbenennen

1. Klicken Sie in der Notizliste auf den Ordnernamen unter der Notiz. Das Fenster **Speicherort der Notiz** öffnet sich.
2. Geben Sie einen neuen Dateinamen ein.
3. Klicken Sie auf **Sichern**.

Sie können eine Notizdatei auch im Finder bewegen oder umbenennen. RAMnotes aktualisiert die Liste, sobald es die Änderung erkennt.

### Notizdatei finden oder kopieren

Um eine Notizdatei im Finder zu sehen, klicken Sie in der Liste bei gedrückter Control-Taste auf die Notiz und wählen **Im Finder zeigen**.

Um eine Kopie einer Notiz aus einem anderen Ordner zu sichern, klicken Sie auf den Ordnernamen unter der Notiz. Klicken Sie dann auf **Kopie sichern …**.

### RAMnotes auf einem anderen Mac verwenden

Wählen Sie auf dem neuen Mac im Willkommensfenster Ihren vorhandenen Notizordner. Zugriffsrechte für Ordner gelten immer nur für einen Mac. Deshalb müssen Sie den Ordner auf jedem Mac wählen.

## Notizen löschen

1. Klicken Sie im Notizfenster auf **In den Papierkorb legen** oder drücken Sie <kbd>⌘⌫</kbd>. RAMnotes fragt nach, ob Sie die Notiz in den Papierkorb legen möchten.
2. Klicken Sie auf **In den Papierkorb legen**. RAMnotes legt die Datei in den Papierkorb von macOS.

Um die Notiz zurückzuholen, öffnen Sie den Papierkorb im Finder. Klicken Sie bei gedrückter Control-Taste auf die Datei und wählen Sie **Zurücklegen**. Erscheint die Notiz nicht in der Notizliste, wählen Sie **Ablage → Vorhandene Dateien hinzufügen …** und dann die Datei.

## Wenn eine Notiz nicht gesichert wird

Wenn RAMnotes eine Notiz nicht sichern kann, erscheint im Notizfenster eine Warnung. **Schließen Sie das Fenster nicht.** Versuchen Sie eine dieser Möglichkeiten:

- Klicken Sie auf **Exportieren**, um den Text in einer anderen Datei zu sichern.
- Verwenden Sie eine der anderen Tasten in der Warnung, zum Beispiel **Kopie sichern …**, **Datei suchen …** oder **Dateizugriff wiederherstellen …**. RAMnotes zeigt nur die Tasten, die bei dieser Notiz helfen können.

Wenn es möglich ist, bewahrt RAMnotes auch eine Wiederherstellungskopie Ihres Textes auf. Schließen Sie das Fenster erst, wenn die Warnung verschwunden ist oder Sie den Text exportiert haben.

Gehört ungesicherter Text zu keiner Notiz mehr, wird er unten in der Notizliste angezeigt. Klicken Sie auf die Zeile, um den Text zu öffnen. Exportieren oder verwerfen Sie ihn dann.

### Wenn sich die Datei außerhalb von RAMnotes ändert

Eine andere App kann eine Datei ändern oder löschen, während Ihre Änderungen noch nicht gesichert sind. In diesem Fall sichert RAMnotes Ihren Text als eigene Wiederherstellungsnotiz. Um beide Notizen zu öffnen, verwenden Sie im Notizfenster **Original öffnen** und **Wiederherstellung öffnen**. Lesen Sie beide, bevor Sie eine löschen.

Ist iCloud Drive oder ein Laufwerk nicht verfügbar, warten Sie, bis es wieder verfügbar ist. Öffnen Sie die Notiz dann noch einmal.

## Einstellungen

Drücken Sie <kbd>⌘,</kbd>, um die Einstellungen zu öffnen.

- **Allgemein.** Wählen Sie den Ordner und das Dateiformat für neue Notizen. Blenden Sie die Symbole im Dock und in der Menüleiste ein oder aus. Schalten Sie **Bei der Anmeldung starten** ein, damit RAMnotes startet, wenn Sie sich anmelden.
- **Fenster.** Legen Sie fest, wann Ihre Notizen ausgeblendet werden. Stellen Sie die globalen Kurzbefehle und die Gesten in der Menüleiste ein. Schalten Sie **Notizfenster im Vordergrund halten** ein, damit Ihre Notizen über anderen Fenstern bleiben.
- **Erscheinungsbild.** Wählen Sie Schriftfamilie, Schriftstärke, Schriftgröße und Zeilenabstand. Wählen Sie als Farbschema „System“, „Hell“ oder „Dunkel“.
- **Kurzbefehle.** Ändern Sie die Tastaturkurzbefehle für die Befehle in RAMnotes.
- **Über.** Hier sehen Sie die Version. Wenn Sie RAMnotes von GitHub installiert haben, finden Sie hier auch Updates.

Ist **Bei der Anmeldung starten** eingeschaltet, startet RAMnotes im Hintergrund und öffnet keine Fenster. Mit Ihrem Kurzbefehl blenden Sie Ihre geöffneten Notizen ein.

## Tastaturkurzbefehle

Die mit „Ja“ gekennzeichneten Kurzbefehle können Sie ändern. Die ersten beiden ändern Sie unter **Einstellungen → Fenster**, die übrigen unter **Einstellungen → Kurzbefehle**.

| Aktion                                      | Kurzbefehl                       | Änderbar |
| ------------------------------------------- | -------------------------------- | -------- |
| Notizen ein- oder ausblenden                | <kbd>⌃#</kbd>                    | Ja       |
| Notizen und Notizliste ein- oder ausblenden | <kbd>⌃⌘#</kbd>                   | Ja       |
| Notizliste ein- oder ausblenden             | <kbd>⌘L</kbd>                    | Ja       |
| Nächste Notiz                               | <kbd>⇧⌘Ü</kbd>                   | Ja       |
| Vorherige Notiz                             | <kbd>⌘Ü</kbd>                    | Ja       |
| Notiz in den Papierkorb legen               | <kbd>⌘⌫</kbd>                    | Ja       |
| Neue Notiz                                  | <kbd>⌘N</kbd>                    |          |
| Alle Notizen durchsuchen                    | <kbd>⇧⌘F</kbd>                   |          |
| In der geöffneten Notiz suchen              | <kbd>⌘F</kbd>                    |          |
| Link an der Einfügemarke öffnen             | <kbd>⌥⌘Zeilenschalter</kbd>      |          |
| Text vergrößern oder verkleinern            | <kbd>⌘+</kbd> / <kbd>⌘−</kbd>    | Ja       |
| Standard-Schriftgröße verwenden             | <kbd>⌘0</kbd>                    | Ja       |
| Notizen ausblenden oder Menü schließen      | <kbd>Esc</kbd>                   |          |
| Fenster schließen                           | <kbd>⌘W</kbd>                    |          |
| Nächstes oder vorheriges Fenster            | <kbd>⌘\`</kbd> / <kbd>⇧⌘\`</kbd> |          |
| Alle Befehle anzeigen                       | <kbd>⇧⌘?</kbd>                   |          |
| Einstellungen öffnen                        | <kbd>⌘,</kbd>                    |          |
| RAMnotes beenden                            | <kbd>⌘Q</kbd>                    |          |

Auf US-Tastaturen drücken Sie <kbd>⌘]</kbd> statt <kbd>⇧⌘Ü</kbd> für die nächste Notiz und <kbd>⌘[</kbd> statt <kbd>⌘Ü</kbd> für die vorherige.

Für Widerrufen, Wiederholen, Ausschneiden, Kopieren, Einsetzen und Alles auswählen gelten die üblichen macOS-Kurzbefehle.

Wenn Sie <kbd>⌥⌘Zeilenschalter</kbd> für einen anderen Befehl festlegen, öffnet dieser Kurzbefehl keine Links mehr.

## RAMnotes aktualisieren

Wenn Sie RAMnotes von GitHub installiert haben, wählen Sie **RAMnotes → Nach Updates suchen …**. Die automatische Suche schalten Sie mit **Automatisch nach Updates suchen** unter **Einstellungen → Über** ein oder aus.

### Von Version 1.2.0 oder älter aktualisieren

Wenn Sie in einer älteren Version keinen Standardordner gewählt haben, werden Sie beim ersten Öffnen von Version 1.3.0 aufgefordert, einen zu wählen. Danach bewegt RAMnotes Ihre Notizen aus dem ursprünglichen, eingebauten Ordner in den neuen. Haben Sie schon einen Ordner gewählt, ändert sich nichts.
