# puppeteer-script
Script to test it out reCaptcha V3 functionality.

Run: `npm install` then `npm run test:demo` (app should be up at the URL in `test-script.ts`).

Puppeteer does not use your system Chrome/Chromium by default; `postinstall` downloads the pinned Chrome into `~/.cache/puppeteer`. If you used `npm install --ignore-scripts`, run `npm run browsers:install` once.
