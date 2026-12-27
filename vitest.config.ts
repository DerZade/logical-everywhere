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
            provider: playwright(),
            instances: [
                {
                    browser: 'chromium',
                    // use the installed Chrome, so it does not have to be downloaded
                    provider: playwright({
                        launchOptions: { channel: 'chrome' }
                    })
                },
                { browser: 'firefox' },
                { browser: 'webkit' }
            ]
        }
    }
});
