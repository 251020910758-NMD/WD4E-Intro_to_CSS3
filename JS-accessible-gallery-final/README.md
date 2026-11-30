# Accessible Interactive Gallery — JavaScript Final Project

Based on the prior Interactive Photo Gallery assignment, this version includes exactly six illustrations and meaningful alt text.

- The body's `onload` calls `addTabFocus()`, which uses a for loop to set `tabindex="0"` on all six `figure` elements.
- Each figure handles `onmouseover`, `onmouseleave`, `onfocus` and `onblur`.
- `upDate(this)` reads the nested image alt and src then updates the preview's text and background.
- `unDo()` restores the empty background `url("")` and original text.
- Try hovering, then use Tab and Shift+Tab to navigate the figures.
- The page also provides a visible-on-focus skip link and explicit keyboard focus styling.

After publishing, check the live URL with [W3C](https://validator.w3.org/), [WAVE](https://wave.webaim.org/) and the axe DevTools browser extension. This README does not claim they have been run.
