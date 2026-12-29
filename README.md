# tycho.talk template

[![DOI](https://zenodo.org/badge/1448300505.svg)](https://zenodo.org/badge/latestdoi/1448300505)

Local editor for HTML slides, built on [reveal.js](https://revealjs.com/). Template for [tycho.talk](https://tycho.talk).

## A word from the authors

HTML presentations are greatly more expressive than any of the alternatives.

But editing raw HTML sucks.

So we built our own in-house editor, which combines the best ideas from PowerPoint, Keynote, and Beamer, all in one place.  
Minus all the bloat.

The slides (and editor) consist of a single [index.html](/index.html) file, which you open with a double click, from any machine (mobile too), without any requirements other than having a browser. The slides are themed to the [Beeson Group](https://beeson.princeton.edu/)'s colors. 

PRE-RELEASE: The template is currently still in beta. View the most up to date version of the template at [beeson-group.github.io/tycho-talk](https://beeson-group.github.io/tycho-talk/).

## Using this template

1. From GitHub, click the green 'Use this template' button on the top right corner of this repo's landing page, then 'Create a new repository'. I recommend naming your repository something like `talk-{name-of-your-talk}`. The name of the repository becomes part of the URL of the slides on GitHub Pages (where your repo's slides are automatically deployed).
2. In the new repository, go to Settings > Pages and set Source to 'GitHub Actions'. You only do this once. From then on, every push to `main` deploys your slides.
3. (Optional) Modify `README.md` of the new repository with information about your talk, overwriting the text you are reading right now.
4. Clone the new repository, and double-click the launcher for your system: `run-macos.command`, `run-windows.cmd`, or `run-linux.sh` (you need [Node.js](https://nodejs.org/) 20 or later). The first run downloads the theme, and then opens the editor. After that, editing works offline.
5. Once the theme is downloaded, you can also create and edit your slides without the launcher: open `index.html` (at the root of this repository) in your favorite browser. Then, press the `e` key on your keyboard (or add `?edit` to the address). This will enter editor mode.
6. When you are happy, click on the save button, which overwrites your repository's local `index.html`. We also support exports to PDF (File > Export To > PDF… while in editor mode).

Want to work on the same deck with others, at the same time? Double-click the launcher in your talk folder, press Share, connect to your group's relay, and send the link around. Everyone edits live from their own browser, with no accounts and no paid service, and every edit lands in your local `index.html`.

## Updating the theme

Your talk keeps the version of the theme it was made with, written as `themeVersion` in `project.json`, so a new release never changes your slides by surprise. To update, change `themeVersion` to [the new version](https://github.com/beeson-group/tycho/releases) and double-click the launcher again. The folders `theme/`, `brand/`, and `.agents/skills/` are replaced at each update, so keep your own files out of them.

## Editing with agents

This repo contains an [AGENTS.md](/AGENTS.md) for this purpose.

## Presenting

To present your slides, click on the Present button at the top of your editor. This will enter presentation mode.

Rest the mouse at the bottom edge of the window for a moment to magnify the progress line into a scrubber (on a phone or a tablet, rest a finger on the bottom edge, slide it along the scrubber, and lift it on the slide you want).

## Contributing

The editor and the theme are developed in [beeson-group/tycho](https://github.com/beeson-group/tycho/tree/main/talk), under `talk/`. If you want to help us with improving this tool, start there.

## License

The code itself and the `beeson` theme are [AGPL-3.0](/LICENSE), copyright of the tycho.talk Authors listed in [AUTHORS](/AUTHORS). The slides of a talk made with them are not covered by this license, as written in the exception for talks in [NOTICE](/NOTICE). The Princeton and group logo in `brand/` are trademarks and are NOT COVERED by this license. See `brand/NOTICE.md`, downloaded with the theme, for more information.
