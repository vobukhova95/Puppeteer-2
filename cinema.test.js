const { createTestScheduler } = require("jest");

const { selectDate, selectAnyFreeSeat, clickElement, getText, isButtonDisabled }  = require("./lib/commands");

let page;

describe('Cinema booking tests', () => {
  beforeEach(async () => {
    page = await browser.newPage();
    await page.goto('http://qamid.tmweb.ru/client/index.php');
  });

  afterEach(async () => {
    await page.close();
  });

  test('should book a seat in the VIP hall', async () => {
    const hallSelector = '[data-seance-id="223"]';
    const acceptButtonSelector = '.acceptin-button';
    const chosenSeatSelector = '.ticket__chairs';
    const expectedBookingCodeText = 'Получить код бронирования';

    await selectDate(page);
    await clickElement(page, hallSelector);
    const expectedSeat = await selectAnyFreeSeat(page);
    await clickElement(page, acceptButtonSelector);

    const actualSeat = await getText(page, chosenSeatSelector);
    const actualBookingButtonText = await getText(page, acceptButtonSelector);

    expect(actualSeat).toContain(expectedSeat);
    expect(actualBookingButtonText).toContain(expectedBookingCodeText);
  });

  test('should book a seat in the Modern hall', async () => {
    const hallSelector = '[data-seance-id="225"]';
    const acceptButtonSelector = '.acceptin-button';
    const chosenSeatSelector = '.ticket__chairs';
    const expectedBookingCodeText = 'Получить код бронирования';

    await selectDate(page);
    await clickElement(page, hallSelector);
    const expectedSeat = await selectAnyFreeSeat(page);
    await clickElement(page, acceptButtonSelector);

    const actualSeat = await getText(page, chosenSeatSelector);
    const actualBookingButtonText = await getText(page, acceptButtonSelector);

    expect(actualSeat).toContain(expectedSeat);
    expect(actualBookingButtonText).toContain(expectedBookingCodeText);
  });

  test('should not allow booking of an already taken seat', async () => {
    const hallSelector = '[data-seance-id="225"]';
    const acceptButtonSelector = '.acceptin-button';
    const chosenSeatSelector = '.ticket__chairs';
    const takenSeatSelector = '.buying-scheme__chair_taken';

    // Step 1: Book a seat first
    await selectDate(page);
    await clickElement(page, hallSelector);
    await selectAnyFreeSeat(page);
    await clickElement(page, acceptButtonSelector);
    await clickElement(page, acceptButtonSelector);

    // Step 2: Try to book the same seat again
    await page.close();
    page = await browser.newPage();
    await page.goto('http://qamid.tmweb.ru/client/index.php');

    await selectDate(page);
    await clickElement(page, hallSelector);
    await clickElement(page, takenSeatSelector);
    const isButtonDisabledFlag = await isButtonDisabled(page, acceptButtonSelector);

    expect(isButtonDisabledFlag).toBe(true);
  });
});
