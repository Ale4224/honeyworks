# Honeyworks

[**Play Honeyworks**](https://ale4224.github.io/honeyworks/)

Start with one bee and build a self-running colony across four illustrated meadows. To play offline, save [the standalone edition](https://ale4224.github.io/honeyworks/Honeyworks.html) to your device and open it in a browser.

## Playing

- Hold the hive or buy bees to gather honey. Flower Patches grow pollen. The lightning button gives a short burst of production.
- Follow the chest through 21 quests. Tap a producer’s picture to see its milestones or pause a mill or factory. The trophy holds additional challenges.
- Buy upgrades with honey and pollen. Orders earn royal jelly. In the Lab, unlock managers, couriers and automatic Honey Rush, then adjust their spending with the sliders beside the shop title.
- After building a Bee House, try the optional flower trail in each meadow. Connect the bee and flowers by rotating tiles. Each completed trail gives a season bonus.
- Crown your queen to finish the campaign. Keep playing or start a new season with all research, spare jelly and another 50% of base production.

Progress saves in browser storage, with up to 8 hours of offline simulation or 24 hours with Winter Stores. Use **Settings → Export save** before moving the file, changing browsers or clearing site data. Use **Import save** to resume elsewhere. Browser storage for local files varies by browser. Music is optional and sound effects start after the first interaction.

## Development

Use Node.js 22.12 or newer and npm. Run `npm ci` once.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite for development |
| `npm run build` | Produce the static site in `dist/` and an offline `Honeyworks.html` |
| `npm test` | Run the economy, save and puzzle tests |
| `npm run balance` | Simulate two playing styles and a second season through victory |
| `npm run test:ui` | Build and test the interface, mobile layout, victory, offline loading and saving in Chromium |

For the UI tests install Chromium with `npx playwright install chromium` or set `CHROME` to an existing executable. These tests run against local build artifacts.

The game simulation lives in `src/engine.js` and uses elapsed seconds and discrete boundaries for production, orders, automation and boosts. The balance simulation uses the same actions available to players and does not rely on puzzle rewards. The hand-drawn SVG illustrations live under `src/`. Web Audio synthesizes the score and effects. The build includes license notices for the fonts and runtime libraries.

## Publishing

A push to `main` runs the tests, builds the game and publishes the contents of `dist/` along with the standalone edition to GitHub Pages. You can also run **Publish Honeyworks** manually from the Actions tab.
