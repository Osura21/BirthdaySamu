# For Samu, with love

A pearl-white and soft lilac birthday experience for Samudi, made by Osura. It opens immediately with a personalized birthday greeting, blooming flowers, an emoji shower, and gentle fireworks. All 57 supplied photos are included in the memory box, with an original music-box melody, an interactive 3D heart, floating photo cards, a personal letter, and a birthday wish surprise.

## Run locally

```sh
npm install
npm run assets
npm run dev
```

Open the local URL Vite prints. On the same Wi-Fi, open the network URL on a phone.

## Build

```sh
npm run build
npm run preview
```

Deploy the generated `dist` folder to any static web host. No server, database, account, or API key is needed. The site is not published automatically.

## Personalize

- Edit the letter and reasons in `src/content.js`.
- The displayed birthday is January 7; no age or countdown becomes outdated.
- Original photos are preserved in `images/`. `npm run assets` creates optimized WebP copies and the photo manifest. Published copies have their metadata removed.
- Fonts are already bundled in `public/fonts/`; no Google request is needed when viewing the site.
- Sound is enabled by default and attempts to play on opening. When a browser blocks audible autoplay, the first tap or keyboard interaction starts the music. Both sound buttons control the same soundtrack; muting stays respected until explicitly enabled again. The music is synthesized locally.
- The birthday entrance appears whenever the page opens, without a countdown or date lock. The replay link brings it back. Reduced-motion settings keep the greeting and flowers visible without moving rain or fireworks.

The full photo viewer supports keyboard arrows and touch swipes. Dialogs support Escape and focus containment. The site respects reduced motion, pauses animation outside the viewport, and falls back to a CSS heart if WebGL is unavailable.
