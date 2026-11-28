# Love

An animated heart made of glowing particles. The website has no visible text, buttons or color controls.

## Run locally

Open `index.html` in a modern browser. The site is static and requires no dependencies or build step.

## GitHub Pages

In this repository, open **Settings → Pages** and set:

- Source: **Deploy from a branch**
- Branch: **main**
- Folder: **/ (root)**

The website is published at <https://lizziies.github.io/love/> after the Pages deployment finishes.

## Küstenflair – Ferienwohnung in Sellin

Im Ordner [`kuestenflair/`](kuestenflair/) liegt die Website der Ferienwohnung **Küstenflair** im Haus Waldidyll (Sellin, Rügen).
Nach dem Veröffentlichen ist sie unter <https://lizziies.github.io/love/kuestenflair/> erreichbar.

### Eigene Fotos einfügen

Fotos einfach mit genau diesen Dateinamen in `kuestenflair/bilder/` legen (JPG, am besten quer, ca. 1600 px breit):

| Datei | Motiv |
| --- | --- |
| `wohnzimmer.jpg` | Wohn- & Essbereich (wird auch groß in „Die Wohnung“ gezeigt) |
| `kueche.jpg` | Küche |
| `schlafzimmer.jpg` | Schlafzimmer |
| `bad.jpg` | Bad |
| `terrasse.jpg` | Terrasse |
| `haus.jpg` | Haus Waldidyll von außen |
| `sauna.jpg` | Sauna |
| `strand.jpg` | Strand von Sellin |

Fehlt ein Foto, zeigt die Seite automatisch eine gezeichnete Illustration. Weitere Bilder oder andere Titel lassen sich oben in `kuestenflair/script.js` in der Liste `PHOTOS` eintragen.
