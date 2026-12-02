import { test, expect } from '@playwright/test';
import { FooterPage } from '../../pages/footer.js';

test.describe('DigiPay Footer Tests', () => {
    let footerPage;

    test.beforeEach(async ({ page }) => {
        footerPage = new FooterPage(page);

        await page.goto('https://digipay.niswee.com/how-we-work/ ');
    });
   

   
    //Test 1: Verify the digipay logo navigates to home page
    test('Verify the digipay logo navigates to home page', async ({ page }) => {

        await footerPage.clickDigipayLogo();

        await expect(page).toHaveURL('https://digipay.niswee.com/');    
    })

    //Test 2: Verify the headings in the footer section
    test('Verify the headings in the footer section', async ({ page }) => { 
        await footerPage.verifyFooterHeadings();
    })

    //Test 3: Verify the Apple Store link in the footer section
    test('Verify the Apple Store link in the footer section', async ({ page }) => { 
        const newPage = await footerPage.clickAppleStoreLink();

        await expect(newPage).toHaveURL('https://www.apple.com/store'); 
         })
        
     //Test 4: Verify the Google Play link in the footer section
    test('Verify the Google Play link in the footer section', async ({ page }) => { 
        const newPage = await footerPage.clickGooglePlayLink();
        
        await expect(newPage).toHaveURL('https://play.google.com/store/games?hl=en'); 
         })

    // Test 5: Verify the "Quick Links" section in the footer
        test('Verify Quick Links - Home', async ({ page }) => {
    await footerPage.clickQuickHomeLink();

    await expect(page).toHaveURL('https://digipay.niswee.com/');
    }); 

    test('Verify Quick Links - About Us', async ({ page }) => {
        await footerPage.clickQuickAboutUsLink();

        await expect(page).toHaveURL(
            'https://digipay.niswee.com/about-us/'
        );
    });

    test('Verify Quick Links - How We Work', async ({ page }) => {
        await footerPage.clickQuickHowWeWorkLink();

        await expect(page).toHaveURL(
            'https://digipay.niswee.com/how-we-work/'
        );
    });

    test('Verify Quick Links - Terms & Conditions', async ({ page }) => {
        await footerPage.clickQuickTermsLink();

        await expect(page).toHaveURL(
            'https://digipay.niswee.com/terms-and-conditions/'
        );
    });


    // Test 6: Verify the contact email link in the footer section
    test('Verify Our Contact heading is visible', async ({ page }) => {
    await expect(footerPage.contactHeading).toBeVisible();
});

    test('Verify toll-free contact numbers', async ({ page }) => {
    await expect(footerPage.ntcNumber).toBeVisible();
    await expect(footerPage.ncellNumber).toBeVisible();
});

    test('Verify phone number links', async ({ page }) => {
    await expect(footerPage.ntcNumber).toHaveAttribute(
        'href',
        'tel:18105000114'
    );

    await expect(footerPage.ncellNumber).toHaveAttribute(
        'href',
        'tel:18102345555'
    );

    await expect(footerPage.landlineNumber1).toHaveAttribute(
        'href',
        'tel:9779707000800'
    );

    await expect(footerPage.landlineNumber2).toHaveAttribute(
        'href',
        'tel:97715417788'
    );
});

    test('Verify contact email', async ({ page }) => {
    await expect(footerPage.contactEmail).toBeVisible();

    await expect(footerPage.contactEmail).toHaveAttribute(
        'href',
        'mailto:info@digipay.com.np'
    );
});

test('Verify Grievance Officer heading and name', async ({ page }) => {
    await expect(footerPage.grievanceHeading).toBeVisible();

    await expect(footerPage.grievanceName).toHaveText(
        'Name: Atmaram Thapa'
    );
});

test('Verify Grievance Officer contact number', async ({ page }) => {
    await expect(footerPage.grievanceContact).toBeVisible();

    await expect(footerPage.grievanceContact).toHaveText('9705065626');

    await expect(footerPage.grievanceContact).toHaveAttribute(
        'href',
        'tel:9705065626'
    );
});

test('Verify Grievance Officer email', async ({ page }) => {
    await expect(footerPage.grievanceEmail).toBeVisible();

    await expect(footerPage.grievanceEmail).toHaveText(
        'grievance@digipay.com.np'
    );

    await expect(footerPage.grievanceEmail).toHaveAttribute(
        'href',
        'mailto:grievance@digipay.com.np'
    );
});

test('Verify NRB Grievance Portal link', async ({ page }) => {
    await expect(footerPage.nrbPortalLink).toBeVisible();

    await expect(footerPage.nrbPortalLink).toHaveAttribute(
        'href',
        'https://gunaso.nrb.org.np'
    );

    await expect(footerPage.nrbPortalLink).toHaveAttribute(
        'target',
        '_blank'
    );
});
    });