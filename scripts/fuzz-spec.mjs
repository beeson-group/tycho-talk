import { always, extract } from '@antithesishq/bombadil';
import { actions } from '@antithesishq/bombadil/browser';

export { defaultActions, noConsoleErrors, noHttpErrorCodes, noUncaughtExceptions } from '@antithesishq/bombadil/browser/defaults';

export const deckKeys = actions(() => [37, 39, 32, 33, 34, 35, 36].map((code) => ({ PressKey: { code } })));

const deck = extract((state) => {
  const doc = state.document;
  const reveal = doc.querySelector('.reveal');
  const shown = [...doc.querySelectorAll('.reveal .slides section.present')].filter((section) => !section.querySelector('section'));
  const images = [...doc.querySelectorAll('.reveal .slides section.present img')].filter((img) => img.complete && img.getClientRects().length > 0);
  return {
    ready: reveal?.classList.contains('ready') ?? false,
    theme: doc.documentElement.dataset.theme ?? '',
    present: shown.length,
    overflow: doc.documentElement.scrollWidth - doc.documentElement.clientWidth,
    deck: reveal ? reveal.getBoundingClientRect().right - state.window.innerWidth : 0,
    toggle: (() => {
      const box = doc.querySelector('.theme-switch')?.getBoundingClientRect();
      return box ? { left: box.left, top: box.top, right: box.right, bottom: box.bottom } : null;
    })(),
    width: state.window.innerWidth,
    height: state.window.innerHeight,
    broken: images.filter((img) => img.naturalWidth === 0).map((img) => img.currentSrc || img.src),
  };
});

const ready = () => deck.current.ready;

export const one_slide_is_shown = always(() => !ready() || deck.current.present === 1);

export const theme_is_dark_or_light = always(() => !ready() || deck.current.theme === 'dark' || deck.current.theme === 'light');

export const no_broken_images = always(() => !ready() || deck.current.broken.length === 0);

export const no_horizontal_overflow = always(() => !ready() || (deck.current.overflow <= 1 && deck.current.deck <= 1));

export const theme_switch_stays_in_view = always(() => {
  if (!ready()) return true;
  const box = deck.current.toggle;
  return box !== null && box.left >= 0 && box.top >= 0 && box.right <= deck.current.width + 1 && box.bottom <= deck.current.height + 1;
});
