class RoomsPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Our Rooms' });
    this.viewRoomLinks = page.getByRole('link', { name: /view room/i });
    this.nextButton = page.getByRole('button', { name: 'Next room' });
    this.prevButton = page.getByRole('button', { name: 'Previous room' });
    this.dots = page.getByRole('button', { name: /^Go to .+ Room$/ });
  }

  roomTitle(name) {
    return this.page.getByRole('heading', { name, level: 3 });
  }

  price(amount) {
    return this.page.getByText(amount);
  }

  async goNext() {
    await this.nextButton.click();
  }

  async goPrev() {
    await this.prevButton.click();
  }

  async selectRoomByDot(name) {
    await this.page.getByRole('button', { name: `Go to ${name}` }).click();
  }

  async openRoom(index) {
    await this.viewRoomLinks.nth(index).click();
  }

  async goto() {
    await this.page.goto('/home');
  }
}

module.exports = { RoomsPage };