
import { expect } from '@playwright/test';

export class AboutUsPage {
    constructor(page) {
        this.page = page;

        // Main navigation
        this.homeLink = page.getByRole('link', {
            name: 'Home',
            exact: true
        }).first();

        this.aboutUsLink = page.getByRole('link', {
            name: 'About Us',
            exact: true
        }).first();

        this.howWeWorkLink = page.getByRole('link', {
            name: 'How We Work',
            exact: true
        }).first();

        this.contactUsLink = page.getByRole('link', {
            name: 'Contact Us',
            exact: true
        }).first();

        this.getStartedLink = page.getByRole('link', {
            name: 'Get Started',
            exact: true
        }).first();

        // Hero section
        this.heroHeading = page.getByRole('heading', {
            name: 'Transforming Digital Payments in Nepal',
            exact: true
        });

        this.getInTouchLink = page.getByRole('link', {
            name: 'Get In Touch',
            exact: true
        });

        this.heroHowWeWorkLink = page.getByRole('link', {
            name: 'How We Work',
            exact: true
        }).last();

        // Purpose section
        this.purposeHeading = page.getByRole('heading', {
            name: 'Purpose, direction, and principles',
            exact: true
        });

        this.visionHeading = page.getByRole('heading', {
            name: 'Vision',
            exact: true
        });

        this.missionHeading = page.getByRole('heading', {
            name: 'Mission',
            exact: true
        });

        this.valuesHeading = page.getByRole('heading', {
            name: 'Values',
            exact: true
        });

        // Team sections
        this.boardHeading = page.getByRole('heading', {
            name: 'Board of Directors',
            exact: true
        });

        this.executiveTeamHeading = page.getByRole('heading', {
            name: 'Executive Management Team',
            exact: true
        });

        // Bottom CTA section
        this.getDigiPayNowLink = page.getByRole('link', {
            name: 'Get DigiPay Now',
            exact: true
        });

    }

    // Open About Us page
    async gotoAboutUsPage() {
        await this.page.goto(
            'https://digipay.niswee.com/about-us/'
        );
    }

    // Click main navigation links
    async clickHome() {
        await this.homeLink.click();
    }

    async clickAboutUs() {
        await this.aboutUsLink.click();
    }

    async clickHowWeWork() {
        await this.howWeWorkLink.click();
    }

    async clickContactUs() {
        await this.contactUsLink.click();
    }

    async clickGetStarted() {
        await this.getStartedLink.click();
    }

    // Hero section buttons
    async clickGetInTouch() {
        await this.getInTouchLink.click();
    }

    async clickHeroHowWeWork() {
        await this.heroHowWeWorkLink.click();
    }

    // Bottom CTA
    async clickGetDigiPayNow() {
        await this.getDigiPayNowLink.scrollIntoViewIfNeeded();
        await this.getDigiPayNowLink.click();
    }

    // Verify page heading
    async verifyHeading(heading) {
        await expect(
            this.page.getByRole('heading', {
                name: heading,
                exact: true
            }).first()
        ).toBeVisible();
    }

    // Verify page content
    async verifyContent(content) {
        await expect(
            this.page.getByText(content, {
                exact: false
            }).first()
        ).toBeVisible();
    }
}
