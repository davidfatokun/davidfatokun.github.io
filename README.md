# David Fatokun’s portfolio

[My portfolio](https://davidfatokun.github.io/) showcases my IT and web support experience, education and software projects. It supports light and dark themes and respects reduced-motion preferences.

Built with React 19, React Router 7 and Vite 8. GitHub Pages serves static HTML for Home, About, Contact Me and the custom 404 page.

## Run locally

Use npm with Node.js 24 LTS or Node.js 22.13+ on the 22.x line. Run these commands in the project root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000/) and keep the terminal running. `npm start` works too. If port 3000 is busy, Vite exits. Stop the other server or run `npm run dev -- --port 3001`.

## Where to edit

Each folder in [src/components](src/components/) pairs `index.jsx` for content and behavior with `index.css` for styling and responsive layouts.

| Component                                    | What to change                                                        |
| -------------------------------------------- | --------------------------------------------------------------------- |
| [Home](src/components/Home/)                 | Introduction, portrait and About button                               |
| [About](src/components/About/)               | Biography, work experience, education, projects, skills and interests |
| [Contact](src/components/Contact/)           | Form fields, validation, reCAPTCHA and spam filtering                 |
| [Layout](src/components/Layout/)             | Navigation, theme switch, social links, page loader and footer        |
| [AnimatedText](src/components/AnimatedText/) | Letter and word animations, hover effects and page entrances          |

Edit shared colors, typography and buttons in [src/App.css](src/App.css). The portrait lives in [src/assets/images](src/assets/images/) and the browser tab icon is [src/assets/images/favicon.svg](src/assets/images/favicon.svg).

To add a page, create its component folder and register it in the `pages` array in [src/App.jsx](src/App.jsx). Use a path with a trailing slash, such as `/about/`. Navigation, routing and the [static build](scripts/) all use that list. Update the navigation expectations in [tests/App.test.jsx](tests/App.test.jsx) too.

## Contact form

[FormSubmit](https://formsubmit.co/documentation) routes messages using a public ID that keeps the recipient address out of the page. The form uses hosted reCAPTCHA and a honeypot.

The default ID is in [vite.config.js](vite.config.js), so no environment file is required. **Local submissions use the configured inbox.** To disable sending during development, add this line to `.env.development.local` in the project root and restart Vite.

```dotenv
FORMSUBMIT_ID=
```

To override the default, set `FORMSUBMIT_ID` in `.env.local` or the build environment, then restart or rebuild. Use only the public ID from the confirmation email. Anyone can read this value in the built site.

## Check changes

| Command             | What it does                                                                          |
| ------------------- | ------------------------------------------------------------------------------------- |
| `npm run lint`      | Checks the app, tests and build scripts with ESLint                                   |
| `npm test`          | Runs the [tests](tests/) without sending email                                        |
| `npm run build`     | Generates `dist/` and checks for exposed email addresses and missing CAPTCHA settings |
| `npm run predeploy` | Runs lint, tests and the production build locally                                     |
| `npm run preview`   | Serves the latest build at the URL printed in the terminal                            |

## Publish to GitHub Pages

Use `main` for source code. Configure GitHub Pages to serve the root of `master`, where `npm run deploy` publishes `dist/`.

1. Run `npm run predeploy` and inspect the result with `npm run preview`.
2. Review `git status` and commit the intended source files, including new component folders and any lockfile changes. Git ignores generated builds, dependencies, local environment files and editor settings.
3. Push the source and publish the site from the project root.

   ```sh
   git push origin main
   npm run deploy
   ```

4. Once GitHub Pages updates, open `/about/` and `/contact/` directly. Send a test message from the published contact form and confirm it reaches the intended inbox.
