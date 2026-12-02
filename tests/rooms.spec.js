const { test, expect } = require('../fixtures');

test.describe('Rooms module', () => {
  test('shows the Our Rooms heading and all four room cards', { tag: '@smoke' }, async ({ roomsPage }) => {
    await expect(roomsPage.heading).toBeVisible();
    for (const name of ['Deluxe Room', 'Family Room', 'Suite Room', 'Standard Room']) {
      await expect.soft(roomsPage.roomTitle(name)).toBeVisible();
    }
    await expect(roomsPage.viewRoomLinks).toHaveCount(4);
  });

  test('shows the correct price and bed details', async ({ roomsPage }) => {
    await expect.soft(roomsPage.price('₱2,499')).toBeVisible();
    await expect.soft(roomsPage.price('₱4,299')).toBeVisible();
    await expect.soft(roomsPage.price('₱5,999')).toBeVisible();
    await expect.soft(roomsPage.price('₱1,899')).toBeVisible();
    await expect.soft(roomsPage.page.getByText('1 Queen Bed')).toBeVisible();
    await expect.soft(roomsPage.page.getByText('1 King Bed')).toBeVisible();
  });

  test('carousel next and previous buttons work', async ({ roomsPage }) => {
    await expect(roomsPage.nextButton).toBeEnabled();
    await expect(roomsPage.prevButton).toBeEnabled();
    await roomsPage.goNext();
    await roomsPage.goPrev();
    await expect(roomsPage.roomTitle('Deluxe Room')).toBeVisible();
  });

  test('has one navigation dot per room', async ({ roomsPage }) => {
    await expect(roomsPage.dots).toHaveCount(4);
  });

  test('View Room on the Deluxe card opens its details page', async ({ roomsPage, page }) => {
    await roomsPage.openRoom(0);
    await expect(page).toHaveURL(/\/room\/1$/);
  });

  test('selecting the Suite Room with its dot, then viewing it, opens room 3', async ({ roomsPage, page }) => {
    await roomsPage.selectRoomByDot('Suite Room');
    await roomsPage.openRoom(2);
    await expect(page).toHaveURL(/\/room\/3$/);
  });
});