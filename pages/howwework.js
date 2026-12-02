import { expect } from '@playwright/test';

export class HowWeWorkPage {
    constructor(page) {
        this.page = page;

        // MAIN NAVIGATION LOCATORS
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


        // HERO SECTION LOCATORS
        
        this.heroHeading = page.getByRole('heading', {
            name: 'Your Money, Made Simple',
            exact: true
        }).first();

        this.heroDescription = page.getByText(
            'Experience a smarter, more convenient way to manage your money with DigiPay.',
            { exact: false }
        ).first();

        // THREE-STEP SECTION
        
        this.step1Heading = page.getByRole('heading', {
            name: 'Download the App',
            exact: true
        });

        this.step2Heading = page.getByRole('heading', {
            name: 'Complete Your Profile',
            exact: true
        });

        this.step3Heading = page.getByRole('heading', {
            name: 'Live Your Best Life',
            exact: true
        });


        // PAYMENT PLATFORM SECTION  
        this.securePaymentsHeading = page.getByRole('heading', {
            name: 'Secure Digital Payments for Nepal',
            exact: true
        });

        this.unifiedPlatformHeading = page.getByRole('heading', {
            name: 'Unified Digital Payment Ecosystem',
            exact: true
        });

        this.settlementHeading = page.getByRole('heading', {
            name: 'Trusted & Reliable Payment Infrastructure',
            exact: true
        });

        this.governanceHeading = page.getByRole('heading', {
            name: 'Infrastructure you can trust',
            exact: true
        });
            

        // INFRASTRUCTURE SECTION
       
        this.infrastructureHeading = page.getByRole('heading', {
            name: 'Infrastructure you can trust',
            exact: true
        });

        this.nrbComplianceHeading = page.getByRole('heading', {
            name: /NRB Compliance Certified/i
        });

        this.highResilienceHeading = page.getByRole('heading', {
            name: 'High Resilience',
            exact: true
        });

        this.zeroTrustHeading = page.getByRole('heading', {
            name: 'Zero-Trust Security',
            exact: true
        });

        // CALL-TO-ACTION LOCATORS

        this.getDigiPayNowLink = page.getByRole('link', {
            name: 'Get DigiPay Now',
            exact: true
        }).first();

        // PAYMENT ACCORDION LOCATORS
        this.paymentAccordions = page.locator(
            'details[data-element_type="e-accordion-item"]'
        );

        this.securePaymentsAccordion = this.paymentAccordions.nth(0);

        this.unifiedEcosystemAccordion = this.paymentAccordions.nth(1);

        this.paymentInfrastructureAccordion = this.paymentAccordions.nth(2);

    }


    // PAGE ACTIONS

    async gotoHowWeWorkPage() {
        await this.page.goto(
            'https://digipay.niswee.com/how-we-work/'
        );
    }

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

    async clickGetInTouch() {
        await this.getInTouchLink.click();
    }

    async clickGetDigiPayNow() {
        await this.getDigiPayNowLink.scrollIntoViewIfNeeded();
        await this.getDigiPayNowLink.click();
    }

    async clickNextArrow() {
        await expect(this.nextArrow.first()).toBeVisible();
        await this.nextArrow.first().click();
    }

    async clickPreviousArrow() {
        await expect(this.previousArrow.first()).toBeVisible();
        await this.previousArrow.first().click();
    }


    // REUSABLE ASSERTIONS
    async verifyPageURL() {
        await expect(this.page).toHaveURL(
            'https://digipay.niswee.com/how-we-work/'
        );
    }

    async verifyPageTitle() {
        await expect(this.page).toHaveTitle(/How We Work|DigiPay/i);
    }

    async verifyHeading(heading) {
        await expect(
            this.page.getByRole('heading', {
                name: heading,
                exact: true
            }).first()
        ).toBeVisible();
    }

    async verifyContent(content) {
        await expect(
            this.page.getByText(content, {
                exact: false
            }).first()
        ).toBeVisible();
    }

    async verifyNavigationVisible() {
        await expect(this.homeLink).toBeVisible();
        await expect(this.aboutUsLink).toBeVisible();
        await expect(this.howWeWorkLink).toBeVisible();
        await expect(this.contactUsLink).toBeVisible();
    }

    async verifyThreeSteps() {
        await expect(this.step1Heading).toBeVisible();
        await expect(this.step2Heading).toBeVisible();
        await expect(this.step3Heading).toBeVisible();
    }

    async verifyPaymentPlatformSections() {
        await expect(this.securePaymentsHeading).toBeVisible();
        await expect(this.unifiedPlatformHeading).toBeVisible();
        await expect(this.settlementHeading).toBeVisible();
        await expect(this.governanceHeading).toBeVisible();
    }

    async verifyInfrastructureSections() {
        await expect(this.infrastructureHeading).toBeVisible();
        await expect(this.nrbComplianceHeading).toBeVisible();
        await expect(this.highResilienceHeading).toBeVisible();
        await expect(this.zeroTrustHeading).toBeVisible();
    }

    async verifyFooter() {
        await expect(this.footer).toBeVisible();
        await expect(this.quickLinksHeading).toBeVisible();
        await expect(this.ourContactHeading).toBeVisible();
        await expect(this.grievanceOfficerHeading).toBeVisible();
    }

    async getArrowCounts() {
        return {
            nextArrowCount: await this.nextArrow.count(),
            previousArrowCount: await this.previousArrow.count()
        };
    }

    // PAYMENT ACCORDION ACTIONS

async openSecurePaymentsAccordion() {
    if (!(await this.securePaymentsAccordion.evaluate(
        element => element.open
    ))) {
        await this.securePaymentsAccordion.locator('summary').click();
    }
}

async openUnifiedEcosystemAccordion() {
    if (!(await this.unifiedEcosystemAccordion.evaluate(
        element => element.open
    ))) {
        await this.unifiedEcosystemAccordion.locator('summary').click();
    }
}

async openPaymentInfrastructureAccordion() {
    if (!(await this.paymentInfrastructureAccordion.evaluate(
        element => element.open
    ))) {
        await this.paymentInfrastructureAccordion.locator('summary').click();
    }
}
}