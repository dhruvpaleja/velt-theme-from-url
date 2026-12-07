# Velt theme from a URL

Job sample by Dhruv Paleja for Velt's Frontend Engineer role. Not made by or for Velt.

Velt's `velt-customize` plugin turns a Figma design into a themed comment UI, and its docs say it currently requires Figma. This is the no-Figma path: point a script at a live app and get Velt CSS variables back.

```
pip install playwright && playwright install chromium
python tools/velt_from_url.py https://www.sendtrumpet.com https://flyr.com > themes.json
```

It reads the biggest coloured button, the main background, the body text colour, the corner radius and the font, then writes `--velt-light-mode-*`, `--velt-dark-mode-*`, radius and font tokens. All names come from Velt's CSS variables reference. White or black button text is picked by contrast.

The site in `src/` shows the results for seven real homepages. Its comment box is a hand-built mock wired to the same token names, not the Velt SDK.

Live page: https://dhruvpaleja.github.io/velt-theme-from-url/
