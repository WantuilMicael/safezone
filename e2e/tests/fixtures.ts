import { test as base } from '@playwright/test';

const MAP_TILE = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64'
);

export const test = base.extend({
  page: async ({ page }, use) => {
    // The OpenStreetMap servers must not be used by automated tests
    await page.route('https://tile.openstreetmap.org/**', (route) =>
      route.fulfill({ contentType: 'image/png', body: MAP_TILE })
    );
    await use(page);
  },
});

export { expect } from '@playwright/test';
