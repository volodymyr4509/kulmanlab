---
title: "Textstil-Befehl — Benannte Textstile erstellen und verwalten"
description: "Erstellen und verwalten Sie CAD-Textstile mit Schrift, Höhe, Fett, Kursiv, Zeilenabstand, Ausrichtung und Rahmen. Neuer Text verwendet den aktuellen Stil."
keywords: [Textstil CAD, CAD Schriftstil, benannter Textstil, Textstilmanager, Text Rahmen CAD, Text Ausrichtung CAD, DXF Textstil, kulmanlab]
group: style
order: 6
---

# TextStyle

Der Befehl `Textstil` öffnet einen Dialog, der alle benannten Textstile der Zeichnung auflistet. Erstellen Sie Stile, bearbeiten Sie ihre Formatierungsvorgaben und wählen Sie den *aktuellen*. Neuer [Text](../text/) kopiert beim Erstellen die Einstellungen des aktuellen Stils.

## Dialog öffnen

- Geben Sie `Textstil` im Terminal ein, **oder**
- klicken Sie auf die Beschriftung des Panels **Beschriftung**, um dessen Einstellungen zu öffnen, und dann auf die Schaltfläche **Textstil**.

Der Dialog öffnet sich als schwebendes Fenster: links alle Stile, rechts die Eigenschaften des ausgewählten.

## Die Stilliste

Jede Zeile zeigt den Namen des Stils. Ein Häkchen kennzeichnet den *aktuellen* Stil — den, den neuer Text verwendet.

| Markierung | Bedeutung |
|--------|---------|
| ✓ | Dies ist der *aktuelle* Stil — neuer Text kopiert seine Formatierungsvorgaben |

Klicken Sie auf eine Zeile, um sie zum Bearbeiten auszuwählen; ein Doppelklick wählt sie aus **und** setzt sie in einem Schritt aktuell. Mit dem Stift neben einem Stilnamen benennen Sie ihn direkt in der Liste um. `Standard` kann nicht umbenannt werden.

## Einen Stil bearbeiten

Ist ein Stil ausgewählt, stehen seine Eigenschaften rechts:

| Feld | Was es steuert |
|-------|-------------------|
| Schrift | Die Schriftart, aus derselben Liste wie im [FontManager](../font-manager/) — eine dort hochgeladene Schrift erscheint auch hier. |
| Höhe | Erforderliche positive Texthöhe. Neue und alte Stile mit einer Höhe von null oder weniger verwenden `1`; der Manager akzeptiert Werte größer als `0`. |
| Fett / Kursiv | Unabhängig umschaltbar; das Beispielfeld oben aktualisiert sich sofort. |
| Zeilenabstand | Multiplikator für den Abstand zwischen Textzeilen. `1` ist normal; größere Werte rücken die Zeilen weiter auseinander. |
| Horizontale Ausrichtung | Standard-Absatzausrichtung für neuen Text: Links, Zentriert, Rechts oder Blocksatz. |
| Rahmen | Zeichnet um neuen, mit dem Stil erstellten Text einen rechteckigen Rahmen. |

Die Vorschau zeichnet ein zweizeiliges Pangramm mit demselben Renderer wie der Text auf der Zeichenfläche. Schrift, Höhe, Fett, Kursiv, Rahmen, Zeilenabstand und Ausrichtung werden sofort aktualisiert; die Zoomanzeige zeigt den Anpassungsmaßstab. Neue Stile sind standardmäßig **linksbündig**.

Aus DXF importierte annotative Stile sind derzeit verborgen, weil die annotative Skalierung noch nicht gerendert wird. Ihre Datensätze bleiben erhalten, können in diesem Dialog aber nicht ausgewählt oder bearbeitet werden.

Ein leerer, bereits vergebener Name oder einer mit einem Zeichen, das eine DXF-Datei nicht aufnehmen kann (`` < > / \ " : ; ? * | , = ` ``), wird mit einer Inline-Fehlermeldung abgelehnt, und **OK** bleibt deaktiviert, bis alle Stilnamen gültig sind.

## Stile erstellen und löschen

- **Duplizieren** kopiert den ausgewählten Stil — mit allen Formatierungsvorgaben — unter dem nächsten freien Namen (`Style1`, `Style2`, …) und wählt ihn zum Bearbeiten aus.
- **Löschen** entfernt den ausgewählten Stil, aber nur, wenn er weder `Standard` noch der aktuelle Stil ist; andernfalls ist die Schaltfläche deaktiviert.

## Aktuellen Stil festlegen

**Aktuell setzen** macht den ausgewählten Stil zu dem, mit dem neuer Text erstellt wird, und ist deaktiviert, sobald er bereits aktuell ist. Dasselbe geht ohne den Dialog: Die Auswahlliste neben **Textstil** in den Einstellungen des Panels „Beschriftung“ listet alle sichtbaren Stile.

Ein Stil ist eine *Vorlage im Moment des Erstellens*. Schrift, Höhe, Fett, Kursiv, Zeilenabstand, Ausrichtung und Rahmen werden in das neue Textelement kopiert; das Element bleibt nicht mit dem Stil verknüpft. Spätere Änderungen oder das Löschen des Stils ändern vorhandenen Text nicht.

## Änderungen speichern

Es gibt kein Abbrechen: Änderungen werden während der Arbeit gespeichert — wenn Sie den Stil wechseln, duplizieren, löschen, den aktuellen Stil setzen oder den Dialog schließen. **OK**, die Schaltfläche **✕**, ein Klick auf den Hintergrund und `Escape` schließen ihn alle und behalten die Änderungen. Solange ein Stilname ungültig ist, wird nichts gespeichert; korrigieren Sie ihn also vor dem Schließen.

## Tastaturübersicht

| Taste | Aktion |
|-----|--------|
| `↑` / `↓` | Auswahl in der Stilliste nach oben oder unten verschieben |
| `Escape` | Den Dialog schließen und die Änderungen behalten |

## Verwandte Befehle

| Befehl | Was er tut |
|---------|-------------|
| [Text](../text/) | Zeichnet eine Textbeschriftung — Schrift, Fett und Höhe stammen aus dem aktuellen Textstil |
| [FontManager](../font-manager/) | Die eigenen Schriften durchsuchen, ansehen und hochladen, aus denen das Schriftfeld eines Textstils schöpft |
| [MatchProperties](../match-properties/) | Kopiert die Höhe eines Textelements auf andere — nicht Schrift, Fett oder Kursiv |

## DXF-Kompatibilität

Name, Schriftdateien, Fett, Kursiv und Annotativ-Flag gehören zu den DXF-Textstildatensätzen und bleiben bei Import und Export erhalten. KulmanLab schreibt STYLE-Gruppe `40` als `0` (variable Höhe) und speichert die zuletzt verwendete Höhe des Stils in Gruppe `42`; so überschreibt eine feste STYLE-Höhe in anderen CAD-Anwendungen nicht die eigene Texthöhe eines Bemaßungsstils. Rahmen, Zeilenabstand und horizontale Ausrichtung sind in KulmanLab Vorgaben pro Text und keine Felder der DXF-STYLE-Tabelle und werden daher bei einem DXF-Durchlauf nicht im benannten Stil gespeichert.
