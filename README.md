# Werkgrund

Aufbauspiel im Browser über ein eigenes Bauunternehmen: 3D-Karte, 2D-Fabrik, Stadt in vier Regionen, Weltwunder und Weltaufträge. Auf Deutsch und Englisch.

Version 1.7

## Starten

Es gibt keinen Build-Schritt. Im Ordner einen kleinen Webserver starten und die Adresse im Browser öffnen:

```
python3 -m http.server 8000
```

Dann `http://localhost:8000` aufrufen. Three.js wird aus dem Internet geladen. Bestenliste und Online-Speicher funktionieren nur auf claude.ai, Spielstände bleiben sonst im Browser.

## Aufbau

| Datei | Inhalt |
|---|---|
| `game.js`, `plus.js`, `more.js`, `extra.js`, `late.js` | Spiellogik |
| `factory.js` | Fabrik |
| `goals.js`, `puzzle.js`, `mini.js` | Etappen, Rätsel, Minispiele |
| `world.js`, `nature.js` | 3D-Welt, Weltwunder und Tiere |
| `ui.js`, `style.css` | Oberfläche |
| `lang.js`, `sound.js` | Übersetzung, Ton |

Die Skripte teilen sich einen gemeinsamen Namensraum. Die Reihenfolge in `index.html` ist wichtig.
