# IM1-Lieblingsgegenstand
Interaktive Medien 1 | Projektarbeit Lieblingsgegenstand
FHGR

---

Karabiner - Fabio Krieger

## Responsive Version

- `index.html` zum Ansehen öffnen. Für einen Test wie auf dem Hosting den Ordner über einen lokalen HTTP-Server öffnen.
- Unter 768 CSS-Pixeln öffnet der Button unten rechts die Vollbildnavigation. Ab 768 CSS-Pixeln bleibt die Kopfzeilennavigation sichtbar.
- `css/style.css`: Layout, Breakpoint und bestehende Hell-/Dunkel-Farbvariablen. Die Positionen der Hotspots stehen beim jeweiligen Button als Prozentwerte (`--point-x`, `--point-y`).
- `js/mobile-menu.js`: Öffnen, Schliessen und Rückgabe des Tastaturfokus. `js/theme-toggle.js`: gemeinsamer Zustand für Menü und Footer (Dunkel als Standard, eine gespeicherte Auswahl bleibt bestehen). `js/button-clicks.js`: unveränderte Original-Logik für die drei Hotspots und ihre `.active`-Klasse.
- `img/karabiner.png` wird unverändert und ohne Drehung angezeigt.
- Das Kontaktformular hat weiterhin keinen Versanddienst. Dieses Update ändert nur das Layout und die Beschriftung des Formulars.
