import puppeteer from 'puppeteer';

const TARGET_URL = 'http://localhost/demo';
const VISIT_COUNT = 100;
const DELAY_MS_BETWEEN_VISITS = 700;
const MS_TO_STAY_ON_PAGE = 700;
const VERBOSE = true;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

(async () => {
    const browser = await puppeteer.launch({ headless: false });
    try {
        for (let i = 1; i <= VISIT_COUNT; i++) {
            console.log(`Visit ${i}/${VISIT_COUNT}`);
            const context = await browser.createBrowserContext();
            const page = await context.newPage();

            if (VERBOSE) {
                page.on('framenavigated', (frame) => {
                    if (frame === page.mainFrame()) {
                        console.log(`  → ${frame.url()}`);
                    }
                });
                page.on('pageerror', (err) => {
                    const msg = err instanceof Error ? err.message : String(err);
                    console.warn(`  pageerror: ${msg}`);
                });
            }

            try {
                await page.goto(TARGET_URL, {
                    waitUntil: 'load',
                    timeout: 60_000,
                });

                if (MS_TO_STAY_ON_PAGE > 0) {
                    await sleep(MS_TO_STAY_ON_PAGE);
                }
            } finally {
                await page.close();
                await context.close();
            }
            if (i < VISIT_COUNT && DELAY_MS_BETWEEN_VISITS > 0) {
                await sleep(DELAY_MS_BETWEEN_VISITS);
            }
        }
    } finally {
        await browser.close();
    }
})();
