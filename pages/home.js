import { expect } from '@playwright/test';

export class HomePage {

    constructor(page) {
        this.page = page;

        // Main navigation links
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


        // Homepage headings
        this.heroHeading = page.getByRole('heading', {
            name: 'Money in Motion. Fast, Frictionless, Flexible.'
        });

        this.servicesHeading = page.getByRole('heading', {
            name: 'Everything you need, in one wallet',
            exact: true
        });

        this.transformingHeading = page.getByRole('heading', {
            name: 'Transforming Digital Payments in Nepal',
            exact: true
        });

        this.whyDigiPayHeading = page.getByRole('heading', {
            name: 'Why DigiPay'
        });

         this.keyStrengthsHeading = page.getByRole('heading', {
            name: 'Key Strengths'
        });

        this.customerOnboardingHeading = page.getByRole('heading', {
            name: 'Customer Onboarding Journey'
        });

        // Onboarding journey tabs
        this.customerButton = page.getByRole('tab', {
            name: 'Customer',
            exact: true
        });

        this.merchantButton = page.getByRole('tab', {
            name: 'Merchant',
            exact: true
        });

        this.agentButton = page.getByRole('tab', {
            name: 'Agent',
            exact: true
        });

        // Previous and Next navigation arrows
        // Index 0 = Customer
        // Index 1 = Merchant
        // Index 2 = Agent
        this.previousStepButtons = page.getByRole('button', {
            name: 'Previous Step',
            exact: true
        });

        this.nextStepButtons = page.getByRole('button', {
            name: 'Next Step',
            exact: true
        });

        //Get digipay button at the end
        this.getDigiPayNowButton = page.getByRole('link', {
            name: 'Get DigiPay Now',
            exact: true
        });


        // Step counter, for example: 1 / 9
        this.stepCounters = page.getByText(/^\d+\s*\/\s*9$/);

    }


    // Open homepage
    async gotoHomePage() {
        await this.page.goto('https://digipay.niswee.com/');
    }


    // Verify homepage headings
    async verifyHomePageHeadings() {
        await expect(this.heroHeading).toBeVisible();
        await expect(this.servicesHeading).toBeVisible();
        await expect(this.transformingHeading).toBeVisible();
        await expect(this.whyDigiPayHeading).toBeVisible();
    }


    // Verify main navigation links are visible
    async verifyNavigationLinks() {
        await expect(this.homeLink).toBeVisible();
        await expect(this.aboutUsLink).toBeVisible();
        await expect(this.howWeWorkLink).toBeVisible();
        await expect(this.contactUsLink).toBeVisible();
        await expect(this.getStartedLink).toBeVisible();
    }


    // Navigate using a main navigation link
    async clickNavigationLink(linkName) {

        const navigationLinks = {
            'Home': this.homeLink,
            'About Us': this.aboutUsLink,
            'How We Work': this.howWeWorkLink,
            'Contact Us': this.contactUsLink
        };

        const link = navigationLinks[linkName];

        if (!link) {
            throw new Error(`Unknown navigation link: ${linkName}`);
        }

        await link.click();
    }


    // Click Customer, Merchant, or Agent tab
   async selectOnboardingJourney(journey) {
    const journeyButtons = {
        'Customer': this.customerButton,
        'Merchant': this.merchantButton,
        'Agent': this.agentButton
    };

    const button = journeyButtons[journey];

    if (!button) {
        throw new Error(`Unknown onboarding journey: ${journey}`);
    }

    await button.waitFor({ state: 'visible', timeout: 10000 });
    await button.click();
}
    // Get the visible page text to compare onboarding content
    async getOnboardingContent() {
        return await this.page.locator('body').innerText();
    }


    // Click the Next Step arrow for a selected journey
    async clickNextStep() {
    await this.nextStepButtons.click();
    }

    // Click the Previous Step arrow for a selected journey
    async clickPreviousStep() {
    await this.previousStepButtons.click();
    }

    // Verify the current onboarding step
    async verifyStepCounter(journeyIndex, expectedStep) {
        await expect(
            this.stepCounters.nth(journeyIndex)
        ).toHaveText(`${expectedStep} / 9`);
    }

   async debugOnboardingArrows() {
    console.log(
        'Next Step buttons:',
        await this.nextStepButtons.count()
    );

    console.log(
        'Previous Step buttons:',
        await this.previousStepButtons.count()
    );

    for (let i = 0; i < await this.nextStepButtons.count(); i++) {
        console.log(
            `Next button ${i}:`,
            'Visible =', await this.nextStepButtons.nth(i).isVisible(),
            'Enabled =', await this.nextStepButtons.nth(i).isEnabled()
        );
    }
}

    //click Get DigiPay Now button for navigating to hero section
    async clickGetDigiPayNow() {
        await this.getDigiPayNowButton.scrollIntoViewIfNeeded();
        await this.getDigiPayNowButton.click();
    }
}