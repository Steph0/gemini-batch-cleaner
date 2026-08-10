import { expect, test } from './fixtures';

test.describe('Background Service Worker', () => {
  test('exists and is running', async ({ background }) => {
    expect(background).toBeTruthy();
    expect(background.url()).toMatch(/^chrome-extension:\/\/[a-z]+\/.*$/);
  });
});
