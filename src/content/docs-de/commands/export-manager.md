---
title: Export-Manager — Zeichnungen als DXF oder JSON herunterladen
description: "Laden Sie die aktuelle Zeichnung als DXF oder JSON herunter und haken Sie an, welche Entitätstypen und Stile hineinsollen. Beide enthalten Geometrie, Text, Bemaßungen, Führungslinien, Schraffuren, Solids und Blockreferenzen sowie Layer und Linientypen."
keywords: [DXF exportieren, CAD-Datei exportieren, DXF im Browser herunterladen, DXF online speichern, JSON-CAD exportieren, KulmanLab Export, CAD-Datei herunterladen, DXF-Export, Zeichnung in Datei speichern, DXF-Download]
group: file
order: 6
---

# Export-Manager

Der Befehl `Exportmanager` lädt die aktuelle Zeichnung auf Ihr Dateisystem herunter, als **DXF** für die Kompatibilität mit anderen CAD-Werkzeugen oder als **JSON** für verlustfreie Sicherungen innerhalb von KulmanLab CAD. Eine einzige Checkliste bestimmt, was in die Datei kommt.

## So exportieren Sie

1. Klicken Sie auf die Schaltfläche **Export** in der Symbolleiste (Download-Symbol) im Dateibereich, oder geben Sie `Exportmanager` im Terminal ein.
2. Das Popup **Export Manager** öffnet sich mit einer Liste der Elementtypen der Zeichnung und einer Liste ihrer Stile, jede Zeile mit Kontrollkästchen und Anzahl.
3. Haken Sie ab, was weggelassen werden soll. Anfangs ist alles angehakt.
4. Klicken Sie auf **JSON exportieren** oder **DXF exportieren**. Die Datei landet in Ihrem Standard-Download-Ordner und das Popup schließt sich.

Drücken Sie `Escape`, um das Popup ohne Export zu schließen.

## Auswählen, was exportiert wird

Die Liste **Objekt** hat eine Zeile für jeden Typ, den die Zeichnung tatsächlich enthält, aus:

Linien · Kreise · Bögen · Ellipsen · Polylinien · Splines · Punkte · Text · Radiusbemaßungen · Durchmesserbemaßungen · Winkelbemaßungen · Lineare Bemaßungen · Führungslinien · Schraffuren · Solids · Blockreferenzen

Die Liste **Stil** hat drei Zeilen: Textstile, Führungsstile und Bemaßungsstile. Wird eine abgewählt, bleiben in der Datei nur ihre eingebauten Stile, etwa `Standard`.

- **Eine Auswahl gilt für beide Formate.** Was Sie abwählen, wird weggelassen, egal ob Sie auf **JSON exportieren** oder **DXF exportieren** klicken.
- **Das Kontrollkästchen im Kopf einer Liste** hakt die ganze Liste an oder ab.
- **Die Zahlen sind eine Momentaufnahme.** Sie entstehen beim Öffnen des Popups. Zum Auffrischen schließen und erneut öffnen.
- **Die Elementliste betrifft den Modellbereich.** Sie zählt und filtert nur Elemente im Modellbereich. Was auf einem Layout oder innerhalb einer Blockdefinition gezeichnet ist, kommt in die Datei, egal was angehakt ist.
- **Es wird nichts gelöscht.** Das Abwählen formt nur die exportierte Datei; die Zeichnung selbst bleibt unangetastet.

**Lineare Bemaßungen** umfasst lineare, ausgerichtete und fortgesetzte Bemaßungen: ein Elementtyp, erzeugt von drei verschiedenen Befehlen. Radius, Durchmesser und Winkel haben je eine eigene Zeile.

Für eine Schnittdatei nehmen Sie die Haken bei Text, den Bemaßungszeilen, Führungslinien und Schraffuren weg und klicken **DXF exportieren** — im Modellbereich bleibt nur die Schnittgeometrie übrig; siehe [eine DXF fürs Laserschneiden vorbereiten](/de/blog/prepare-dxf-for-laser-cutting/).

## Format auswählen

| Format | Erweiterung | Geeignet für | Einschränkungen |
|--------|-------------|--------------|-----------------|
| **JSON** *(nativ)* | `.json` | Arbeit speichern, um sie in KulmanLab CAD wieder zu öffnen | Nicht kompatibel mit anderen CAD-Werkzeugen |
| **DXF** | `.dxf` | Weitergabe an FreeCAD, LibreCAD usw. | Wie viel erhalten bleibt, hängt vom empfangenden Programm ab |

**Wann JSON verwenden:** immer wenn Sie eine vollständige Kopie Ihrer Arbeit speichern möchten. JSON ist das native Format von KulmanLab und bewahrt jedes Element genau — einschließlich Bemaßungen, Hinweislinien, Hatches und aller Ebenendaten.

**Wann DXF verwenden:** wenn Sie die Zeichnung an jemanden übergeben möchten, der eine andere CAD-Anwendung verwendet. Die exportierte Datei verwendet das AC1032-DXF-Format und kann in den meisten DXF-kompatiblen Werkzeugen geöffnet werden.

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

## DXF-Einheiten

Die Liste **DXF-Einheiten** unter den Listen legt fest, welche Einheit die Datei angibt: Millimeter (Standard), Zentimeter, Meter, Zoll, Fuß oder Ohne Einheit. Die Zahlen werden genau wie gezeichnet geschrieben; nur die angegebene Einheit ändert sich, und diese liest ein Laserschneider oder ein anderes CAD-Werkzeug, um das Teil zu dimensionieren. Die Liste beginnt bei jedem Öffnen des Exportmanagers mit der Zeile **Einheiten** in den [Optionen](../options/); eine hier gewählte Einheit gilt nur für diesen Export, und der nächste beginnt wieder bei den Optionen.

## Name der exportierten Datei

Die heruntergeladene Datei wird nach der aktuellen Zeichnungsdatei benannt (z. B. `myplan.json`). Die Erweiterung ändert sich entsprechend dem gewählten Format. Eine nie benannte Zeichnung wird als `drawing.dxf` oder `drawing.json` exportiert.

## Unterschied zwischen Export-Manager und Druck-Manager

| Funktion | Export-Manager | Druck-Manager |
|----------|--------|-------|
| Ausgabe | Vektorquelldatei (.dxf / .json) | Rasterbild (.png / .jpeg / .webp / .pdf) |
| In anderen Werkzeugen bearbeitbar | Ja (DXF) | Nein |
| Bewahrt Layers & Linetypes | Ja | Nein (gerendert flach) |
| Erfasst Bemaßungen & Leaders | Ja | Ja |

Verwenden Sie **Export-Manager**, wenn Sie eine bearbeitbare Datei benötigen. Verwenden Sie den [Druck-Manager](../print-manager/), wenn Sie einen visuellen Schnappschuss benötigen.

## Verwandte Befehle

- [Import](../import/) — DXF- oder JSON-Datei öffnen
- [Druck-Manager](../print-manager/) — Zeichenfläche als PNG, JPEG, WebP oder PDF exportieren
- [File Manager](../file-manager/) — im Browser-Speicher gespeicherte Zeichnungen durchsuchen
