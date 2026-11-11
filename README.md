# Gruppenzeit

Eine schlichte Timer-App für Gruppenarbeiten im Unterricht. Die Lehrperson wählt eine Gesamtdauer von 1 bis 240 Minuten. Die Klassenansicht zeigt die verbleibende Arbeitszeit und Hinweise zur aktuellen Phase.

## Ablauf

1. Auftrag verstehen — 10 %
2. Rollen verteilen — 15 %
3. Ergebnis erarbeiten — 50 %
4. Ergebnis prüfen — 15 %
5. Abschluss vorbereiten — 10 %

Die Phasen wechseln automatisch. Der Timer lässt sich pausieren und im Vollbild anzeigen. Ein Neuladen der Seite beginnt eine neue Planung.

## Lokal starten

Repository herunterladen oder klonen und `dist/index.html` im Browser öffnen. Die App funktioniert offline und benötigt weder Installation noch Build-Schritt.

## Auf Vercel veröffentlichen

Dieses GitHub-Repository in Vercel importieren. Die enthaltene `vercel.json` konfiguriert die statische Auslieferung des Ordners `dist`. Es sind keine Umgebungsvariablen erforderlich. Bei einer GitHub-Verknüpfung können Änderungen am Hauptbranch automatisch veröffentlicht werden.

## Technik und Gestaltung

HTML, CSS und JavaScript ohne Framework oder Backend. Alle Zeitdaten bleiben im aktuellen Browserfenster. Die Klassenansicht ist zur Projektion gedacht.

Die Gestaltung orientiert sich an Visible Vibe mit Papiergrau, schwarzen Konturen, gelben Akzenten und der Schrift Excalifont. Excalifont stammt von Excalidraw und steht unter der SIL Open Font License 1.1. Die vollständige Schriftlizenz liegt in `dist/Excalifont-LICENSE.txt`.

Die Datei `.openai/hosting.json` beschreibt die zusätzliche Veröffentlichung auf Codex Sites.
