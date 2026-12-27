import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        coverage: {
            provider: 'istanbul'
        },
        browser: {
            enabled: true,
            headless: true,
            // use the installed Chrome, so no browser has to be downloaded
            provider: playwright({ launchOptions: { channel: 'chrome' } }),
            instances: [{ browser: 'chromium' }]
        }
    }
});
