# Know Your Coffee

A walkable, hand-drawn coffee gallery for anyone unsure what to order. See what's in 18 drinks, layer by layer, then build them yourself.

**Live:** https://knowyourcoffeebysehaz.vercel.app · **Built by:** [Sehaz Nagpal](https://sehaznagpal.vercel.app) · [Case study](https://sehaznagpal.vercel.app/case-study/know-your-coffee)

![A character standing in front of a framed flat white in the gallery](docs/screenshot.png)

## Why I built it

Café menus are full of drinks that sound alike. I wanted a way to see what goes into each cup and make the next order easy.

## What it does

- Walk a gallery of 18 coffees, grouped into five wings, from a café door on the landing page.
- Look closer at any frame: the card flips to show the layers, a tip, and the drinks it often gets confused with.
- Search, use the map, or take the guided tour to get to a drink quickly.
- Keep every coffee you've looked at as a card in your bag.
- Test yourself in the testing room: pour a drink from the shelf, serve it, and get checked.

| Landing                                                      | Coffee card                           | Testing room                                                                          |
| ------------------------------------------------------------ | ------------------------------------- | ------------------------------------------------------------------------------------- |
| ![The hand-drawn café on the landing page](docs/landing.png) | ![The flat white card](docs/card.png) | ![The testing room with the ingredient shelf and an empty cup](docs/testing-room.png) |

## Design decisions

- **A gallery you walk through instead of a list:** it is slower to browse, but each drink gets a place, which makes it easier to remember.
- **Search, map and teleport:** nearby frames are a short walk, far ones are a quick teleport, so exploring never gets in the way of finding.
- **A testing room where you pour the drink:** building it asks more than picking an answer. Hints give the kind of drink and the number of ingredients, never their names.
- **Landscape only on phones:** it asks the visitor to turn their phone, but keeps the scene intact instead of squashing it.

## What I'd measure

The share of visitors who open a card and then try the testing room, and how often they get a drink right the first time. There is no analytics on the site yet.

## What I'd do differently

I'd design the phone layout from the start. It took many rounds of fixes.

## Built with

React, TypeScript, Vite, plain CSS and the Web Audio API. Art drawn in Figma, built with Claude Code.

## Run it locally

```bash
npm install
npm run dev
```

More in [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).

## License

The code is [MIT](LICENSE). The artwork, font and music are not: see [NOTICE.md](NOTICE.md).
