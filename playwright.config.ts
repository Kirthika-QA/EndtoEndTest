const { defineConfig } = require('@playwright/test');
 
module.exports = defineConfig({
  testDir: './tests',
  reporter: 'html',
 
  use: {
    browserName: 'chromium',
    channel: 'chrome',   // ✅ Use installed Chrome
    headless: false,
  },
 
  projects: [
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        channel: 'chrome',
      },
    },
  ],
});