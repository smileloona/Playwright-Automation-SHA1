import { LoginPage } from '../pages/LoginPage.js';
import fs from 'node:fs/promises';
import { test, expect } from '@playwright/test';
import { BillingPage } from '../pages/BillingPage.js';

// HTML and JavaScript for mock billing application
const mockBillingPage = `

    <h1>Mock Billing Application</h1>

        <label>Username</label>
        <input id="username" />

        <label>Password</label>
        <input id="password" type="password" />

        <button id="login">Sign in</button>

        <p id="error1" style="display:none; color:red">
            Correct Username 
        </p>

        <p id="error2" style="display:none; color:red">
            Invalid username
        </p>

        <p id="error3" style="display:none; color:red">
             Username or password required
        </p>

        <p id="error4" style="display:none; color:red">
              Invalid username and password
        </p>

        <div id="account" style="display:none">
            <h2>Account Overview</h2>
            <p>Welcome to your account!</p>

            <a id="downloadBill"
               href="data:text/plain;charset=utf-8,Sample%20Bill%20-%20January%202026"
               download="sample-bill.txt">
               Download latest bill
            </a>
        </div>

        <script>
            document.getElementById('login').onclick = () => {
                const username = document.getElementById('username').value;
                const password = document.getElementById('password').value;

                if (username === 'qa@example.com' &&
                    password === 'TestPassword123') {
                    document.getElementById('account').style.display = 'block';
                    document.getElementById('error1').style.display = 'none';
                    document.getElementById('error2').style.display = 'none';
                    document.getElementById('error3').style.display = 'none';
                    document.getElementById('error4').style.display = 'none';
                } 
                 else if (username === 'qa@example.com' && password !== 'TestPassword123') {
                    document.getElementById('account').style.display = 'none';
                    document.getElementById('error1').style.display = 'block';
                    document.getElementById('error2').style.display = 'none';
                    document.getElementById('error3').style.display = 'none';
                    document.getElementById('error4').style.display = 'none';
                } 
                else if (username !== 'qa@example.com' && password === 'TestPassword123') {
                    document.getElementById('error1').style.display = 'none';
                    document.getElementById('account').style.display = 'none';
                    document.getElementById('error2').style.display = 'block';
                    document.getElementById('error3').style.display = 'none';
                    document.getElementById('error4').style.display = 'none';
                }
                    
                else if (username === '' && password === '') {
                    document.getElementById('error1').style.display = 'none';
                    document.getElementById('account').style.display = 'none';
                    document.getElementById('error2').style.display = 'none';
                    document.getElementById('error3').style.display = 'block';
                    document.getElementById('error4').style.display = 'none';
                }
                    else {
                    document.getElementById('error1').style.display = 'none';
                    document.getElementById('account').style.display = 'none';
                    document.getElementById('error2').style.display = 'none';
                    document.getElementById('error3').style.display = 'none';
                    document.getElementById('error4').style.display = 'block';
                }
            };
        </script>
   `;

// Test 1
test('Successful login and Download Bill', async ({ page }, testInfo) => {

    await page.setContent(mockBillingPage);

    const loginPage = new LoginPage(page);
    await loginPage.login('qa@example.com', 'TestPassword123');

    await loginPage.verifyAccountOverviewVisible();

    const billingPage = new BillingPage(page);

    const download = await billingPage.downloadBill();

    expect(download.suggestedFilename()).toBe('sample-bill.txt');

    const savedFilePath = testInfo.outputPath(download.suggestedFilename());
    await download.saveAs(savedFilePath);

    const fileContent = await fs.readFile(savedFilePath, 'utf-8');

    expect(fileContent).toContain('Sample Bill');
    expect(fileContent).toContain('January 2026');
});

//Test 2: wrong both username and password
test('Invalid Login', async ({ page }) => {

    await page.setContent(mockBillingPage);

    const loginPage = new LoginPage(page);
    await loginPage.login('wrong@example.com', 'WrongPassword');

    //await expect(loginPage.invalidLoginError).toBeVisible();
    await loginPage.verifyInvalidLoginError();
    await loginPage.verifyAccountOverviewNotVisible();

});

//Test 3: Empty Credentials
test('Empty Credentials', async ({ page }) => {

    await page.setContent(mockBillingPage);

    const loginPage = new LoginPage(page);
    await loginPage.login('', '');

    //await expect(loginPage.emptyFieldsError).toBeVisible();
    await loginPage.verifyEmptyFieldsError();
    await loginPage.verifyAccountOverviewNotVisible();

});

// Test 4: Incorrect Username and Correct Password
test('Incorrect Username', async ({ page }) => {

    await page.setContent(mockBillingPage);

    const loginPage = new LoginPage(page);
    await loginPage.login('WrongUsername', 'TestPassword123');

    await loginPage.verifyIncorrectUsernameError();
    await loginPage.verifyAccountOverviewNotVisible();
});

//Test 5: Incorrect Password with Correct Username
test('Incorrect Password', async ({ page }) => {

    await page.setContent(mockBillingPage);

    const loginPage = new LoginPage(page);
    await loginPage.login('qa@example.com', 'WrongPassword');

    await loginPage.verifyIncorrectPasswordError();
    await loginPage.verifyAccountOverviewNotVisible();

});

// Practicing Git commit