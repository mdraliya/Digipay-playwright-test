import { test, expect } from '@playwright/test';
import { HowWeWorkPage } from '../../pages/howwework.js';

test.describe('DigiPay How We Work Page', () => {

    let howWeWorkPage;

    test.beforeEach(async ({ page }) => {
        howWeWorkPage = new HowWeWorkPage(page);
        await howWeWorkPage.gotoHowWeWorkPage();
    });

    // PAGE LOAD TESTS

    test('TC-HWW001 - Verify How We Work page loads', async () => {
        await howWeWorkPage.verifyPageURL();
        await expect(howWeWorkPage.heroHeading).toBeVisible();
    });


    test('TC-HWW002 - Verify page title', async () => {
        await howWeWorkPage.verifyPageTitle();
    });


    // NAVIGATION TESTS
  
    test('TC-HWW003 - Verify main navigation links', async () => {
        await howWeWorkPage.verifyNavigationVisible();

        await expect(howWeWorkPage.getStartedLink).toBeVisible();
    });


    test('TC-HWW004 - Verify About Us navigation works', async ({ page }) => {
        await howWeWorkPage.clickAboutUs();

        await expect(page).toHaveURL(/about-us/);
    });


    test('TC-HWW005 - Verify Contact Us navigation works', async ({ page }) => {
        await howWeWorkPage.clickContactUs();

        await expect(page).toHaveURL(/contact-us/);
    });


    test('TC-HWW006 - Verify Home navigation works', async ({ page }) => {
        await howWeWorkPage.clickHome();

        await expect(page).toHaveURL(
            /https:\/\/digipay\.niswee\.com\/?$/
        );
    });


    // HERO SECTION TESTS

    test('TC-HWW007 - Verify hero heading and description', async () => {
        await expect(howWeWorkPage.heroHeading).toBeVisible();

        await expect(
            howWeWorkPage.heroDescription
        ).toBeVisible();
    });


    // THREE-STEP SECTION TESTS

    test('TC-HWW008 - Verify all three steps are displayed', async () => {
        await howWeWorkPage.verifyThreeSteps();
    });


    test('TC-HWW009 - Verify Download the App heading', async () => {
        await howWeWorkPage.verifyHeading('Download the App');
    });


    test('TC-HWW010 - Verify Complete Your Profile heading', async () => {
        await howWeWorkPage.verifyHeading('Complete Your Profile');
    });


    test('TC-HWW011 - Verify Live Your Best Life heading', async () => {
        await howWeWorkPage.verifyHeading('Live Your Best Life');
    });


    // PAYMENT PLATFORM TESTS

    test('TC-HWW012 - Verify payment platform section headings', async () => {
        await howWeWorkPage.verifyPaymentPlatformSections();
    });


    test('TC-HWW013 - Verify Secure Digital Payments for Nepal', async () => {
        await howWeWorkPage.verifyHeading(
            'Secure Digital Payments for Nepal'
        );
    });


    test('TC-HWW014 - Verify Unified Digital Payment Ecosystem', async () => {
        await howWeWorkPage.verifyHeading(
            'Unified Digital Payment Ecosystem'
        );
    });


    test('TC-HWW016 - Verify Trusted Reliable Payment Infrastructure', async () => {
        await howWeWorkPage.verifyHeading(
            'Trusted & Reliable Payment Infrastructure'
        );
    });

    

    // INFRASTRUCTURE TESTS

    test('TC-HWW018 - Verify infrastructure section headings', async () => {
        await howWeWorkPage.verifyInfrastructureSections();
    });

    test('TC-HWW017 - Verify Infrastructure you can trust', async () => {
        await howWeWorkPage.verifyHeading(
            'Infrastructure you can trust'
        );
    });

    test('TC-HWW019 - Verify NRB Compliance Certified heading', async () => {
        await howWeWorkPage.verifyHeading(
            'NRB Compliance Certified'
        );
    });


    test('TC-HWW020 - Verify High Resilience heading', async () => {
        await howWeWorkPage.verifyHeading('High Resilience');
    });


    test('TC-HWW021 - Verify Zero-Trust Security heading', async () => {
        await howWeWorkPage.verifyHeading('Zero-Trust Security');
    });


    // CTA TESTS
    test('TC-HWW023 - Verify Get DigiPay Now CTA is visible', async () => {
        await expect(
            howWeWorkPage.getDigiPayNowLink
        ).toBeVisible();
    });
  

 // PAYMENT ACCORDION TESTS

test('TC-HWW024 - Verify three payment accordion items exist', async () => {
    await expect(howWeWorkPage.paymentAccordions).toHaveCount(3);
});

test('TC-HWW025 - Verify first payment accordion is open by default', async () => {
    await expect(howWeWorkPage.securePaymentsAccordion).toHaveAttribute(
        'open',
        ''
    );
});

test('TC-HWW026 - Verify second accordion opens when clicked', async () => {
    await howWeWorkPage.openUnifiedEcosystemAccordion();

    await expect(howWeWorkPage.unifiedEcosystemAccordion).toHaveAttribute(
        'open',
        ''
    );
});

test('TC-HWW027 - Verify third accordion opens when clicked', async () => {
    await howWeWorkPage.openPaymentInfrastructureAccordion();

    await expect(howWeWorkPage.paymentInfrastructureAccordion).toHaveAttribute(
        'open',
        ''
    );
});

test('TC-HWW028 - Verify first accordion can be collapsed', async () => {
    const accordion = howWeWorkPage.securePaymentsAccordion;

    if (await accordion.evaluate(element => element.open)) {
        await accordion.locator('summary').click();
    }

    await expect(accordion).not.toHaveAttribute('open', '');
});


});