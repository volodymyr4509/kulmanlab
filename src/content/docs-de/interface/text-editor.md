---
title: Texteditor — Rich- und Simple-Modus in KulmanLab CAD
description: Der KulmanLab CAD-Texteditor hat zwei Modi — rich (zeichenweise Formatierung, mehrzeilig, Zeilenumbruch für Text und Multileader) und simple (einheitlicher Stil, einzeilig für Bemaßungselemente). Ein mode chip in der Kopfzeile zeigt den aktiven Modus an.
keywords: [CAD Texteditor, MTEXT, Fett Kursiv CAD, Textformatierung CAD, mehrzeiliger Text CAD, Zeilenumbruch CAD, rich Texteditor, simple Texteditor, Bemaßungstexteditor, eigene Schriftart CAD, TTF hochladen CAD, kulmanlab]
group: interface
order: 6
---

# Texteditor

Der Texteditor öffnet sich, wenn Sie eine bearbeitbare Entität platzieren oder doppelklicken. Ein kleiner **mode chip** in der Kopfzeile — **rich** (Akzentfarbe) oder **simple** (gedämpft) — zeigt an, welcher Modus für die aktuelle Entität aktiv ist.

## Editor-Modi

### Rich mode

Verwendet von: **Text** (MTEXT-Beschriftungen) und **Multileader**-Annotationen.

| Feature | Verhalten |
|---------|-----------|
| Bold / Italic / Underline / Strikethrough / Tiefgestellt / Hochgestellt | Zeichenweise (gilt für Auswahl oder gesamte Entität wenn keine Auswahl) |
| Font und Height | Zeichenweise Überschreibung oder Entitätsstandard |
| Alignment (Left / Center / Right / Justify) | **Nur Text** — nicht verfügbar für Multileader |
| `Enter` | Fügt einen harten Zeilenumbruch ein |
| `Shift+←/→` | Erweitert oder verkleinert eine Textauswahl |
| `Home` / `End` | Zum Anfang / Ende der aktuellen harten Zeile springen |
| Zeilenumbruch | Unterstützt über Referenzbreite-Griffpunkte |

### Simple mode

Verwendet von: **Dimension Linear**, **Dimension Aligned**, **Dimension Angular**, **Dimension Radius**, **Dimension Diameter** und von Blockattributen. Die folgende Tabelle beschreibt Bemaßungen; ein Blockattribut bietet nur das Höhenfeld.

Der Editor ist mit der aktuellen Bemaßungsbeschriftung vorbelegt, sodass Sie den Cursor positionieren und den Wert direkt bearbeiten können.

| Feature | Verhalten |
|---------|-----------|
| Bold / Italic / Underline / Strikethrough / Font / Height | Verfügbar — gilt für die **gesamte** Beschriftung auf einmal |
| Zeichenweise Formatierung | Nicht unterstützt |
| `Enter` | **Übernimmt** den Wert und schließt den Editor (kein Zeilenumbruch) |
| Mehrzeilig | Nicht unterstützt |
| Zeilenumbruch | Nicht unterstützt |

## Den Editor öffnen

| Aktion | Ergebnis |
|--------|----------|
| `text`-Befehl → Position klicken | Erstellt eine neue Text-Entität und öffnet den Editor (**rich**) |
| Auf eine vorhandene **Text**-Entität doppelklicken | Öffnet den Editor im **rich** mode erneut |
| Auf einen vorhandenen **Multileader** doppelklicken | Öffnet den Editor im **rich** mode |
| Auf eine **Bemaßungs**-Entität doppelklicken | Öffnet den Editor im **simple** mode |
| Doppelklick auf eine **Blockreferenz** | Bearbeitet das Attribut unter dem Cursor im Modus **simple**, einzeilig — Enter beendet; der Wert ändert sich nur für diese Referenz. Die Werkzeugleiste hat nur das Höhenfeld |
| `Escape` im Editor | Schließt den Editor und behält alle Änderungen bei |
| Schaltfläche **✕** oder ein Klick auf die Zeichenfläche außerhalb des Textes (bei einer Bemaßung jeder Klick auf die Zeichenfläche) | Schließt den Editor und behält alle Änderungen bei |

## Werkzeugleiste

Die Werkzeugleiste schwebt über dem Begrenzungsrahmen des Textes und bleibt beim Verschieben oder Zoomen an der Entität verankert. Die Tastenkombinationen unten verwenden **Strg** unter Windows/Linux und **Cmd** auf dem Mac — der Tooltip jeder Schaltfläche zeigt die richtige Taste für Ihre Plattform.

### Fett · Kursiv · Unterstrichen · Durchgestrichen

| Schaltfläche | Kürzel | Funktion |
|--------------|--------|----------|
| **B** | `Strg+B` / `Cmd+B` | Fett umschalten |
| *I* | `Strg+I` / `Cmd+I` | Kursiv umschalten |
| <u>U</u> | `Strg+U` / `Cmd+U` | Unterstrichen umschalten |
| ~~S~~ | `Strg+Umschalt+X` / `Cmd+Umschalt+X` | Durchgestrichen umschalten |
| Tiefgestellt | `Strg+,` / `Cmd+,` | Tiefstellung umschalten (nur Modus **rich**) |
| Hochgestellt | `Strg+.` / `Cmd+.` | Hochstellung umschalten (nur Modus **rich**) |

Tief- und Hochstellung schließen sich gegenseitig aus: Das Einschalten der einen schaltet die andere aus.

**Wie das Umschalten angewendet wird:**

- **Mit einer Textauswahl** — der Stil wird nur auf die ausgewählten Zeichen angewendet.
- **Keine Auswahl, Cursor in vorhandenem Text** — schaltet den Stil für die gesamte Entität um (alle Segmente).
- **Leerer Text oder neue Entität** — der Stil wird im leeren Segment gespeichert und auf alle Zeichen angewendet, die ab diesem Punkt eingegeben werden.

Die Schaltfläche erscheint hervorgehoben (aktiv), wenn jedes Zeichen in der aktuellen Auswahl — oder das Zeichen unmittelbar links vom Cursor — diesen Stil gesetzt hat.

### Schriftart

Das Dropdown gruppiert die verfügbaren Schriftarten in **Default** (die integrierte Sans-Serif-Schriftart), **User** (Ihre eigenen hochgeladenen Schriftarten, sofern vorhanden), **Free** (eine Auswahl gebündelter Google Fonts) und **System** (gängige Betriebssystem-Schriftarten wie Helvetica, Times New Roman, Georgia, Courier New, Arial, Verdana, Tahoma, Trebuchet MS, Lucida Console und Impact).

- **Mit einer Auswahl** — überschreibt die Schriftart nur für die ausgewählten Zeichen.
- **Keine Auswahl** — wendet die Schriftart auf die gesamte Entität an.

Das Dropdown zeigt die Schriftart des Zeichens links vom Cursor an, wenn keine Auswahl vorhanden ist.

Nicht auf die integrierte Liste beschränkt — klicken Sie auf die Schaltfläche **Font Manager** in der Werkzeugleiste, um eine eigene `.ttf`-Datei hochzuladen und sie der Gruppe **User** hinzuzufügen. Siehe [Font Manager](../../commands/font-manager/) für Details.

### Höhe

Das Zahlenfeld legt die **Versalhöhe** (Höhe eines Großbuchstabens) in Zeichnungseinheiten fest.

- **Mit einer Auswahl** — überschreibt die Höhe für die ausgewählten Zeichen, unabhängig von der Basishöhe der Entität.
- **Keine Auswahl** — ändert die Basishöhe der Entität (gilt für alle Zeichen ohne individuelle Höhenüberschreibung).

Das Feld zeigt die Höhe des Zeichens links vom Cursor an. Es ist leer, wenn die ausgewählten Zeichen unterschiedliche Höhen haben. Werte unter `0.01` werden abgelehnt.

### Ausrichtung

Vier Schaltflächen — **Align Left** (`Strg+Umschalt+L` / `Cmd+Umschalt+L`), **Align Center** (`Strg+Umschalt+E` / `Cmd+Umschalt+E`), **Align Right** (`Strg+Umschalt+R` / `Cmd+Umschalt+R`), **Justify** (`Strg+Umschalt+J` / `Cmd+Umschalt+J`) — legen die Absatzausrichtung fest. Nur für **Text**-Entitäten verfügbar; Multileader und Bemaßungsbeschriftungen zeigen diese Schaltflächen nicht.

- Ein Klick richtet jede Zeile innerhalb des vorhandenen Begrenzungsrahmens der Entität neu aus — der Einfügepunkt wird nicht verschoben und der Rahmen nicht in der Größe verändert.
- Ein Klick auf die bereits aktive Schaltfläche hebt die Überschreibung auf und fällt zurück auf die Spalte, die durch den Attachment Point der Entität vorgegeben ist.
- **Justify** streckt die Wortzwischenräume, sodass jede Zeile die volle Zeilenbreite ausfüllt.

## Cursor und Navigation

| Taste | Aktion |
|-------|--------|
| `←` / `→` | Cursor ein Zeichen nach links oder rechts bewegen |
| `Home` | Zum Anfang der aktuellen harten Zeile springen |
| `End` | Zum Ende der aktuellen harten Zeile springen |
| `Shift` + `←` / `→` | Auswahl erweitern oder verkleinern |
| Klick, `Shift`+Klick oder Ziehen im Text | Cursor setzen oder markieren (nicht bei Bemaßungen) |
| Doppelklick auf ein Wort | Das Wort markieren (nicht bei Bemaßungen) |
| `Backspace` | Zeichen links löschen (oder die Auswahl) |
| `Delete` | Zeichen rechts löschen (oder die Auswahl) |
| `Enter` | Zeilenumbruch einfügen |
| `Escape` | Editor schließen |

Die Cursorhöhe passt sich automatisch an die Versalhöhe des angrenzenden Zeichens an, einschließlich der kleineren Größe für tiefgestellten und hochgestellten Text.

## Kopieren, ausschneiden und einfügen

| Taste | Aktion |
|-------|--------|
| `Ctrl+A` / `Cmd+A` | Gesamten Text im aktiven Editor auswählen |
| `Ctrl+C` / `Cmd+C` | Ausgewählten Text kopieren |
| `Ctrl+X` / `Cmd+X` | Ausgewählten Text ausschneiden |
| `Ctrl+V` / `Cmd+V` | Am Cursor einfügen |

Kopieren und Ausschneiden erfordern eine aktive Textauswahl. Eingefügter Text ist immer unformatiert — er übernimmt die Formatierung (Fett, Kursiv, Schriftart, Höhe), die bereits am Cursor vorhanden ist, anstatt die Formatierung beizubehalten, die er beim Kopieren hatte.

Im **Rich mode** bleiben Zeilenumbrüche im eingefügten Text erhalten. Im **Simple mode** werden Zeilenumbrüche entfernt, da Bemaßungsbeschriftungen einzeilig sind.

## Zeilenumbruch

Wenn eine Text-Entität eine **Referenzbreite** festgelegt hat, werden lange Zeilen an Wortgrenzen weich umgebrochen, um in diese Breite zu passen.

Um die Referenzbreite festzulegen oder zu ändern, während die Entität ausgewählt ist, ziehen Sie die **Größenänderungs-Griffpunkte** — die schmalen Rechtecke an den linken und rechten Kanten des gestrichelten Begrenzungsrahmens. Eine Mehrfachführungslinie hat den Griffpunkt nur auf der Seite, die dem Textbeginn gegenüberliegt. Der Inhalt wird beim Ziehen neu angeordnet.

Das Setzen der Referenzbreite auf null (Griffpunkte zusammenziehen oder im Eigenschaftenpanel `0` für **Referenzbreite** — bei einer Mehrfachführungslinie **Textbreite** — eingeben) entfernt den Zeilenumbruch und lässt Zeilen frei wachsen.

## Mehrzeiliger Text

Drücken Sie `Enter`, um einen harten Zeilenumbruch einzufügen. Jede harte Zeile ist unabhängig — `Home` und `End` navigieren nur innerhalb der aktuellen harten Zeile.

Harte Zeilenumbrüche und zeichenweise Formatierung werden im MTEXT-Format gespeichert und überleben einen vollständigen DXF-Durchlauf.

## DXF-Kompatibilität

Textbeschriftungen werden als **MTEXT** gespeichert. Fett und Kursiv verwenden `\f`, Unterstreichen `\L`/`\l`, Durchstreichen `\K`/`\k`, Tief- und Hochstellung `\S`-Stapel und zeichenweise Höhen `\H`. Referenzbreite, Zeilenabstand, Absatzausrichtung, Drehung und Anheftung werden ebenfalls rundgeführt. Ein Textrahmen wird mit dem MTEXT-Rahmenflag und einem Randmaßstab exportiert. Siehe auch [Textstil](../../commands/text-style/) und [Schriftartenmanager](../../commands/font-manager/).
