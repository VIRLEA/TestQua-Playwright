class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder('Username...');
    this.passwordInput = page.getByPlaceholder('Password...');
    this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
    this.homeHeading = page.getByRole('heading', { name: /find a room/i });
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(username, password) {
    await this.goto();
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    // Wait until we leave /login (successful login redirects away)
    await this.page.waitForURL((url) => !url.pathname.includes('login'));
    await this.homeHeading.waitFor();
  }
}

module.exports = { LoginPage };