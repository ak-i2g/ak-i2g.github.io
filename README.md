# Illusion Interactive

Static studio website for GitHub Pages. No install or build step is needed.

## Local preview

From the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000 and refresh after editing.

Studio styling is shared through `assets/studio.css`. The game page keeps its own theme. Brand asset notes are in `assets/brand/README.md`.

## Project inquiry form

The Services page sends project inquiries to the **Illusion project inquiries** form in Formspree, with notifications sent to `akil@illusioninteractive.games`. If the form is replaced, update the `action` on `#inquiry-form` in `services/index.html` with the public endpoint from the new form’s Integration tab.

The Services page also offers a direct email link. After changing the endpoint, submit a test from the served page and confirm that it appears in Formspree and arrives in the recipient’s inbox.
