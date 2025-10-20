const puppeteer = require("puppeteer");
const chai = require("chai");
const expect = chai.expect;
const { Given, When, Then, Before, After } = require("cucumber");
const {
  clickElement,
  getText,
  selectDate,
  selectAnyFreeSeat,
  isButtonDisabled,
} = require('../../lib/commands');

let browser;
let page;
let expectedSeat;


Before(async () => {
  browser = await puppeteer.launch({ headless: false, slowMo: 20 });
  page = await browser.newPage();
});

After(async () => {
  await page.close();
  await browser.close();
});

Given('the user opens the cinema booking page {string}', async (url) => {
  await page.goto(url);
});

When("the user selects tomorrow's date",
  { timeout: 20 * 1000 }, // 20 секунд
  async () => {
    await selectDate(page);
  });


When('the user chooses the VIP hall {string}', async (selector) => {
  await clickElement(page, selector);
});

When('the user chooses the Modern hall {string}', async (selector) => {
  await clickElement(page, selector);
});

When('the user selects any free seat', 
  { timeout: 20 * 1000 }, // 20 секунд
  async () => {
  expectedSeat = await selectAnyFreeSeat(page);
});

When('the user clicks the booking button {string}', async (selector) => {
  await clickElement(page, selector);
});

When('the user books a seat in the Modern hall {string}', 
  { timeout: 20 * 1000 }, // 20 секунд
  async (selector) => {
  await clickElement(page, selector);
  expectedSeat = await selectAnyFreeSeat(page);
  await clickElement(page, '.acceptin-button');
  await clickElement(page, '.acceptin-button');
});

When('the user tries to book the same seat again', 
  { timeout: 20 * 1000 }, // 20 секунд
  async () => {
  await page.close();
  page = await browser.newPage();
  await page.goto('http://qamid.tmweb.ru/client/index.php');
  await selectDate(page);
  await clickElement(page, '[data-seance-id="225"]');
});

Then('the selected seat {string} should be shown in the ticket', async (seat) => {
  const actualSeat = await getText(page, seat);
  expect(actualSeat).to.include(expectedSeat);
});

Then('the booking code button {string} must have text {string}', async (selector, text) => {
  const buttonText = await getText(page, selector);
  expect(buttonText).to.include(text);
});

Then('the booking button {string} should be disabled', async (selector) => {
  const isDisabled = await isButtonDisabled(page, selector);
  expect(isDisabled).to.be.true;
});