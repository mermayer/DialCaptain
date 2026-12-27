<div align="center">

# DialCaptain


### Dein Drehring für Roon, BluOS, WiiM, Infrarot, RME Bridge und Sonos

<img src="docs/assets/tap-dial.webp" alt="Philips Hue Tap Dial" width="300">

**Deutsch** · [English](README.md)

**[Projektseite](https://mermayer.github.io/DialCaptain/de/)** · **[Vollständige Anleitung](https://mermayer.github.io/DialCaptain/de/guide/)** · **[Gehäuse & STL-Dateien](https://mermayer.github.io/DialCaptain/de/#enclosure)** · **[USB-Installer · Vorschau](https://mermayer.github.io/DialCaptain/de/firmware/)**


<a href="https://mermayer.github.io/DialCaptain/video/dialcaptain-installation-de.html"><img src="docs/assets/video-guide-de.svg" alt="Installationsvideo ansehen – Deutsch" width="330"></a>

</div>

**Entwicklungsstand 0.6.0-dev.1** · Der USB-Installer ist als Vorschau verfügbar. Die Installation bleibt gesperrt. Es gibt noch keine öffentliche Firmware.

DialCaptain verbindet einen **Philips Hue Tap Dial RDM002** mit einem
**ESP32-C6 Zero mit 8 MB**. Mit dem Ring regelst du die Lautstärke. Die vier Tasten lassen sich für kurze und lange Tastendrücke belegen. Du kannst sechs Einzelprofile einrichten und zusätzlich Wiedergabe und Lautstärke auf zwei Geräte verteilen.

- **Roon:** Zone, Wiedergabe und Lautstärke sowie drei Favoriten aus Playlists
  oder Meine Live-Radiosender. Konfiguration im Zahnrad der Roon-Erweiterung.
- **BluOS:** Player im Netzwerk auswählen, Wiedergabe steuern und gespeicherte
  Presets den Tasten zuordnen.
- **WiiM:** Player und WiiM-Home-Presets wählen; die eigene WiiM-Lautstärke kann
  ausdrücklich für den Ring aktiviert werden.
- **Infrarot:** Zehn Befehle der Originalfernbedienung lernen und Drehring sowie kurze/lange Tasten zuordnen. Benötigt optionale IR-Module direkt am ESP.
- **RME Bridge:** Den aktiven RME-DAC-Ausgang direkt über WLAN regeln, mit dB-Schritten, optionalem Höchstpegel und Tasten für Mute, AutoDark oder DAC-Power. [RME-Anleitung](https://mermayer.github.io/DialCaptain/de/guide/#rme).
- **Sonos:** Einen S1- oder S2-Raum suchen und direkt steuern. Lautstärke, Play/Pause und drei Sonos-Favoriten oder gespeicherte Playlists aus Listen. Optional die bestehende Gruppe regeln. [Sonos-Anleitung](https://mermayer.github.io/DialCaptain/de/guide/#sonos).

## Neu in 0.6

- **[Wiedergabe und Lautstärke trennen](https://mermayer.github.io/DialCaptain/de/guide/#split)** – Steuere zum Beispiel die Wiedergabe in Sonos und die Lautstärke über die RME Bridge. Fünf Kombinationen sind möglich.
- **[Schnellwahl am Tap Dial](https://mermayer.github.io/DialCaptain/de/guide/#quick)** – Zwei oder drei Profile hinterlegen. Die gewählte Taste drei Sekunden halten, loslassen, drehen und mit derselben Taste kurz bestätigen.
- **[Eingabetest und Diagnose](https://mermayer.github.io/DialCaptain/de/guide/#activity)** – Zwei Minuten lang Belegungen prüfen, ohne dass der Tap Dial Audiobefehle sendet. Die letzten 48 Eingaben lassen sich separat als Diagnose speichern.
- **[Lautstärke begrenzen](https://mermayer.github.io/DialCaptain/de/guide/#limits)** – Optionale Obergrenzen für BluOS, WiiM und Sonos ergänzen die Einstellung für die RME Bridge.
- **[Sonos](https://mermayer.github.io/DialCaptain/de/guide/#sonos)** – Playlists an die Warteschlange anfügen, auf Wunsch sofort starten und eine wiedergefundene Geräteadresse übernehmen.

Die [IR-Anleitung](https://mermayer.github.io/DialCaptain/de/guide/#infrared) zeigt Anschlüsse und Lernschritte. Die Erprobung mit echten IR-Modulen und die vollständige Prüfung der neuen Funktionen an den Geräten stehen noch aus.

**Lange Batterielaufzeit:** Philips Hue nennt für den Tap Dial mit einer CR2032
**mindestens zwei Jahre**. Das ist eine [Herstellerangabe](https://www.philips-hue.com/de-de/p/hue-tap-dial-switch/8719514440999);
die tatsächliche Laufzeit hängt von der Nutzung ab. Für DialCaptain liegt noch
keine Langzeitmessung vor.

**Kleine USB-Stromversorgung:** Der ESP braucht dauerhaft Strom; ein kleines,
stabiles **5-V-USB-Netzteil genügt**. Ein leistungsstarkes Schnellladegerät ist
nicht erforderlich. Konkrete Verbrauchswerte wurden noch nicht gemessen.

Eine Hue Bridge, RoonPilot oder ein zusätzlicher Computer-Dienst sind nicht
nötig. Roon benötigt einen Roon Server; BluOS, WiiM und Sonos werden direkt
gesteuert. Für das RME-Profil werden RME Bridge und DAC benötigt.
DialCaptain überträgt Steuerbefehle und spielt selbst keine Musik ab.

## Einrichtung

Der [USB-Installer](https://mermayer.github.io/DialCaptain/de/firmware/) zeigt die beiden Wege für die spätere Freigabe. Ein kompatibles Update erhält WLAN, Kopplung, Profile und IR-Befehle. Eine bestätigte Neuinstallation löscht den gesamten ESP. [Vorher eine Sicherung für denselben ESP exportieren](https://mermayer.github.io/DialCaptain/de/guide/#backup) und privat aufbewahren. Die Vorschau greift weder auf USB-Geräte noch auf Dateien zu.

Die [Anleitung](https://mermayer.github.io/DialCaptain/de/guide/#usb) führt durch Installation, WLAN, Roon-Serverwahl und Erstkopplung. Bei eingerichtetem Gerät öffnest du die Webkonfiguration standardmäßig mit Taste 4 am Tap Dial (acht Sekunden halten und loslassen) oder BOOT am laufenden ESP (drei Sekunden). Die LED am ESP blinkt bernsteinfarben. Nach zehn Minuten ohne Bedienung schließt die Seite. Die Audiosteuerung läuft weiter.

## Weitere Geräte und zukünftige Erweiterungen

DialCaptain lässt sich grundsätzlich auch für Netzwerk-Player, Verstärker und
andere Audiogeräte weiterer Hersteller erweitern, wenn sie eine vom ESP
erreichbare **REST-API** mit passenden Steuerbefehlen bereitstellen. Welche
Funktionen möglich sind – beispielsweise Lautstärke, Play/Pause, Quellen oder
Presets – und welcher Zugriff nötig ist, hängt von der jeweiligen API ab.

Für jedes weitere System muss eine passende Anbindung umgesetzt und am Gerät
getestet werden. Dafür fehlen derzeit vor allem geeignete Testgeräte.
Derzeit stehen die oben aufgeführten Geräte und Kombinationen zur Auswahl.

## Projektseiten

Dieses Repository enthält die [deutschen](https://mermayer.github.io/DialCaptain/de/) und [englischen](https://mermayer.github.io/DialCaptain/) Anleitungen, Projektseiten, Medien und STL-Dateien für das Gehäuse.

## Gehäuse

Die STL-Entwürfe enthalten Gehäuse, Deckel und zwei Fußvarianten. Ein Gehäuse,
einen Deckel und vier Füße der gewählten Variante drucken; Passform prüfen und
im eigenen Slicer vorbereiten. Es wird kein druckerspezifischer G-Code verteilt.

## Lizenz

Copyright © 2026 Senior Coder. Für die eigenen Bestandteile gilt die
**DialCaptain-Lizenz für private Binärnutzung 1.0**, nach derselben Grundlage wie
bei RoonPilot. Sie erlaubt die kostenlose private, nicht kommerzielle Nutzung
der offiziellen unveränderten Firmware auf unterstützter Hardware.
Konfigurationssicherungen und der private Gehäusedruck sind ausdrücklich erlaubt.
Weitergabe, Änderungen und kommerzielle Nutzung benötigen eine gesonderte
schriftliche Erlaubnis, soweit keine eigenständigen Drittanbieterrechte oder
zwingenden gesetzlichen Rechte gelten.

Die [Lizenzseite mit vollständigen Bedingungen](https://mermayer.github.io/DialCaptain/de/license/)
erklärt Nutzung, Gehäusedruck und Rechte Dritter.

## Fragen und Unterstützung

Fragen und Fehler bitte unter [GitHub Issues](https://github.com/mermayer/DialCaptain/issues)
mit Version, Betriebsart und genauem Fehlertext melden. Sicherungsdateien und
WLAN-Zugangsdaten privat aufbewahren.

Ein Hobbyprojekt von Senior Coder. Freiwillige Unterstützung:
[Send Me a Coffee](https://buy.stripe.com/6oU3cw0eV0hC5nbdlX2Fa00) · [Buy Me a Coffee](https://buymeacoffee.com/mermayer).
