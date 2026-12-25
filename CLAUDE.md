# Werkgrund

- Das Spiel gibt es an zwei Stellen: als App über dieses Repository (GitHub Pages, jeder Push auf `main` stellt sie bereit) und als Artefakt auf claude.ai. Jede Änderung kommt immer in beide, in derselben Sitzung.
- Quelle ist dieses Repository. `python3 tools/artifact.py ZIELORDNER` erzeugt die Dateien für das Artefakt.
- Jede Änderung muss zum Gesamtkonzept passen. Dazu gehören immer auch: Tutorial (`TUT` in `game.js`), Zielzeile (`goal()`), Etappen und Hinweise (`goals.js`), Übersetzung (`lang.js`), Bauleiter (`more.js`), Prüfung geladener Spielstände (`clean…`) und die README.
- Wirtschaft: Bauen muss sich deutlich mehr lohnen als der Verkauf von Rohstoffen oder Baustoffen. Gesamte Spielzeit mindestens 20 Stunden, länger durch Inhalte und nicht durch Warten.
- Karte nur im Reiter „Karte“. Alles muss auch ohne Karte über die Menüs erreichbar sein.
- Kein Build-Schritt. Alle Skripte teilen sich einen Namensraum, neue Dateien gehören auch in die Liste in `sw.js`.
- Texte zuerst auf Deutsch, jeder neue Text braucht eine Zeile in `lang.js`.
- Übersichtlichkeit geht vor: Jeder Hauptpunkt zeigt zuerst Kacheln mit aktuellem Stand (`GROUP`, `STAT`, `IC` in `ui.js`), dann eine kurze Seite. Erklärungen bekommen `class="ex"` und erscheinen erst über „?“, Nebensächliches kommt in `fold()`, Gesperrtes in `soon()`.
- Farben im Stil immer über die Variablen in `:root` und `:root.dark` (`style.css`), damit die dunkle Ansicht mitkommt. Neue Seiten auch dunkel und mit großer Schrift bei 360 px prüfen.
- Neue Bereiche zählen beim Gesamtfortschritt mit (`AREA` in `insight.js`), neue Fundstücke gehören in `FIND` und in eine Reihe aus `SETS`.
- Forschung ist ein Baum: neue Themen brauchen in `RS` einen Kurznamen `s` und den Vorgänger `need`, dazu einen Platz in `TREE` und ein Symbol in `RIC`.
