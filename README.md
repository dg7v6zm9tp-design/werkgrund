# Werkgrund

Aufbauspiel im Browser über ein eigenes Bauunternehmen: 3D-Karte, 2D-Fabrik, Stadt in vier Regionen, Weltwunder und Weltaufträge. Auf Deutsch und Englisch.

Version 3.1

## So wird gespielt

Jeder Monat ist eine Runde aus drei Schritten: planen, bauen, abrechnen.

1. **Planen:** Am Monatsanfang hält das Spiel an. Du wählst ein Vorhaben und verteilst Kolonnen, Maschinen und Zusatzschichten. Es reicht nie für alles.
2. **Bauen:** In jeder Bauphase kann eine Frage aufkommen, zum Beispiel Wasser in der Baugrube. Deine Antwort kostet Zeit, Geld oder Güte. Das Spiel wartet auf dich.
3. **Abrechnen:** Bis zu drei Sterne gibt es für das Gewinnziel, gehaltene Termine und gute Übergaben. Die Abrechnung zeigt auch, was dich gebremst hat.

Dazu kommen Kunden mit eigenem Vertrauen, Reklamationen bei Pfusch, Mieter mit Anliegen, Vorkommen, die zur Neige gehen, und Führungskräfte, die dir später Aufgaben abnehmen. „Heute“ zeigt immer die drei wichtigsten Aufgaben.

### Großprojekte

Neben den normalen Aufträgen gibt es zwölf Großprojekte, vom Feriendorf für 1,8 Mio. € bis zur Planstadt für 32 Mrd. €. Mit jeder Stufe werden sie größer.

1. **Ausschreibung:** Du brauchst Ruf, Erfahrung mit ähnlichen Gebäuden und Geld für den ersten Bauabschnitt.
2. **Angebot:** Du legst Preis, Bauzeit und Konzept fest. Die Mitbewerber bieten mit, das beste Angebot gewinnt. Wer verliert, bekommt in der nächsten Runde Zusatzpunkte.
3. **Bau:** Jeder Bauabschnitt wird vorher bezahlt und bringt danach einen Abschlag. Kolonnen, Nachunternehmer und Material teilst du selbst ein.
4. **Eröffnung:** Es gibt Sterne, die Schlusszahlung, viel Ruf und jeden Monat Geld aus dem Wartungsvertrag. Das Bauwerk steht südlich vom Fluss auf der Karte.

Wer es ruhiger mag, wählt die Spielart „Gemütlich“: ohne Termine und Entscheidungen auf der Baustelle. Spielstände aus älteren Versionen laufen so weiter. Umschalten geht jederzeit unter „Firma“, „Spiel“.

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
| `chef.js`, `chefui.js` | Planen, bauen, abrechnen: Regeln und Oberfläche |
| `gross.js`, `grossui.js`, `gross3d.js` | Großprojekte: Regeln, Oberfläche, 3D-Modelle |
| `factory.js` | Fabrik |
| `goals.js`, `puzzle.js`, `mini.js` | Etappen, Rätsel, Minispiele |
| `insight.js` | Produktionskette, LKW-Auswertung, Sammelalbum, Gesamtfortschritt, späte Forschungen |
| `world.js`, `nature.js` | 3D-Welt, Weltwunder und Tiere |
| `ui.js`, `style.css` | Oberfläche |
| `app/`, `sw.js`, `manifest.webmanifest` | Installation als App, Offline-Betrieb, Schrift und Three.js |
| `tools/artifact.py` | Fassung für das claude.ai-Artefakt |
| `lang.js`, `sound.js` | Übersetzung, Ton |

Die Skripte teilen sich einen gemeinsamen Namensraum. Die Reihenfolge in `index.html` ist wichtig.
