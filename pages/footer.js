import { expect } from '@playwright/test';

export class FooterPage {

    constructor(page) {
        this.page = page;
    
        this.digipayLogo = page.locator('a.dp-footer__logo');

        this.appleStoreLink = page.locator('a.dp-store-badge--apple');
         
       // Quick Links section in the footer
        this.quickLinks = page.locator(
            'nav[aria-labelledby="dp-footer-quick-links"]'
        );

        // Links inside Quick Links
        this.quickHomeLink = this.quickLinks.getByRole('link', {
            name: 'Home',
            exact: true
        });

        this.quickAboutUsLink = this.quickLinks.getByRole('link', {
            name: 'About us',
            exact: true
        });

        this.quickHowWeWorkLink = this.quickLinks.getByRole('link', {
            name: 'How We Work',
            exact: true
        });

        this.quickTermsLink = this.quickLinks.getByRole('link', {
            name: 'Terms & Conditions',
            exact: true
        });

        // Our Contact section
        this.footerContact = page.locator('.dp-footer__column--footer-contact');

        this.contactHeading = this.footerContact.getByRole('heading', {
            name: 'Our Contact'
        });

        this.ntcNumber = this.footerContact.getByRole('link', {
            name: '18105000114'
        });

        this.ncellNumber = this.footerContact.getByRole('link', {
            name: '18102345555'
        });

        this.landlineNumber1 = this.footerContact.locator(
            'a[href="tel:9779707000800"]'
        );

        this.landlineNumber2 = this.footerContact.locator(
            'a[href="tel:97715417788"]'
        );

        this.contactEmail = this.footerContact.getByRole('link', {
            name: 'info@digipay.com.np'
        });

        // Grievance Officer section
        this.grievanceSection = page.locator(
            '.dp-footer__column--footer-grievance'
        );

        // Grievance Officer heading
        this.grievanceHeading = this.grievanceSection.getByRole('heading', {
            name: 'Grievance Officer'
        });

        // Officer name
        this.grievanceName = this.grievanceSection.locator('p').filter({
            hasText: 'Name: Atmaram Thapa'
        });

        // Contact number
        this.grievanceContact = this.grievanceSection.locator(
            'a[href="tel:9705065626"]'
        );

        // Email address
        this.grievanceEmail = this.grievanceSection.locator(
            'a[href="mailto:grievance@digipay.com.np"]'
        );

        // NRB Grievance Portal link
        this.nrbPortalLink = this.grievanceSection.getByRole('link', {
            name: 'NRB Grievance Portal'
        });
    
    } 
    
    async clickDigipayLogo() {
        await this.digipayLogo.click();
    }   

    async verifyFooterHeadings() {
        const footerHeading1 = this.page.getByRole('heading', {
            name: 'Quick Links '
        });
        await expect(footerHeading1).toBeVisible();

        const footerHeading2 = this.page.getByRole('heading', {
            name: 'Our Contact'
        });
        await expect(footerHeading2).toBeVisible(); 
        
        const footerHeading3 = this.page.getByRole('heading', {
            name: 'Grievance Officer'
        });
        await expect(footerHeading3).toBeVisible(); 
    }

    async clickAppleStoreLink() {
        const newPagePromise = this.page.waitForEvent('popup');
        await this.appleStoreLink.click();
        const newPage = await newPagePromise;
        return newPage;

        
    }

    async clickGooglePlayLink() {
        const googlePlayLink = this.page.locator('a.dp-store-badge--google');
        const newPagePromise = this.page.waitForEvent('popup');
        await googlePlayLink.click();
        const newPage = await newPagePromise;
        return newPage;
    }


    async clickQuickHomeLink() {
    await this.quickHomeLink.click();
    }

    async clickQuickAboutUsLink() {
        await this.quickAboutUsLink.click();
    }

    async clickQuickHowWeWorkLink() {
        await this.quickHowWeWorkLink.click();
    }

    async clickQuickTermsLink() {
        await this.quickTermsLink.click();
    }

    async getContactHeading() {
    return this.contactHeading;
    }

    async getNTCNumber() {
        return this.ntcNumber;
    }

    async getNcellNumber() {
        return this.ncellNumber;
    }

    async getContactEmail() {
        return this.contactEmail;
}

}