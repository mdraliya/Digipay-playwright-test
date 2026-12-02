import { test } from '@playwright/test';
import { ContactPage } from '../../pages/contact.js';

test.describe('DigiPay Contact Us Tests', () => {

    let contactPage;

    test.beforeEach(async ({ page }) => {
        contactPage = new ContactPage(page);

        await contactPage.gotoContactPage();
    });

    test('Verify Contact Us page headings', async () => {
        await contactPage.verifyPageHeadings();
    });

    test('Verify contact form submission', async () => {

      //   await contactPage.fillContactForm(
      //       'Aliya Manandhar',
      //       '9878989898',
      //       'aliya@gmail.com',
      //       'This is a test message'
      //   );

        await contactPage.fillContactForm(
            'Test User',
            '9812345678',
            'test.com',
            'Checking the contact form'
         );

        await contactPage.submitForm();

       await contactPage.verifySubmissionResponse();

    });

});