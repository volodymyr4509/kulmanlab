---
title: Linientyp-Werkzeugleisten-Auswahl — Strichmuster steuern
description: Der Linientyp-Auswähler in der KulmanLab CAD-Werkzeugleiste legt das Strichmuster fest, das auf alle neu gezeichneten Entitäten angewendet wird. Unterstützt alle aus der aktuellen DXF-Datei geladenen Linientypen sowie die integrierten Linientypen Vom Layer (ByLayer) und Continuous.
keywords: [CAD Linientyp, Strichmuster, gestrichelte Linie, DXF Linientyp, ByLayer Linientyp, kulmanlab]
group: interface
order: 4
---

# Linientyp

Der **Linientyp**-Chip in der Werkzeugleiste steuert das Strichmuster, das jeder neu gezeichneten Entität zugewiesen wird. Klicken Sie darauf, um das Auswahl-Dropdown zu öffnen.

## Optionen

| Wert | Bedeutung |
|------|-----------|
| **Vom Layer** | Entität übernimmt den auf ihrem Layer definierten Linientyp. In DXF als `ByLayer` dargestellt. |
| **Continuous** | Durchgehende Linie ohne Strichmuster. |
| **Benannte Linientypen** | Jeder gestrichelte Linientyp der Zeichnung (z. B. `DASHED`, `CENTER`, `HIDDEN`, `PHANTOM`, …). Das Dropdown zeigt eine Live-Vorschau jedes Musters und seiner Definitionszeichenkette. |

## Anwendungsweise

Der ausgewählte Linientyp wird auf jede nach der Änderung erstellte Entität angewendet. Er wirkt sich nicht rückwirkend auf vorhandene Entitäten aus.

Um den Linientyp vorhandener Entitäten zu ändern, wählen Sie diese aus und bearbeiten Sie das **Linientyp**-Feld im Eigenschaftenpanel, oder verwenden Sie [MatchProperties](../../commands/match-properties/), um ihn von einer anderen Entität zu kopieren.

## Linientyp-Skalierung

Jede Entität hat auch eine **Linientyp-Skalierungs**-Eigenschaft (Standard `1`). Das Strichmuster wird mit diesem Faktor multipliziert. Der Wert `2` macht die Striche doppelt so lang; `0.5` macht sie halb so lang. Bearbeiten Sie ihn im Eigenschaftenpanel nach dem Auswählen einer Entität.

## Verfügbare Linientypen

Das Dropdown listet die Linientypen der aktuellen Zeichnung auf. Eine neue Zeichnung hat bereits den Standardsatz — `ACAD_ISO02W100` bis `ACAD_ISO15W100` sowie `BORDER`, `CENTER`, `DASHDOT`, `DASHED`, `DIVIDE`, `DOT`, `HIDDEN` und `PHANTOM` mit ihren Größen `2` und `X2`. Beim Import einer DXF-Datei stehen die Linientypen ihrer `LTYPE`-Tabelle zuerst, gefolgt von den Standardtypen, die die Datei nicht nennt.

Wenn Sie einen Linientyp benötigen, der nicht in der Liste ist, importieren Sie eine DXF-Datei, die ihn enthält — der Linientyp erscheint dann im Auswähler für diese Zeichnung.

## DXF-Kompatibilität

Linienty-Namen werden als Zeichenketten in Entitätsdatensätzen gespeichert. `ByLayer` und `ByBlock` sind die Standard-DXF-Sentinelwerte. Benannte Linientypen und ihre Strich-, Lücken- und Punktmuster bleiben beim Export erhalten. In komplexe Linientypen eingebettete Formen oder Texte nicht.
