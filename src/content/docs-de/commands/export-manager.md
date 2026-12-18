---
title: Export-Manager — Zeichnungen als DXF oder JSON auf Ihrem Computer oder in Google Drive speichern
description: "Speichern Sie die aktuelle Zeichnung als DXF oder JSON, auf Ihrem Computer oder in Ihrem eigenen Google Drive, und haken Sie an, welche Entitätstypen und Stile hineinsollen. Beide enthalten Geometrie, Text, Bemaßungen, Führungslinien, Schraffuren, Solids und Blockreferenzen sowie Layer und Linientypen."
keywords: [DXF exportieren, DXF in Google Drive speichern, in Google Drive exportieren, CAD-Datei exportieren, DXF im Browser herunterladen, DXF online speichern, JSON-CAD exportieren, KulmanLab Export, CAD-Datei herunterladen, DXF-Export, Zeichnung in Datei speichern, DXF-Download]
group: file
order: 6
---

# Export-Manager

Der Befehl `Exportmanager` speichert die aktuelle Zeichnung als **DXF** für die Kompatibilität mit anderen CAD-Werkzeugen oder als **JSON** für verlustfreie Sicherungen innerhalb von KulmanLab CAD. Sie landet als Download auf Ihrem Computer oder in einem KulmanLab-Ordner in Ihrem eigenen [Google Drive](#in-google-drive-speichern). Eine einzige Checkliste bestimmt, was in die Datei kommt.

## So exportieren Sie

1. Klicken Sie auf die Schaltfläche **Export** in der Symbolleiste (Download-Symbol) im Dateibereich, oder geben Sie `Exportmanager` im Terminal ein.
2. Das Fenster **Exportmanager** öffnet sich. Links stehen die Karten **Format** und **Speichern in**; rechts, unter **Auswahl der Inhalte**, eine Liste der Elementtypen der Zeichnung und eine Liste ihrer Stile, jede Zeile mit Kontrollkästchen und Anzahl. Eine Zeile darüber lautet zum Beispiel *12 von 12 Objekten*.
3. Wählen Sie unter **Format** **DXF** oder **JSON** und prüfen Sie daneben die Liste **Einheiten**.
4. Wählen Sie unter **Speichern in** **Dieser Computer** oder **Google Drive**.
5. Haken Sie ab, was weggelassen werden soll. Anfangs ist alles angehakt.
6. Klicken Sie auf **Export**. Das Fenster schließt sich, sobald die Datei heruntergeladen oder in Drive gespeichert ist.

Drücken Sie `Escape`, klicken Sie auf **Abbrechen** oder das ✕, oder klicken Sie außerhalb des Fensters, um es ohne Export zu schließen. Das Fenster behält seine Größe, egal welches Format oder Ziel Sie wählen. **Format** und **Speichern in** werden für das nächste Mal gemerkt; wer zum ersten Mal kommt, beginnt mit JSON und Google Drive.

## Auswählen, was exportiert wird

Die Liste **Objekt** hat eine Zeile für jeden Typ, den die Zeichnung tatsächlich enthält, aus:

Linien · Kreise · Bögen · Ellipsen · Polylinien · Splines · Punkte · Text · Radiusbemaßungen · Durchmesserbemaßungen · Winkelbemaßungen · Lineare Bemaßungen · Führungslinien · Schraffuren · Solids · Blockreferenzen

Die Liste **Stil** hat drei Zeilen: Textstile, Führungsstile und Bemaßungsstile. Wird eine abgewählt, bleiben in der Datei nur ihre eingebauten Stile, etwa `Standard`.

- **Eine Auswahl gilt für beide Formate.** Was Sie abwählen, wird weggelassen, egal ob das Format **JSON** oder **DXF** ist.
- **Das Kontrollkästchen im Kopf einer Liste** hakt die ganze Liste an oder ab.
- **Die Zahlen sind eine Momentaufnahme.** Sie entstehen beim Öffnen des Popups. Zum Auffrischen schließen und erneut öffnen.
- **Die Elementliste betrifft den Modellbereich.** Sie zählt und filtert nur Elemente im Modellbereich. Was auf einem Layout oder innerhalb einer Blockdefinition gezeichnet ist, kommt in die Datei, egal was angehakt ist.
- **Es wird nichts gelöscht.** Das Abwählen formt nur die exportierte Datei; die Zeichnung selbst bleibt unangetastet.

**Lineare Bemaßungen** umfasst lineare, ausgerichtete und fortgesetzte Bemaßungen: ein Elementtyp, erzeugt von drei verschiedenen Befehlen. Radius, Durchmesser und Winkel haben je eine eigene Zeile.

Für eine Schnittdatei nehmen Sie die Haken bei Text, den Bemaßungszeilen, Führungslinien und Schraffuren weg, und der Export als **DXF** lässt im Modellbereich nur die Schnittgeometrie übrig; siehe [eine DXF fürs Laserschneiden vorbereiten](/de/blog/prepare-dxf-for-laser-cutting/).

## Format auswählen

Der Schalter **Format** oben in der linken Spalte wählt den Dateityp für die eine Schaltfläche **Export**.

| Format | Erweiterung | Geeignet für | Einschränkungen |
|--------|-------------|--------------|-----------------|
| **JSON** *(nativ)* | `.json` | Arbeit speichern, um sie in KulmanLab CAD wieder zu öffnen | Nicht kompatibel mit anderen CAD-Werkzeugen |
| **DXF** | `.dxf` | Weitergabe an FreeCAD, LibreCAD usw. | Wie viel erhalten bleibt, hängt vom empfangenden Programm ab |

**Wann JSON verwenden:** immer wenn Sie eine vollständige Kopie Ihrer Arbeit speichern möchten. JSON ist das native Format von KulmanLab und bewahrt jedes Element genau — einschließlich Bemaßungen, Hinweislinien, Hatches und aller Ebenendaten.

**Wann DXF verwenden:** wenn Sie die Zeichnung an jemanden übergeben möchten, der eine andere CAD-Anwendung verwendet. Die exportierte Datei verwendet das AC1032-DXF-Format und kann in den meisten DXF-kompatiblen Werkzeugen geöffnet werden.

## In Google Drive speichern

Wählen Sie unter **Speichern in** **Google Drive**, um die Datei in Ihrem eigenen Drive abzulegen, statt sie herunterzuladen. Ein Hinweis unter der Auswahl sagt, wohin sie kommt.

- **Ein KulmanLab-Ordner.** Die Datei landet in einem Ordner namens KulmanLab in Ihrem Drive. KulmanLab bittet Google nur um Zugriff auf Dateien, die es selbst speichert (die Berechtigung `drive.file`), kann also nichts anderes in Ihrem Drive erreichen.
- **Erneutes Speichern aktualisiert die Datei.** Exportieren Sie dieselbe Zeichnung im selben Format noch einmal, überschreibt das ihre Drive-Datei, statt eine Kopie anzulegen. Ein DXF und ein JSON derselben Zeichnung sind zwei getrennte Dateien.
- **Anmelden.** Beim ersten Mal öffnet Google ein Anmeldefenster und bittet um diesen Zugriff. Danach nutzt KulmanLab den Zugriff weiter, solange er gilt, und fragt seltener. Sie können den Zugriff jederzeit in den Berechtigungen Ihres Google-Kontos entfernen.
- **Wenn es fertig ist.** Das Terminal meldet *In Google Drive gespeichert* mit dem Dateinamen.

Schlägt das Speichern fehl, erscheint neben **Export** eine Meldung, und das Fenster bleibt offen, damit Sie es erneut versuchen können:

| Meldung | Was zu tun ist |
|---|---|
| Der Zugriff auf Google Drive wurde nicht erlaubt | Sie haben das Google-Fenster geschlossen oder abgelehnt. Exportieren Sie erneut und erlauben Sie den Zugriff. |
| Das Google-Anmeldefenster wurde blockiert | Erlauben Sie Pop-ups für die Website und versuchen Sie es erneut. |
| Speichern in Google Drive fehlgeschlagen | Prüfen Sie Ihre Verbindung und versuchen Sie es erneut. |

Wählen Sie stattdessen **Dieser Computer**, lädt der Browser die Datei herunter, meist in den Ordner „Downloads“, und jeder Export erzeugt eine neue Datei.

:::note Nicht überall verfügbar
Google ist aus manchen Ländern nicht erreichbar. Dort ist die Karte **Speichern in** ausgeblendet, und der Exportmanager lädt nur herunter.
:::

## Was pro Format exportiert wird

### JSON-Export

Jeder Elementtyp ist enthalten:

- Lines, Circles, Arcs, Ellipses, Polylines, Splines, Points
- Text
- Bemaßungen (linear, ausgerichtet, fortgesetzt, Radius, Durchmesser, Winkel)
- Leaders (Mehrfach-Hinweislinien)
- Hatches, einschließlich Muster, Skalierung, Winkel und Ursprung
- Layers und Linetypes
- Layouts mit ihren Ansichtsfenstern sowie Text-, Führungslinien- und Bemaßungsstile
- Solids und Blockreferenzen samt den Blöcken, die sie zeichnen

### DXF-Export

Jeder Elementtyp ist enthalten:

- Lines, Circles, Arcs, Ellipses, Polylines (als `LWPOLYLINE` exportiert), Splines, Points
- Text
- Bemaßungen (linear, ausgerichtet, fortgesetzt, Radius, Durchmesser, Winkel)
- Leaders (Mehrfach-Hinweislinien)
- Hatches, einschließlich Muster, Skalierung, Winkel und Ursprung
- Layers und Linetypes
- Layouts mit Namen, Papierformat und Tab-Reihenfolge, allem, was darauf gezeichnet ist, und ihren Ansichtsfenstern samt Maßstab und Sperre — so kommt ein Layout beim erneuten Öffnen der Datei unverändert zurück
- Solids als `SOLID` und Blockreferenzen als `INSERT` mit ihren Attributwerten; ihre Blöcke werden als Blockdefinitionen geschrieben

Die Datei wird als AC1032-DXF geschrieben, sodass eine aus KulmanLab exportierte Zeichnung in anderen DXF-fähigen Werkzeugen mit intakter Beschriftung öffnet, statt als nackte Geometrie anzukommen.

Was das empfangende Programm dann daraus macht, ist weiterhin unterschiedlich — die DXF-Unterstützung fällt je nach Werkzeug anders aus, und ein älteres ignoriert womöglich Elemente, die ein neueres liest. Muss eine Zeichnung überall identisch aussehen, hält [Druck-Manager](../print-manager/) sie stattdessen als PDF oder Bild fest.

## Einheiten

Die Liste **Einheiten** unter **Format** legt fest, welche Einheit ein DXF angibt: Millimeter (Standard), Zentimeter, Meter, Zoll, Fuß oder Ohne Einheit. Die Zahlen werden genau wie gezeichnet geschrieben; nur die angegebene Einheit ändert sich, und diese liest ein Laserschneider oder ein anderes CAD-Werkzeug, um das Teil zu dimensionieren. Sie wird auch für JSON angezeigt, aber nur ein DXF wird in einer Einheit geschrieben.

Die Liste beginnt bei jedem Öffnen des Exportmanagers mit der Zeile **Einheiten** in den [Optionen](../options/); eine hier gewählte Einheit gilt nur für diesen Export, und der nächste beginnt wieder bei den Optionen.

## Name der exportierten Datei

Die Datei wird nach der aktuellen Zeichnungsdatei benannt (z. B. `myplan.json`), egal ob sie heruntergeladen oder in Drive gespeichert wird. Die Erweiterung ändert sich entsprechend dem gewählten Format. Eine nie benannte Zeichnung wird als `drawing.dxf` oder `drawing.json` exportiert.

## Unterschied zwischen Export-Manager und Druck-Manager

| Funktion | Export-Manager | Druck-Manager |
|----------|--------|-------|
| Ausgabe | Vektorquelldatei (.dxf / .json) | Rasterbild (.png / .jpeg / .webp / .pdf) |
| In anderen Werkzeugen bearbeitbar | Ja (DXF) | Nein |
| Bewahrt Layers & Linetypes | Ja | Nein (gerendert flach) |
| Erfasst Bemaßungen & Leaders | Ja | Ja |

Verwenden Sie **Export-Manager**, wenn Sie eine bearbeitbare Datei benötigen. Verwenden Sie den [Druck-Manager](../print-manager/), wenn Sie einen visuellen Schnappschuss benötigen.

## Verwandte Befehle

- [Import](../import/) — DXF- oder JSON-Datei öffnen, von Ihrem Computer oder aus Google Drive
- [Teilen](../share/) — einen Link erstellen, der eine Kopie der Zeichnung öffnet
- [Druck-Manager](../print-manager/) — Zeichenfläche als PNG, JPEG, WebP oder PDF exportieren
- [File Manager](../file-manager/) — im Browser-Speicher gespeicherte Zeichnungen durchsuchen
