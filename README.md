# GamePal for Android

GamePal’s showcase website takes visitors through eight screens in a fixed phone frame. Scroll through game discovery, giveaways, deals, the game library, friend pings, PC performance estimates, and appearance settings. The final screen lets visitors try all six accent palettes.

The previews use sample data. Prices, giveaways, and FPS estimates are illustrative. The site runs entirely in the browser without an app backend or API keys.

## Preview locally

Open [index.html](index.html) in a browser to explore the tour. You can also serve the repository over HTTP. With Python 3 installed, run this from the repository root.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000). No build step or package installation is needed.

## Android downloads and web app

The download buttons point to the [latest Android APK](https://github.com/llllmithulllll/Free-Game_hub/releases/latest/download/app-release.apk). Attach a file named `app-release.apk` to each public release of `llllmithulllll/Free-Game_hub` and mark it as the latest release. GitHub updates the destination automatically. If the asset name changes, update both download links in [index.html](index.html). The tour reads the header link for its download button.

**Open web app** launches [GamePal in the browser](https://free-game-hub.thakurmithlesh988.workers.dev/) in a new tab.

## Deploy

For the [Cloudflare showcase](https://gamepal-showcase.thakurmithlesh988.workers.dev/), run `npx wrangler deploy` from the repository root. Wrangler runs `node build.cjs` to copy the site into `dist/`. For automatic deployments, connect the Worker to this repository's `main` branch in Cloudflare Workers Builds and use `npx wrangler deploy` as the deploy command.

Publish `index.html`, `style.css`, `tour.js`, `sky.js`, and the entire `assets/` directory to the same static site root. Keep the directory structure intact so relative links work.

## Customize the tour

| File | What to edit |
| --- | --- |
| [index.html](index.html) | Navigation, FAQ, and APK links |
| [tour.js](tour.js) | Tour chapters, phone previews, sample data, palettes, and web app URL |
| [style.css](style.css) | Layout, phone frame, responsive styles, and screen transitions |
| [sky.js](sky.js) | Pixel landscape, parallax, stars, and animation controls |
| [assets/](assets/) | GamePal logo, game artwork, and Manrope font |

The pause button stops the animated background. The site starts with motion paused when the visitor prefers reduced motion.

## Credits

Game artwork comes from Steam store assets and belongs to the respective rights holders. Manrope is distributed under the [SIL Open Font License](assets/OFL.txt).
