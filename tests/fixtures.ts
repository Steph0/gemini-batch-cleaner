import { test as base, chromium, type BrowserContext, type Worker } from '@playwright/test';
import path from 'path';

export const test = base.extend<{
  context: BrowserContext;
  background: Worker;
  extensionId: string;
}>({
  context: async ({}, use) => {
    const pathToExtension = path.resolve('.output/chrome-mv3');
    const context = await chromium.launchPersistentContext('', {
      channel: 'chromium',
      args: [
        `--disable-extensions-except=${pathToExtension}`,
        `--load-extension=${pathToExtension}`
      ],
    });
    await use(context);
    await context.close();
  },

  background: async ({ context }, use) => {
    const worker = context.serviceWorkers()[0] || await context.waitForEvent('serviceworker');
    await use(worker);
  },

  extensionId: async ({ background }, use) => {
    const extensionId = background.url().split('/')[2];
    
    if(!extensionId) {
        throw new Error("Tests could not find unpacked extension");
    }

    await use(extensionId);
  },
});

export { expect } from '@playwright/test';