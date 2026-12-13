# AGENTS.md

This repository is the template of tycho.talk, the tool of the Beeson group for talks as HTML slides on reveal.js, or a talk made from it. The rules for agents are in the file `theme/AGENTS.md`, which is downloaded by the launcher with the theme and the skills, and is not committed. When `theme/AGENTS.md` is missing, run `node fetch-theme.mjs`, which needs Node.js 20 or later and the network. Read `theme/AGENTS.md` before you change anything in the talk. A rule written below the next line is a rule of this talk only, and you follow it where the two files differ.

@theme/AGENTS.md

Verify: `npm run check`

The line above is the check of `theme/AGENTS.md`. It is repeated here because the check that is run at a hand-over is read from this file, not from an imported one.

After a change to the controls or the layout of the deck, run `npm run fuzz -- 60s`, which is not part of `npm run check`. Bombadil is then run on the deck with random keys and clicks, at a desktop and at a phone width.
