import { expect } from '@playwright/test';

export class ContactPage {

    constructor(page) {
        this.page = page;

        // Page headings
        this.mainHeading = page.getByRole('heading', {
            name: 'Let’s Make Payments Simpler,'
        });

        this.contactHeading = page.getByRole('heading', {
            name: 'Get In Touch'
        });

        this.formHeading = page.getByRole('heading', {
            name: 'Send us a message'
        });

        // Form fields
        this.fullNameInput = page.getByRole('textbox', {
            name: 'Full Name'
        });

        this.phoneInput = page.getByRole('textbox', {
            name: 'Phone Number'
        });

        this.emailInput = page.getByRole('textbox', {
            name: 'Email'
        });

        this.messageInput = page.getByRole('textbox', {
            name: 'Message'
        });

        // Submit button
        this.submitButton = page.getByRole('button', {
            name: 'Send Message'
        });

        // Success message
       this.responseMessage = page.locator('.wpcf7-response-output');

    }

    // Open Contact Us page
    async gotoContactPage() {
        await this.page.goto(
            'https://digipay.niswee.com/contact-us/'
        );
    }

    // Verify page headings
    async verifyPageHeadings() {
        await expect(this.mainHeading).toBeVisible();
        await expect(this.contactHeading).toBeVisible();
        await expect(this.formHeading).toBeVisible();
    }

    // Fill contact form
    async fillContactForm(fullName, phone, email, message) {
        await this.fullNameInput.fill(fullName);
        await this.phoneInput.fill(phone);
        await this.emailInput.fill(email);
        await this.messageInput.fill(message);
    }

    // Submit contact form
    async submitForm() {
        await this.submitButton.click();
    }

    // Verify successful submission
   async verifySubmissionResponse() {
    await expect(this.responseMessage).toBeVisible();

    const response = await this.responseMessage.innerText();

    console.log('Form response:', response);
}
}