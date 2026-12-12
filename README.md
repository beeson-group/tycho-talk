# slides

[![DOI](https://zenodo.org/badge/1448300505.svg)](https://zenodo.org/badge/latestdoi/1448300505)

Our all-in-one tool for building HTML slides, built on [reveal.js](https://revealjs.com/).

## A word from the authors

HTML slides are greatly more expressive than any of the alternatives.

But editing raw HTML sucks.

So we built our own in-house editor, which combines the best ideas from PowerPoint, Keynote, and Beamer, all in one place.  
Minus all the bloat.

The slides (and editor) consist of a single [index.html](/index.html) file, which you open with a double click, from any machine (mobile too), without any requirements other than having a browser. The theme next to it is downloaded once, the first time you run the launcher of your talk (see below). The slides are themed to the [Beeson Group](https://beeson.princeton.edu/)'s colors. 

PRE-RELEASE: The template is currently still in beta. View the most up to date version of the template at [beeson-group.github.io/tycho-talk](https://beeson-group.github.io/tycho-talk/).

## Using this template

1. From GitHub, click the green 'Use this template' button on the top right corner of this repo's landing page, then 'Create a new repository'. I recommend toggling 'Include all branches' off and naming your repository something like `talk-{name-of-your-talk}`. The name of the repository becomes part of the URL of the slides on GitHub Pages (where your repo's slides are automatically deployed), e.g. `https://{owner}.github.io/talk-{name-of-your-talk}/`, where `{owner}` is your GitHub username.
2. In the new repository, go to Settings > Pages and set Source to 'GitHub Actions'. You only do this once. From then on, every push to `main` deploys your slides.
3. (Optional) Modify `README.md` of the new repository with information about your talk, overwriting the text you are reading right now.
4. Clone the new repository, and double-click the launcher for your system: `run-macos.command`, `run-windows.cmd`, or `run-linux.sh` (you need [Node.js](https://nodejs.org/) 20 or later). The first run downloads the theme into `theme/`, `brand/`, and `styles/`, and then opens the editor. After that, editing works offline.
5. Once the theme is downloaded, you can also create and edit your slides without the launcher: open `index.html` (at the root of this repository) in your favorite browser. Then, press the `e` key on your keyboard. This will enter editor mode.
(This appends the text `?edit` to your browser tab's URL bar, e.g. `https://{owner}.github.io/talk-{name-of-your-talk}?edit`. You can reach the editor by typing this out manually too).
6. When you are happy, click on the save button, which overwrites your repository's local `index.html`. We also support exports to PDF (File > Export To > PDF… while in editor mode).

Want to work on the same deck with others, at the same time? Double-click the launcher in your talk folder, press Share, connect to your group's relay, and send the link around. Everyone edits live from their own browser, with no accounts and no paid service, and every edit lands in your local `index.html`. See [The synchronous editor](https://github.com/beeson-group/tycho/blob/main/talk/REFERENCE.md#the-synchronous-editor) for how it works.

## Updating the theme

Your talk keeps the version of the theme it was made with, written as `themeVersion` in `project.json`, so a new release never changes your slides by surprise. To update, change `themeVersion` to the new version and double-click the launcher again. The folders `theme/`, `brand/`, and `.agents/skills/` are replaced at each update, so keep your own files out of them. The theme is downloaded from the releases of [beeson-group/tycho](https://github.com/beeson-group/tycho/releases), and its reference is in `theme/REFERENCE.md`.

## Editing with agents

This tool was built with agents.

To create custom backdrops, animations, or other effects you want in your slides, ask your favorite agent. This repo contains an [AGENTS.md](/AGENTS.md) for this purpose.

Collaboration with agents is encouraged to unleash the full expressive power of HTML.  
We also have a few useful skills (downloaded by the launcher into `.agents/skills/`, with the theme) which your agent will automatically find and load if it thinks it appropriate.

If you don't have access to a coding agent, however, do not worry: you will be able to do everything you know how to do in PowerPoint/Keynote from our editor mode, including creating new slides, modifying, moving, and resizing text boxes or titles, setting up steps to determine the order of appearance of your slide elements in the presentation, and a lot more.

You will also be able to accomplish what other slide editor apps do NOT enable you to do: edit LaTeX boxes directly from the slide they appear on (which compile with one click), edit and animate code in code boxes the same way, set up custom QR codes with ease, show TikZ and pgfplots figures compiled by your own TeX installation in both themes and reveal them one part at a time, and, again, a lot more.

## Presenting

To present your slides, click on the Present button at the top of your editor. This will enter presentation mode. While in presentation mode, press `d` (or click on the top right toggle) to flip between dark and light themes, `s` to enter speaker view (with your notes), `p` to toggle on/off a pointer, `f` to enter (or leave) full screen mode (which hides the tabs and the address bar), and `o` for an overview of your slides. In the overview, swipe sideways with two fingers on your trackpad (or tilt your mouse wheel) to scroll through the slides, and click on one to jump to it. On a phone or a tablet, pinch closed to open the overview, and pinch open over a slide to jump to it. The theme defaults to dark. If you want your slides to default to light theme, add `?theme=light` to the address.

Title, section, and closing slides are never numbered, and the slides after the closing slide default to being the appendix, numbered A1, A2, and so on.

Rest the mouse at the bottom edge of the window for a moment to magnify the progress line into a scrubber (on a phone or a tablet, rest a finger on the bottom edge, slide it along the scrubber, and lift it on the slide you want). You can use the scrubber to jump to any numbered slide, forwards or backwards, so you never have to click through your entire presentation to go back to an earlier slide after a question. Click the name of a section to jump to its section slide. The scrubber also remembers the slide you jumped from and shows it with a small angle: click it to return to the exact step you left. You can time a rehearsal of your presentation, setting the total time you expect your presentation to last: the scrubber will then automatically show the target start time for each numbered slide. To access rehearsal mode or timestamp settings, open Play > Rehearse Timings while in editor mode.

You can go back to editor mode any time by pressing `e` while in presentation mode.

## Contributing

The editor and the theme are developed in [beeson-group/tycho](https://github.com/beeson-group/tycho/tree/main/talk), under `talk/`. If you want to help us with improving this tool, start there.

## License

The code itself and the `beeson` theme are [AGPL-3.0](/LICENSE), copyright of the tycho.talk Authors listed in [AUTHORS](/AUTHORS). The slides of a talk made with them are not covered by this license, as written in the exception for talks in [NOTICE](/NOTICE). The Princeton and group logo in `brand/` are trademarks and are NOT COVERED by this license. See `brand/NOTICE.md`, downloaded with the theme, for more information.
