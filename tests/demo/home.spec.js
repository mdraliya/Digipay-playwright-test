import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/home.js';


test.describe('DigiPay Home Page Tests', () => {

    let homePage;


    // Open homepage before every test
    test.beforeEach(async ({ page }) => {

        homePage = new HomePage(page);

        await homePage.gotoHomePage();

    });


    // Test 1: Verify homepage headings
    test('Verify homepage headings', async () => {

        await homePage.verifyHomePageHeadings();

    });


    // Test 2: Verify all main navigation links
    test('Verify main navigation links are visible', async () => {

        await homePage.verifyNavigationLinks();

    });


    // Test 3: Verify Home navigation
    test('Verify Home navigation link', async ({ page }) => {

        await homePage.clickNavigationLink('Home');

        await expect(page).toHaveURL(
            'https://digipay.niswee.com/'
        );

    });


    // Test 4: Verify About Us navigation
    test('Verify About Us navigation link', async ({ page }) => {

        await homePage.clickNavigationLink('About Us');

        await expect(page).toHaveURL(
            'https://digipay.niswee.com/about-us/'
        );

    });


    // Test 5: Verify How We Work navigation
    test('Verify How We Work navigation link', async ({ page }) => {

        await homePage.clickNavigationLink('How We Work');

        await expect(page).toHaveURL(
            'https://digipay.niswee.com/how-we-work/'
        );

    });


    // Test 6: Verify Contact Us navigation
    test('Verify Contact Us navigation link', async ({ page }) => {

        await homePage.clickNavigationLink('Contact Us');

        await expect(page).toHaveURL(
            'https://digipay.niswee.com/contact-us/',
            { timeout: 10000 }
        );

    });


    // Test 7: Verify onboarding Next and Previous arrows
    test('Verify onboarding navigation arrows', async () => {

    // Verify initial step
    await homePage.verifyStepCounter(0, 1);

    // Click Next Step
    await homePage.clickNextStep();

    // Verify step advances
    await homePage.verifyStepCounter(0, 2);

    // Click Previous Step
    await homePage.clickPreviousStep();

    // Verify step returns to the beginning
    await homePage.verifyStepCounter(0, 1);

});

// Test Customer, Merchant and Agent onboarding tabs
test('Debug onboarding elements', async ({ page }) => {
    await page.goto('https://digipay.niswee.com/');

    const heading = page.getByRole('heading', {
        name: 'Customer Onboarding Journey'
    });

    await heading.scrollIntoViewIfNeeded();

    console.log(
        'Customer text count:',
        await page.getByText('Customer', { exact: true }).count()
    );

    console.log(
        'Customer buttons:',
        await page.getByRole('button', { name: /Customer/i }).count()
    );

    console.log(
        'Customer tabs:',
        await page.getByRole('tab', { name: /Customer/i }).count()
    );

    console.log(
        'Customer links:',
        await page.getByRole('link', { name: /Customer/i }).count()
    );
});

// Test Next and Previous arrows
test('Verify onboarding Next and Previous arrows', async () => {

    // Start from Customer journey
    await homePage.selectOnboardingJourney('Customer');

    // Verify initial step
    await homePage.verifyStepCounter(0, 1);

    // Click Next
    await homePage.clickNextStep();

    // Verify step advances
    await homePage.verifyStepCounter(0, 2);

    // Click Previous
    await homePage.clickPreviousStep();

    // Verify step returns to 1
    await homePage.verifyStepCounter(0, 1);
});

test('Verify onboarding journey tabs change content', async ({ page }) => {
    await homePage.selectOnboardingJourney('Customer');
    const customerContent = await homePage.getOnboardingContent();

    await homePage.selectOnboardingJourney('Merchant');
    const merchantContent = await homePage.getOnboardingContent();

    expect(merchantContent).not.toBe(customerContent);

    await homePage.selectOnboardingJourney('Agent');
    const agentContent = await homePage.getOnboardingContent();

    expect(agentContent).not.toBe(merchantContent);
});



test('Verify Get DigiPay Now button navigates to hero section', async ({ page }) => {
    await homePage.getDigiPayNowButton.scrollIntoViewIfNeeded();
    await homePage.clickGetDigiPayNow();

    await expect(
        page.getByRole('heading', {
            name: 'Money in Motion. Fast, Frictionless, Flexible.'
        })
    ).toBeVisible();
});

});