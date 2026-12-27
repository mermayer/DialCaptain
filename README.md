<div align="center">

# DialCaptain


### A real dial for Roon, BluOS, WiiM, infrared, RME Bridge and Sonos

<img src="docs/assets/tap-dial.webp" alt="Philips Hue Tap Dial" width="300">

**English** · [Deutsch](README.de.md)

**[Project page](https://mermayer.github.io/DialCaptain/)** · **[Complete guide](https://mermayer.github.io/DialCaptain/guide/)** · **[Enclosure & STL files](https://mermayer.github.io/DialCaptain/#enclosure)** · **[USB installer · preview](https://mermayer.github.io/DialCaptain/firmware/)**


<a href="https://mermayer.github.io/DialCaptain/video/dialcaptain-installation-en.html"><img src="docs/assets/video-guide-en.svg" alt="Watch the installation video – English" width="330"></a>

</div>

**Development preview 0.6.0-dev.1** · You can preview the USB installer. Installation is locked and there is no public firmware release.

DialCaptain connects a **Philips Hue Tap Dial RDM002** to an **ESP32-C6 Zero with 8 MB**. Turn the ring to adjust the volume and assign short and long presses to the four buttons. Set up six individual profiles and an extra profile for separate playback and volume control.

- **Roon:** zone, playback and volume, plus three favourites selected from
  playlists or My Live Radio. Configure through the extension's settings gear.
- **BluOS:** choose a network player, control playback and assign its stored presets.
- **WiiM:** choose your player and WiiM Home presets; explicitly enable its
  own volume control if you want to use the ring.
- **Infrared:** Learn ten original-remote commands and assign the ring and short/long buttons. Requires optional IR modules directly on the ESP.
- **RME Bridge:** Control the active RME DAC output directly over Wi-Fi, with dB steps, an optional ceiling and buttons for mute, AutoDark or DAC power. [RME guide](https://mermayer.github.io/DialCaptain/guide/#rme).
- **Sonos:** Discover and directly control an S1 or S2 room. Volume, Play/Pause and three Sonos favourites or saved playlists selected from lists. Optional existing-group volume. [Sonos guide](https://mermayer.github.io/DialCaptain/guide/#sonos).

## New in 0.6

- **[Separate playback and volume](https://mermayer.github.io/DialCaptain/guide/#split)** – Control playback on Sonos and adjust the volume through an RME Bridge, for example. Choose from five combinations.
- **[Quick selection on the Tap Dial](https://mermayer.github.io/DialCaptain/guide/#quick)** – Assign two or three profiles. Hold the chosen button for three seconds, release it, turn the ring and press the same button briefly to confirm.
- **[Input test and diagnostics](https://mermayer.github.io/DialCaptain/guide/#activity)** – Check your controls for two minutes without sending audio commands from the Tap Dial. You can save the last 48 inputs in a separate diagnostic file.
- **[Volume limits](https://mermayer.github.io/DialCaptain/guide/#limits)** – Set optional limits for BluOS, WiiM and Sonos alongside the existing RME Bridge setting.
- **[Sonos](https://mermayer.github.io/DialCaptain/guide/#sonos)** – Append playlists to the queue, optionally play them straight away and save a rediscovered player address.

The [IR guide](https://mermayer.github.io/DialCaptain/guide/#infrared) covers wiring and learning. Checks with physical IR modules and full device testing of the new features are still pending.

**Long battery life:** Philips Hue specifies **at least two years** for the
Tap Dial’s CR2032 battery. This is a [manufacturer specification](https://www.philips-hue.com/en-gb/p/hue-tap-dial-switch/8719514440999);
actual battery life depends on use. No DialCaptain long-term measurement is
available yet.

**Small USB power supply:** The ESP needs continuous power; a small, stable
**5 V USB supply is sufficient**. A high-power fast charger is not required.
Actual power consumption has not been measured yet.

No Hue Bridge, RoonPilot or extra computer service is needed. Roon mode still
needs Roon Server; BluOS, WiiM and Sonos connect directly to the player.
The RME profile requires an RME Bridge and DAC.
DialCaptain sends control commands and does not play audio itself.

## Setup

The [USB installer](https://mermayer.github.io/DialCaptain/firmware/) previews both options for a future release. A compatible update keeps Wi-Fi, pairing, profiles and IR commands. A confirmed fresh installation erases the entire ESP. [Export a backup for the same ESP first](https://mermayer.github.io/DialCaptain/guide/#backup) and keep it private. The preview has no access to USB devices or files.

The [guide](https://mermayer.github.io/DialCaptain/guide/#usb) covers installation, Wi-Fi, Roon Server selection and first pairing. On a working device, open web configuration by holding button 4 on the Tap Dial for eight seconds and releasing it (the default), or by holding BOOT on the running ESP for three seconds. The ESP LED flashes amber. The page closes after ten minutes of inactivity. Audio control continues.

## More devices and future extensions

DialCaptain can in principle be extended to other network players, amplifiers
and audio equipment from additional manufacturers if they provide a **REST API**
with suitable control commands, reachable from the ESP. The API determines the
available functions, such as volume, play/pause, sources or presets, and the
access requirements.

Each additional system needs an integration to be implemented and tested on
the device. Suitable test devices are currently the main missing resource.
The devices and combinations listed above are the ones currently supported.

## Project pages

This repository contains the [English](https://mermayer.github.io/DialCaptain/) and [German](https://mermayer.github.io/DialCaptain/de/) guides, project pages, media and enclosure STL files.

## Enclosure

The STL drafts contain a case, lid and two foot variants. Print one case,
one lid and four feet of your chosen type, check fit and prepare the files
in your own slicer. Printer-specific G-code is not distributed.

## License

Copyright © 2026 Senior Coder. Senior Coder-authored material uses the
**DialCaptain Personal-Use Binary License 1.0**, following the same licensing
model as RoonPilot. It permits free private, noncommercial use of the official,
unmodified firmware on supported hardware. Settings backups and private
enclosure printing are expressly permitted. Redistribution, modifications and
commercial use need separate written permission, subject to independent
third-party rights and mandatory statutory rights.

The [license page and complete terms](https://mermayer.github.io/DialCaptain/license/)
explain permitted use, enclosure printing and third-party rights.

## Questions and support

Please report questions and problems in [GitHub Issues](https://github.com/mermayer/DialCaptain/issues)
with the version, mode and exact error. Keep backup files and Wi-Fi credentials private.

A hobby project by Senior Coder. Entirely optional support:
[Send Me a Coffee](https://buy.stripe.com/6oU3cw0eV0hC5nbdlX2Fa00) · [Buy Me a Coffee](https://buymeacoffee.com/mermayer).
