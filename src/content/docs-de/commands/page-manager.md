---
title: PageManager — Papierformat und Maßstab des Layouts bearbeiten
description: Der Befehl PageManager öffnet das Seiten-Einstellungspanel für ein Layout, wo Sie Papierformat, Ausrichtung und Zeichnungseinheitenmaßstab ändern können.
keywords: [Seitenmanager, Layout-Einstellungen, Papierformat, Zeichnungsmaßstab, Layout-Raum, kulmanlab]
group: layouts
order: 3
---

# PageManager

Der Befehl `Seitenmanager` öffnet den Seiten-Einstellungsdialog für ein Layout und ermöglicht Ihnen, das Papierformat, die Ausrichtung und den Maßstab zwischen Zeichnungseinheiten und Papier zu ändern.

## Den Seitenmanager öffnen

- Geben Sie `Seitenmanager` im Terminal ein, **oder**
- Klicken Sie mit der rechten Maustaste auf einen Layout-Tab unten und wählen Sie **Page Manager**.

## Einstellungen

| Einstellung | Beschreibung |
|-------------|-------------|
| **Layout** | Für welches Layout die Einstellungen gelten |
| **Papierformat** | Standardblattgröße (A4, A3, A2, Letter usw.) |
| **Ausrichtung** | Hochformat oder Querformat |
| **Maßstab** | Wie Zeichnungseinheiten auf das Papier abgebildet werden: aus der Liste wählen oder selbst eingeben, als so viele mm oder Zoll = so viele Einheiten |

Das Ändern des Papierformats oder des Maßstabs skaliert alle vorhandenen Ansichtsfenster im Layout proportional um, sodass ihre Positionen korrekt bleiben.

## Hinweise

- PageManager gilt nur für Papier-Layouts. Im Modellraum ist er nicht verfügbar.
- Das Wechseln zwischen Model und einem Layout beendet den laufenden Befehl, wie Escape es tut, weil seine Punkte zu dem Raum gehören, in dem er begonnen hat.
- Um ein neues Layout hinzuzufügen, klicken Sie auf die Schaltfläche **+** in der Tab-Leiste unten.
- Um ein Layout umzubenennen oder zu löschen, klicken Sie mit der rechten Maustaste auf seinen Tab.
- Um Layouts neu anzuordnen, ziehen Sie einen Tab entlang der Tab-Leiste und lassen ihn dort los, wo er stehen soll; Model bleibt vorn. Die neue Reihenfolge wird gespeichert, lässt sich rückgängig machen und wird in DXF geschrieben.
