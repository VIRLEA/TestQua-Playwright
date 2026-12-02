const FAQ_ITEMS = [
  { q: 'What time is check-in?', a: 'Check-in starts at 2:00 PM.' },
  { q: 'What time is check-out?', a: 'Check-out is until 12:00 PM.' },
  { q: 'Is Wi-Fi available?', a: 'Complimentary Wi-Fi is available for guests during their stay.' },
  { q: 'Is parking available?', a: 'Parking is available for hotel guests, subject to available space.' },
  { q: 'Can I cancel my booking?', a: 'Cancellation conditions may depend on the reservation.' },
];

class FaqPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Frequently asked questions' });
  }

  question(text) {
    return this.page.getByRole('button', { name: text });
  }

  answer(text) {
    return this.page.getByText(text);
  }

  async scrollTo(text) {
    await this.question(text).scrollIntoViewIfNeeded();
  }

  async toggle(text) {
    await this.question(text).click();
  }

  async goto() {
    await this.page.goto('/home');
  }
}

module.exports = { FaqPage, FAQ_ITEMS };