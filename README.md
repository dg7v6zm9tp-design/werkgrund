# Werkgrund

Aufbauspiel im Browser über ein eigenes Bauunternehmen: 3D-Karte, 2D-Fabrik, Stadt in vier Regionen, Weltwunder und Weltaufträge. Auf Deutsch und Englisch.

Version 2.0

## Starten

Es gibt keinen Build-Schritt. Im Ordner einen kleinen Webserver starten und die Adresse im Browser öffnen:

```
python3 -m http.server 8000
```

Dann `http://localhost:8000` aufrufen. Das Spiel braucht danach kein Internet mehr. Bestenliste und Online-Speicher funktionieren nur auf claude.ai, Spielstände bleiben sonst auf dem Gerät.

## Als App aufs iPhone

1. Repository öffentlich machen (Settings → General → Danger Zone).
2. Unter Settings → Pages bei „Source“ die Einstellung „GitHub Actions“ wählen.
3. Unter Actions den Ablauf „App bereitstellen“ einmal starten. Danach läuft er bei jeder neuen Version von selbst.
4. Die Adresse in Safari öffnen, „Teilen“ und „Zum Home-Bildschirm“ wählen.

## Aufbau

| Datei | Inhalt |
|---|---|
| `game.js`, `plus.js`, `more.js`, `extra.js`, `late.js` | Spiellogik |
| `factory.js` | Fabrik |
| `goals.js`, `puzzle.js`, `mini.js` | Etappen, Rätsel, Minispiele |
| `insight.js` | Produktionskette, LKW-Auswertung, Sammelalbum, Gesamtfortschritt, späte Forschungen |
| `world.js`, `nature.js` | 3D-Welt, Weltwunder und Tiere |
| `ui.js`, `style.css` | Oberfläche |
| `app/`, `sw.js`, `manifest.webmanifest` | Installation als App, Offline-Betrieb, Schrift und Three.js |
| `tools/artifact.py` | Fassung für das claude.ai-Artefakt |
| `lang.js`, `sound.js` | Übersetzung, Ton |

Die Skripte teilen sich einen gemeinsamen Namensraum. Die Reihenfolge in `index.html` ist wichtig.
