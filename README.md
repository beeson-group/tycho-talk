# tycho.talk template

[![DOI](https://zenodo.org/badge/1448300505.svg)](https://zenodo.org/badge/latestdoi/1448300505)

Local editor for HTML talks, built on [reveal.js](https://revealjs.com/). Template for [tycho.talk](https://tycho.talk).

## A word from the authors

HTML presentations are greatly more expressive than any of the alternatives.

But editing raw HTML sucks.

So we built our own in-house editor, which combines the best ideas from PowerPoint, Keynote, and Beamer, all in one place.  
Minus all the bloat.

The slides (and editor) consist of a single [index.html](/index.html) file, which you open with a double click, from any machine (mobile too), without any requirements other than having a browser. The talks are themed to the [Beeson Group](https://beeson.princeton.edu/)'s colors. 

PRE-RELEASE: The template is currently still in beta. View the most up to date version of the template at [beeson-group.github.io/tycho-talk](https://beeson-group.github.io/tycho-talk/).

## Setup

1. From GitHub, click the green 'Use this template' button on the top right corner of this repo's landing page, then 'Create a new repository'. I recommend naming your repository something like `talk-{name-of-your-talk}`. The name of the repository becomes part of the URL of the slides on GitHub Pages (where your repo's slides are automatically deployed).
2. In the new repository, go to Settings > Pages and set Source to 'GitHub Actions'. You only do this once. From then on, every push to `main` deploys your slides.
3. (Optional) Modify `README.md` of the new repository with information about your talk, overwriting the text you are reading right now.
4. Clone the new repository and navigate to its directory.
5. To start editing, double-click the launcher command for your operating system: `run-macos.command`, `run-windows.cmd`, or `run-linux.sh` (you need [Node.js](https://nodejs.org/) 20 or later). On first run this downloads the theme. After that, the same command works for editing offline. Once the theme is downloaded, you can also edit your slides without the launcher command: open `index.html` (at the root of this repository) in your favorite browser. Then, press the `e` key on your keyboard (or add `?edit` to the address in the URL bar). This will enter editor mode.
6. When you are happy, click on the save button, which overwrites your repository's local `index.html`. We also support exports to PDF and PPTX (File > Export To > {PDF, PPTX} while in editor mode).

## Editing with agents

To create custom backdrops, animations, or other effects you want in your slides, ask your favorite agent.

Collaboration with agents is _encouraged_ to unleash the full expressive power of HTML.

If you don't have access to a coding agent, however, do not worry: you will be able to do everything you know how to do in PowerPoint/Keynote from our editor mode, including creating new slides, modifying, moving, and resizing text boxes or titles, setting up steps to determine the order of appearance of your slide elements in the talk, and a lot more.

You will also be able to accomplish what other slide editor apps do NOT enable you to do: edit LaTeX source directly from the slide they appear on, edit and animate code in code boxes, render custom QR codes from a URL, and, again, a lot more.

## Presenting

To present your slides, click on the Present button at the top of your editor. This will enter presentator mode. You can also press `p`. To go back to editor mode, press `e`.

## Contributing

The editor and the theme are developed in [beeson-group/tycho](https://github.com/beeson-group/tycho/tree/main/talk), under `talk/`. If you want to help us with improving this tool, start there.

## License

The code itself and the `beeson` theme are [AGPL-3.0](/LICENSE), copyright of the tycho.talk Authors listed in [AUTHORS](/AUTHORS). The talks themselves are an exception, see [NOTICE](/NOTICE). The Princeton and group logo in `brand/` are trademarks and are NOT COVERED by this license. See `brand/NOTICE.md`, downloaded with the theme, for more information.
