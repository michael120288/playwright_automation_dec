import { test , chromium, expect } from '@playwright/test';

// it.describe('FORM PAGE',() => {
//     test.beforeEach(async () => {
//         console.log('Before each test')
//     })
//     test.afterEach(async () => {
//         console.log('After each test')
//     })
//     test.afterAll(async () => {
//         console.log('After all tests')
//     })
//     test('Test 1',()=>{
//         console.log('Test 1')
//     })
//     test('Test 2',()=>{
//         console.log('Test 2')
//     })
// })

//DRY - Don't Repeat Yourself

test.describe('FORM PAGE',() => {
    test('Fill the form', async ({ page }) => {
        // const browser = await chromium.launch()
        // const context = await browser.newContext()
        // const page = await context.newPage()
        await page.pause()
        await page.goto('https://www.lambdatest.com/selenium-playground/input-form-demo')
        await page.locator('#name').fill('Mike Smith')
        //await page.fill('#name', 'Mike Smith')// both are same
        await page.locator("[class='w-full border border-gray-90 text-size-14 rounded mt-10 px-10 py-5'][type='email']")
        .pressSequentially("mike@example.com", {delay: 200})
        await page.locator("input[placeholder=Password]").fill("Test@1234")
        await page.locator("[for=\"companyname\"] ~ input#company")
        .fill("LambdaTest")
        await page.selectOption('select[name=\'country\']', { label: 'United States' })
        await page.locator('label:has-text("City") ~ input#inputCity').fill('Orlando')
        await page.locator('label:has-text("website") ~ input#websitename').fill('www.lambdatest.com')
        await page.getByPlaceholder('Address 1').fill('1234 Sample Street')
        await page.getByPlaceholder('Address 2').fill('1234 Sample Street')
        await page.getByRole('textbox', { name: "Zip Code" }).fill('32801')
        await page.getByRole('textbox', { name: "State" }).fill('Florida')
        await page.getByRole('button', {name : 'Submit'}).click()
        await expect(page.locator('h2:has-text("Input form validations")')).toBeVisible()
        await page.pause()
    })
})