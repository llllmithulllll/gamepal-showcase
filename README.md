# GamePal for Android

GamePal’s showcase website takes visitors through eight screens in a fixed phone frame. Scroll through game discovery, giveaways, deals, the game library, friend pings, PC performance estimates, and appearance settings. The final screen lets visitors try all six accent palettes.

The previews use sample data. Prices, giveaways, and FPS estimates are illustrative. The site runs entirely in the browser without an app backend or API keys.

## Preview locally

Open [index.html](index.html) in a browser to explore the tour. To test automatic APK detection, serve the repository over HTTP. With Python 3 installed, run this from the repository root.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000). No build step or package installation is needed.

## Enable Android downloads

Until a release is available, the download buttons show an **APK coming soon** message. Choose one of these options when publishing a build.

- **Host the APK with the site.** Place `GamePal.apk` next to `index.html` and leave `apkUrl` empty. The filename is case-sensitive on many hosts. The site checks for the file with an HTTP `HEAD` request on page load.
- **Link to a hosted APK.** Set `apkUrl` at the top of [tour.js](tour.js) to the direct download URL. This overrides local detection. Use a URL visitors can access without signing in.

After deployment, refresh the page and test the download in a signed-out browser. For an external link, the file host controls whether the browser downloads the file or opens it.

## Deploy

Publish `index.html`, `style.css`, `tour.js`, `sky.js`, and the entire `assets/` directory to the same static site root. Include `GamePal.apk` if hosting the build alongside the site. Keep the directory structure intact so relative links work.

## Customize the tour

| File | What to edit |
| --- | --- |
| [index.html](index.html) | Navigation, FAQ, and download notice |
| [tour.js](tour.js) | Tour chapters, phone previews, sample data, palettes, and APK URL |
| [style.css](style.css) | Layout, phone frame, responsive styles, and screen transitions |
| [sky.js](sky.js) | Pixel landscape, parallax, stars, and animation controls |
| [assets/](assets/) | GamePal logo, game artwork, and Manrope font |

The pause button stops the animated background. The site starts with motion paused when the visitor prefers reduced motion.

## Credits

Game artwork comes from Steam store assets and belongs to the respective rights holders. Manrope is distributed under the [SIL Open Font License](assets/OFL.txt).
