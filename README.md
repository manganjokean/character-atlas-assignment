# Character Atlas — John Manganelli

Web technologies assignment: Bootstrap 5 + Vue 3, with Katakuri (One Piece), Aizen (Bleach), and Toji (Jujutsu Kaisen), as selected by John Manganelli.

## Public website and repository

- Website: https://manganjokean.github.io/character-atlas-assignment/
- Source: https://github.com/manganjokean/character-atlas-assignment
- Original standalone page: https://manganjokean.github.io/character-atlas-assignment/original-page/index.html

The GitHub Actions workflow runs the tests, builds the Vue application, and deploys `dist` to GitHub Pages on pushes to main. The original standalone pages are also included in that output.

## Run and build

Requires Node.js 22.12+ (Node 24 LTS recommended).

```sh
npm ci
npm run dev
```

Open the printed local URL. For a deployment:

```sh
npm test
npm run build
npm run preview
```

Upload **the contents of dist**, including assets and images, to a static web directory. All asset URLs are relative; Vue Router uses hash URLs, so no server rewrites are required. Do not open index.html directly from the filesystem.

## Assignment mapping

1. **Three CSS frameworks:** Bootstrap, Tailwind CSS, and Bulma are described in the Frameworks view, with strengths, tradeoffs, and official references. These are chosen examples, not a universal popularity ranking.
2. **API webpage:** the Characters view calls the required `https://api.jikan.moe/v4/top/anime` endpoint for a separate top-three anime feed. It also searches `/v4/characters?q=…` for the selected characters. The anime endpoint itself does not contain characters.
3. **Customization and author:** Bootstrap 5 is used through its actual CSS package, including responsive containers/grid, cards, buttons, navigation, forms, alerts, and spacing utilities. `src/style.css` customizes the visual design. The page displays John Manganelli. GitHub Pages replaces obi2 at the user's request.
4. **Three JavaScript frameworks:** Vue, Angular, and Svelte are described in the Frameworks view, with benefits, tradeoffs, and official references.
5. **SPA conversion:** anime, framework guide, and the previous developer-survey page are separate Vue Single-File Components inside one application shell, with Vue Router navigation and KeepAlive. Survey charts, year selection, categories, and filters are reactive Vue implementations, not iframes. The original standalone pages are retained under `public/original-page/`. `screenshots/` contains actual browser output.

## API behavior and verification limit

Verified MyAnimeList IDs: Katakuri 150775, Sousuke Aizen 1086, Touji Fushiguro 175543. IDs are checked before accepting search results, so similarly named characters are not silently substituted. Display name Toji follows the user's request; MyAnimeList uses Touji.

The API client spaces character searches apart, retries HTTP 429 and temporary server errors, applies an 8-second timeout, and exposes a Refresh button. The top-anime request is independent so a failure does not prevent character requests.

**During verification, Jikan timed out in both shell and browser requests.** The app therefore displayed the explicitly labeled curated profiles with real saved portraits verified from MyAnimeList. Those assets are not cached Jikan responses. No API statistics, ratings, favorites, or success results were invented. Live success paths and failure paths were verified with injected test responses; live successful Jikan responses could not be verified while the service was unavailable. Retry on the deployed page when Jikan is reachable.

## Sources and credits

- [Jikan API](https://docs.api.jikan.moe/)
- [Bootstrap](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
- [Tailwind CSS](https://tailwindcss.com/docs/styling-with-utility-classes)
- [Bulma](https://bulma.io/documentation/)
- [Vue](https://vuejs.org/guide/introduction.html)
- [Angular](https://angular.dev/overview)
- [Svelte](https://svelte.dev/docs/svelte/overview)

Portrait source URLs and profile links are recorded in `public/images/credits.json`. Character artwork belongs to its respective rights holders. The earlier Stack Overflow survey data and per-year sources remain included in the survey view and CSV. AI assistance: OpenAI ChatGPT/Codex helped with official-source research, code, conversion, tests, and screenshots.

## Structure

- `src/AnimeView.vue`: characters, image fallbacks, API states.
- `src/api.js`: API fetches, timeout, retry, ID matching, editorial fallbacks.
- `src/FrameworkView.vue`: CSS and JavaScript framework descriptions.
- `src/SurveyView.vue`: Vue conversion of the previous survey page.
- `src/main.js`, `src/App.vue`: app shell, router, state-preserving views.
- `src/survey-*.json`: prior survey data and analysis.
- `public/`: local images, credits, original pages, downloadable CSV.
- `test/api.test.js`: six tests for live-response mapping and failures.
- `scripts/build-original.mjs`: regenerates the original standalone anime/framework pages using the shared API client and framework text.
- `screenshots/`: output screenshots captured during browser testing.

## Updating the original pages

Run `node scripts/build-original.mjs` after changing shared API logic, framework descriptions, images, or styles, then run `npm run build`. The original survey directory is preserved separately. Neither original pages nor SPA require external framework CDNs at runtime; framework assets are bundled locally.
