const { test, expect } = require('../fixtures');
const { FAQ_ITEMS } = require('../pages/FaqPage');

test.describe('FAQ module', () => {
  test('shows the FAQ heading and all five questions', { tag: '@smoke' }, async ({ faqPage }) => {
    await expect(faqPage.heading).toBeVisible();
    for (const { q } of FAQ_ITEMS) {
      await expect.soft(faqPage.question(q)).toBeVisible();
    }
  });

  // One generated test per question
  for (const { q, a } of FAQ_ITEMS) {
    test(`"${q}" opens to show its answer and closes again`, async ({ faqPage }) => {
      await faqPage.scrollTo(q);

      await test.step('answer starts collapsed', async () => {
        await expect(faqPage.answer(a)).not.toBeInViewport();
      });
      await test.step('clicking the question shows the answer', async () => {
        await faqPage.toggle(q);
        await expect(faqPage.answer(a)).toBeInViewport();
      });
      await test.step('clicking again hides the answer', async () => {
        await faqPage.toggle(q);
        await expect(faqPage.answer(a)).not.toBeInViewport();
      });
    });
  }

  test('can be opened with the keyboard', { tag: '@a11y' }, async ({ faqPage }) => {
    const item = faqPage.question('Is parking available?');
    await faqPage.scrollTo('Is parking available?');
    await item.focus();
    await expect(item).toBeFocused();
    await faqPage.page.keyboard.press('Enter');
    await expect(faqPage.answer('Parking is available for hotel guests')).toBeInViewport();
  });

  test.describe('on a mobile-sized screen', () => {
    test.use({ viewport: { width: 390, height: 844 } });

    test('questions can still be opened', async ({ faqPage }) => {
      await faqPage.scrollTo('What time is check-out?');
      await faqPage.toggle('What time is check-out?');
      await expect(faqPage.answer('Check-out is until 12:00 PM.')).toBeInViewport();
    });
  });
});