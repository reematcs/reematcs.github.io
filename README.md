# reematcs.github.io

The source of my personal site, <https://reematcs.github.io>: my current projects and interests.

It is plain HTML and CSS, with one short script for the contact form and no build step, and it is served by GitHub Pages from the `main` branch.

- `index.html`: the page.
- `assets/css/site.css`: the stylesheet.
- `assets/rtm-3d-prints.vcf`: the R.T.M. contact file behind "Save my contact". Made by `make_vcard.py` in home-3dprinter (`projects/art/rtm-contact/`), which copies it here; do not edit it by hand.
- `robots.txt`: asks search engines to leave the contact file alone.
- `assets/js/contact.js`: the contact form's script. It writes the visitor's answers into a message and opens it in their own email app or in WhatsApp (the orders number); the site receives nothing.
- `assets/img/`: the pictures, which are renders and screenshots of my own projects. The exception is `sixth-finger.webp`, a rendering from a school project that I coached; it is shared under CC BY-NC-SA 4.0, and the designs it is adapted from are credited in its caption on the page.
- `assets/fonts/`: Atkinson Hyperlegible, JetBrains Mono, Caveat and a subset of Saira, under the SIL Open Font License. The license texts are in the same folder.

The site was built with an AI coding assistant; the content is mine.
