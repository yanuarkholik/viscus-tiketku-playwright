import { Page, expect } from "playwright/test";

// dotenv
import * as dotenv from 'dotenv'
dotenv.config()

export class LoginPage {
  private readonly page: Page

  constructor(page: Page) {
    this.page = page
  }

  async navigate(): Promise<void> {
    // goto home page 
    await this.page.goto(process.env.HOST_STAGING)
    await this.page.waitForLoadState("networkidle")
  }

  async login(email: Text, password: Text): Promise<void> {
    // login function 
    const emailField = this.page.getByPlaceholder("Email Address")
    const passField = this.page.getByPlaceholder("Password")
    const buttonLogin = this.page.getByRole("button", { name: /continue/i })
    await emailField.fill(`${email}`)
    await passField.fill(`${password}`)
    await buttonLogin.click()

    // validasi halaman dashboard
    await this.page.waitForLoadState("networkidle")
    await expect(this.page.getByText("Dashboard")).toBeVisible()
  }
}
