import { test } from "playwright/test"
import { Page, expect } from "playwright/test";
import { LoginPage } from "@pages/LoginPage";

// dotenv
import * as dotenv from "dotenv"
dotenv.config()

test.describe("Sebagai Superadmin, saya dapat mengelola Events", async () => {
  let login: LoginPage

  test.beforeEach(async ({ page }) => {
    login = new LoginPage(page)
    await login.navigate()
    await login.login(process.env.SUPERADMIN_EMAIL, process.env.SUPERADMIN_PASSWORD)
  })

  test("Sebagai Superadmin, saya dapat membuat data Events", async () => {
  })
})

