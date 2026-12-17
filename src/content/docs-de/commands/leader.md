---
title: Leader — Mehrfachführungslinie mit Pfeilspitze und Text zeichnen
description: "Der Befehl Leader zeichnet eine Mehrfachführungslinie mit Pfeilspitze, Knick und Text. Neue Führungslinien verwenden den aktuellen Führungsstil und werden in DXF gespeichert."
keywords: [CAD leader Befehl, Mehrfachführungslinie Anmerkung, Führungslinie CAD, Pfeil Beschriftung Anmerkung, Knick Führungslinie, Textausrichtung CAD, kulmanlab]
group: markup
order: 1
---

# Leader

Der Befehl `Führungslinie` zeichnet eine Mehrfachführungslinien-Anmerkung in vier Schritten: eine Pfeilspitze, die ein Merkmal berührt, eine Führungslinie, die sich an einem Knickpunkt biegt, einen Textanker und eine getippte Beschriftung. Die Beschriftung wird im Texteditor eingegeben.

## Aufbau einer Mehrfachführungslinie

```
  ◄── Pfeilspitze  (Schritt 2 — berührt das Merkmal)
      \
       \  Führungslinie
        \
         ●──── Knickpunkt (Schritt 3) ──── Textanker (Schritt 4)
                                           Beschriftungstext  (Schritt 5)
```

- **Pfeilspitze** — das spitze Ende, das am zu bemaßenden Merkmal platziert wird.
- **Knickpunkt** — der Ellbogen, an dem sich die Führungslinie zum Text hin biegt.
- **Textanker** — wo die Beschriftung positioniert wird. Text wird automatisch links oder rechts ausgerichtet.

## Eine Führungslinie zeichnen

1. Geben Sie `Führungslinie` im Terminal ein oder klicken Sie auf die Schaltfläche **Leader** in der Symbolleiste.
2. **Klicken Sie auf die Pfeilspitze** oder geben Sie `X,Y` ein und drücken Sie **Enter** für eine genaue Koordinate.
3. **Klicken Sie auf den Knickpunkt** — den Bogen in der Führungslinie. Die Winkelsperre gilt (der mit **ANGL** eingestellte Schritt, standardmäßig 45°); geben Sie eine Länge ein und drücken Sie **Enter** für präzise Platzierung. Oder geben Sie `X,Y` für eine absolute Koordinate ein.
4. **Klicken Sie auf die Textposition** — wo die Beschriftung verankert wird. Dieselben Optionen gelten: klicken, Winkelsperre + Länge oder `X,Y`.
5. **Geben Sie die Beschriftung** im Texteditor ein, der sich an der Textposition öffnet. Drücken Sie **Escape**, um sie zu übernehmen und den Editor zu schließen.

## Koordinateneingabe (alle Punktphasen)

Bei jedem Punktauswahlschritt (Spitze, Knick, Textposition) können Sie anstelle eines Klicks eine genaue Koordinate eingeben:

1. Geben Sie den X-Wert ein (Ziffern, `.` oder `-`).
2. Drücken Sie `,` — das Terminal zeigt `[X], [Y{cursor}]` und bestätigt, dass X gesperrt ist.
3. Geben Sie den Y-Wert ein.
4. Drücken Sie **Enter** zum Platzieren des Punktes.

## Winkelsperre (Schritte 3 und 4)

Nach jedem platzierten Punkt rastet der Befehl auf den Winkelraster-Schritt (standardmäßig 45°) ein, wenn der Cursor weit genug entfernt ist. Während die Sperre aktiv ist:
- Die Vorschau rastet auf die Achse ein.
- Geben Sie eine Länge ein und drücken Sie **Enter**, um den nächsten Punkt in genau diesem Abstand zu platzieren.

Winkelsperre und Koordinateneingabe schließen sich gegenseitig aus — sobald Sie eine Ziffer ohne vorheriges `,` eingeben, interpretiert der Befehl dies als Entfernung (Winkelsperre muss aktiv sein). Um stattdessen eine absolute Koordinate einzugeben, beginnen Sie mit der X-Zahl gefolgt von einem Komma.

## Textbeschriftung bearbeiten

Die Beschriftung wird im selben [Texteditor](../../interface/text-editor/) eingegeben, den auch [Text](../text/) verwendet, im **rich** mode: **Enter** fügt einen Zeilenumbruch ein, und **Escape** übernimmt die Beschriftung und schließt den Editor.

## Automatische Textausrichtung

Die Textausrichtung passt sich der Cursorposition relativ zum Knickpunkt an:

| Cursorposition | Textausrichtung |
|----------------|----------------|
| **Rechts** vom Knickpunkt | Von links nach rechts ab dem Textanker |
| **Links** vom Knickpunkt | Von rechts nach links (auf der rechten Seite verankert) |

Keine manuelle Anpassung nötig — bewegen Sie den Cursor auf die Seite, auf der Sie die Beschriftung möchten, und sie wird korrekt ausgerichtet.

## Tastaturkürzel

**Punktphasen (Spitze, Knick, Textposition)**

| Taste | Aktion |
|-------|--------|
| `0`–`9`, `.`, `-` | X-Koordinate eingeben (dann `,` um X zu sperren und Y einzugeben) |
| `,` | X bestätigen und zu Y-Eingabe wechseln |
| `0`–`9`, `.`, `-` | Entfernung aufbauen, wenn Winkelsperre aktiv |
| `Backspace` | Letztes getipptes Zeichen löschen |
| `Enter` | Getippte Koordinate oder Entfernung bestätigen |

Während der Texteditor geöffnet ist, gelten seine eigenen Tasten — siehe [Texteditor](../../interface/text-editor/).

| Taste | Aktion |
|-------|--------|
| `Escape` | Den Befehl abbrechen (Punktphasen) oder die Beschriftung übernehmen (Texteditor) |

## Eine vorhandene Führungslinie bearbeiten

**Doppelklicken** Sie auf eine platzierte Mehrfachführungslinie, um den Texteditor im **rich** mode erneut zu öffnen. Im rich mode können Sie Fett, Kursiv und zeichenweise Schriftart- oder Höhen-Überschreibungen anwenden sowie Zeilenumbrüche mit `Enter` einfügen. Drücken Sie **Escape**, um zu bestätigen und zu schließen.

Siehe [Texteditor — rich mode](../../interface/text-editor/#rich-mode) für die vollständige Referenz.

## Arme hinzufügen und entfernen

- Um einer vorhandenen Führungslinie einen zusätzlichen Pfeilspitzen-Arm hinzuzufügen: [LeaderAdd](../leader-add/)
- Um einen Arm von einer Führungslinie mit zwei oder mehr Armen zu entfernen: [LeaderRemove](../leader-remove/)

## DXF-Kompatibilität

KulmanLab liest und schreibt `MULTILEADER`-Entitäten und benannte `MLEADERSTYLE`-Datensätze. Pfeilspitzen, Arme, Anlandungsgeometrie, Text samt Formatierung, Anbindung, Drehung und Rahmen bleiben erhalten, soweit DXF sie unterstützt. Eine Führungslinie ist nicht mit einem benannten Stil verknüpft: exportierte Führungslinien verweisen auf `Standard`. Die Vorgaben für neue Führungslinien verwalten Sie mit [LeaderStyle](../leader-style/).
