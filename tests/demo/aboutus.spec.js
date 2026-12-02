
import { test, expect } from '@playwright/test';
import { AboutUsPage } from '../../pages/aboutus.js';

test.describe('DigiPay About Us Page Tests', () => {
    let aboutPage;

    test.beforeEach(async ({ page }) => {
        aboutPage = new AboutUsPage(page);
        await aboutPage.gotoAboutUsPage();
    });

    // 1. Verify About Us page loads
    test('Verify About Us page loads successfully', async ({ page }) => {
        await expect(page).toHaveURL(
            'https://digipay.niswee.com/about-us/'
        );

        await expect(aboutPage.heroHeading).toBeVisible();
    });

    // 2. Verify all main navigation links
    test('Verify main navigation links are visible', async () => {
        await expect(aboutPage.homeLink).toBeVisible();
        await expect(aboutPage.aboutUsLink).toBeVisible();
        await expect(aboutPage.howWeWorkLink).toBeVisible();
        await expect(aboutPage.contactUsLink).toBeVisible();
        await expect(aboutPage.getStartedLink).toBeVisible();
    });

    // 3. Verify hero heading and content
    test('Verify About Us hero section', async () => {
        await expect(aboutPage.heroHeading).toBeVisible();

        await aboutPage.verifyContent(
            'A next-generation digital wallet and payment services provider'
        );

        await aboutPage.verifyContent(
            'secure, reliable, and user-friendly financial solutions'
        );
    });

    // 4. Verify purpose section
    test('Verify Purpose section heading', async () => {
        await expect(aboutPage.purposeHeading).toBeVisible();

        await aboutPage.verifyContent(
            'The foundations behind every product decision'
        );
    });

    // 5. Verify Vision content
    test('Verify Vision heading and content', async () => {
        await expect(aboutPage.visionHeading).toBeVisible();

        await aboutPage.verifyContent(
            'compliance-driven innovation and trusted technology partnerships'
        );
    });

    // 6. Verify Mission content
    test('Verify Mission heading and content', async () => {
        await expect(aboutPage.missionHeading).toBeVisible();

        await aboutPage.verifyContent(
            'secure, inclusive, and reliable digital financial infrastructure'
        );
    });

    // 7. Verify Values content
    test('Verify Values heading and content', async () => {
        await expect(aboutPage.valuesHeading).toBeVisible();

        await aboutPage.verifyContent(
            'Integrity, trust, compliance, and innovation'
        );
    });

    // 8. Verify Board of Directors section
    test('Verify Board of Directors section', async () => {
        await expect(aboutPage.boardHeading).toBeVisible();

        await aboutPage.verifyContent('Pranam Dhoj Joshi');
        await aboutPage.verifyContent('Chairman, Board of Directors');
        await aboutPage.verifyContent('Ritu Karmacharya');
        await aboutPage.verifyContent('Director');
    });

    // 9. Verify Executive Management Team
    test('Verify Executive Management Team section', async () => {
        await expect(aboutPage.executiveTeamHeading).toBeVisible();

        await aboutPage.verifyContent('Surendra B Shrestha');
        await aboutPage.verifyContent('Chief Executive Officer');
        await aboutPage.verifyContent('Atmaram Thapa');
        await aboutPage.verifyContent('Chief Finance Officer');
        await aboutPage.verifyContent('Saurav Shrestha');
        await aboutPage.verifyContent('Dy. Chief Business Officer');
        
    });

    // 10. Verify Get In Touch CTA
    test('Verify Get In Touch link', async () => {
        await expect(aboutPage.getInTouchLink).toBeVisible();

        await expect(aboutPage.getInTouchLink).toHaveAttribute(
            'href',
            /.+/
        );
    });

    // 11. Verify How We Work CTA
    test('Verify hero How We Work link', async () => {
        await expect(aboutPage.heroHowWeWorkLink).toBeVisible();

        await aboutPage.clickHeroHowWeWork();

        await expect(aboutPage.page).toHaveURL(/how-we-work/);
    });

    // 12. Verify Get DigiPay Now CTA
    test('Verify Get DigiPay Now link', async () => {
        await expect(aboutPage.getDigiPayNowLink).toBeVisible();

        await expect(aboutPage.getDigiPayNowLink).toHaveAttribute(
            'href',
            /.+/
        );
    });


    // 13. Verify bottom CTA heading and description
    test('Verify bottom Get DigiPay Now section', async () => {
        await aboutPage.getDigiPayNowLink.scrollIntoViewIfNeeded();

        await expect(
            aboutPage.page.getByRole('heading', {
                name: 'Everything you need, in one wallet.',
                exact: true
            })
        ).toBeVisible();

        await expect(aboutPage.getDigiPayNowLink).toBeVisible();

        await aboutPage.verifyContent(
            'From everyday bills to sending money'
        );
    });
});
