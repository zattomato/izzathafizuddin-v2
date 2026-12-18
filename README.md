# Izzat Hafizuddin’s portfolio

[Visit the portfolio](https://personal-website-izzath.web.app/) · [View the deployment history](https://github.com/zattomato/izzathafizuddin-v2/actions/workflows/firebase-hosting.yml)

This is the second version of my personal website. It brings together my work experience, the businesses I’ve helped build and projects from hackathons and innovation competitions.

Two projects on the site show how I use software to solve everyday problems. I built the point-of-sale system for [SenjaBrew MY](https://www.instagram.com/senjabrew.my/), a café I co-founded in Cyberjaya. At PayHack 2024, my team built Kira-Kira AI, a personal finance assistant that speaks Malay, Mandarin and Tamil.

The monochrome batik borders are a small tribute to my Malay Malaysian heritage.

## Run locally

The site uses React, TypeScript, Joy UI and Vite. Use Node.js 24 to match GitHub Actions. You can run the site without a Firebase account.

```sh
git clone https://github.com/zattomato/izzathafizuddin-v2.git
cd izzathafizuddin-v2/frontend
npm ci
npm run dev
```

Open the local URL printed by Vite. Run the following commands from `frontend/`.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the source with ESLint |
| `npm audit --audit-level=high` | Check dependencies and fail on high or critical advisories |
| `npm run build` | Type-check the app and build the static site in `dist/` |
| `npm run preview` | Serve the most recent production build locally |

## Find your way around

- [Home.tsx](frontend/src/pages/Home.tsx) sets the section order, spacing and fade-in timing.
- [Experience](frontend/src/components/Experience.tsx), [Hobbies](frontend/src/components/Hobbies.tsx) and [Competitions](frontend/src/components/Competitions.tsx) contain the portfolio entries.
- [App.css](frontend/src/App.css) controls the page styling and [batik borders](frontend/src/assets/batik-border.svg).

## Releases

Development happens on `dev`. The [GitHub Actions workflow](.github/workflows/firebase-hosting.yml) checks pushes and pull requests targeting `dev` or `prod`. A push to `prod` or a manual run on `prod` publishes the checked build to Firebase Hosting and compares the live homepage with the generated HTML.

Maintainers can find the [one-time Firebase setup](docs/firebase-hosting.md) in the deployment guide.

## License

[MIT](LICENSE)
