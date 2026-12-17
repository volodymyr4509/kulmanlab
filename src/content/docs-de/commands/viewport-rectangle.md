---
title: ViewportRectangle — Einen Viewport in einem Layout erstellen
description: Der ViewportRectangle-Befehl erstellt einen Viewport in einem Papier-Layout durch Auswahl zweier gegenüberliegender Ecken. Der Viewport zeigt die Modellraum-Entitäten im Standard-Maßstab des Layouts.
keywords: [Viewport-Rechteck, Viewport erstellen, Layout-Viewport, Papierraum-Viewport, kulmanlab]
group: layouts
order: 1
---

# ViewportRectangle

Der `AnsichtsfensterRechteck`-Befehl erstellt einen neuen Viewport im aktiven Papier-Layout durch Auswahl zweier gegenüberliegender Ecken. Nur im Layout-Raum verfügbar.

## Einen Viewport erstellen

1. Wechseln Sie über den Tab am unteren Bildschirmrand zu einem Papier-Layout.
2. Geben Sie `AnsichtsfensterRechteck` im Terminal ein oder klicken Sie im Viewport-Panel links auf die Schaltfläche **Neues Ansichtsfenster**.
3. **Klicken Sie die erste Ecke** an, oder geben Sie `X,Y` ein und drücken Sie **Enter** für eine exakte Koordinate.
4. **Klicken Sie die gegenüberliegende Ecke** — der Viewport wird sofort platziert. Koordinateneingabe funktioniert hier ebenfalls.

Der neue Viewport zeigt den Modellbereich zentriert auf seinem Ursprung (0,0) im Standard-Maßstab des Layouts. Bei ausgewähltem Viewport zoomen Sie mit dem Scrollrad darin, verschieben die Modellansicht durch Ziehen mit der mittleren Maustaste oder führen [Fit](../fit/) aus, um das ganze Modell darin einzupassen.

## Koordinateneingabe

Bei jedem Eckenschritt können Sie eine exakte Koordinate eingeben:

1. Geben Sie den X-Wert ein.
2. Drücken Sie `,` — das Terminal zeigt `[X], [Y{Cursor}]`.
3. Geben Sie den Y-Wert ein.
4. Drücken Sie **Enter**, um den Punkt zu platzieren.

## Tastaturübersicht

| Taste | Aktion |
|-------|--------|
| `0`–`9`, `.`, `-` | X-Koordinateneingabe starten |
| `,` | X sperren und zu Y-Eingabe wechseln |
| `Enter` | Eingegebene Koordinate bestätigen |
| `Escape` | Abbrechen |

## Einen Viewport bearbeiten

Nachdem Sie einen Viewport platziert haben, klicken Sie auf seinen Rand, um ihn auszuwählen:

- **Klicken Sie einen Kanten- oder Eckgriffpunkt an**, bewegen Sie die Maus und klicken Sie erneut, um die Größe zu ändern.
- **Klicken Sie den Mittelpunkt-Griffpunkt an**, bewegen Sie die Maus und klicken Sie erneut, um ihn zu verschieben.
- Drücken Sie **Delete** oder **Backspace**, um ihn zu löschen.
- Den **Maßstab-Selektor** in der Steuerleiste verwenden, um einen exakten Maßstab festzulegen (z. B. 1:50). Um einen nicht in der Liste vorhandenen Maßstab einzugeben, geben Sie ihn direkt im Eingabefeld am unteren Rand des Dropdowns ein — akzeptiert Verhältnisformat (`1:200`, `5:1`) oder eine einfache Dezimalzahl (`0.005`), dann **Enter** drücken.
- Verwenden Sie die Schaltfläche **Ansichtsfenstermaßstab sperren** in der Steuerleiste, um versehentliche Änderungen zu verhindern: ein gesperrtes Ansichtsfenster kann weder in der Größe geändert, verschoben, gezoomt, geschwenkt noch gelöscht werden.

## Hinweise

- ViewportRectangle ist nur verfügbar, wenn ein Papier-Layout-Tab aktiv ist. Das Ausführen im Modellraum zeigt eine Fehlermeldung und beendet den Befehl.
- Um einen vorhandenen Viewport zu kopieren, verwenden Sie [ViewportCopy](../viewport-copy/).
