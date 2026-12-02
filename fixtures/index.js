const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { RoomsPage } = require('../pages/RoomsPage');
const { FaqPage } = require('../pages/FaqPage');
const { username, password } = require('../utils/testData');

const test = base.test.extend({
  // Logs in before the test starts
  loggedInPage: async ({ page }, use) => {
    await new LoginPage(page).login(username, password);
    await use(page);
  },
  roomsPage: async ({ loggedInPage }, use) => {
    await use(new RoomsPage(loggedInPage));
  },
  faqPage: async ({ loggedInPage }, use) => {
    await use(new FaqPage(loggedInPage));
  },
});

exports.test = test;
exports.expect = base.expect;