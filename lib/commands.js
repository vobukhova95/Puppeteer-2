const commands = {
  // Универсальный метод клика по элементу
  clickElement: async (page, selector) => {
    try {
      await page.waitForSelector(selector,);
      await page.click(selector);
    } catch {
      throw new Error(`Selector is not clickable: ${selector}`);
    }
  },

  // Получение текста элемента
  getText: async (page, selector) => {
    try {
      await page.waitForSelector(selector);
      return await page.$eval(selector, el => el.textContent.trim());
    } catch {
      throw new Error(`Text is not available for selector: ${selector}`);
    }
  },

  // Выбор завтрашней даты
  selectDate: async (page) => {
    const now = new Date();
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 4, 0, 0);
    const timestamp = Math.floor(tomorrow.getTime() / 1000);
    const selector = `[data-time-stamp="${timestamp}"]`;

    await commands.clickElement(page, selector);
  },

  // Выбор первого свободного места
  selectAnyFreeSeat: async (page) => {
    const selector = '.buying-scheme__chair.buying-scheme__chair_standart:not(.buying-scheme__chair_taken)';

    try {
      await page.waitForSelector('.buying-scheme__row');

      const seat = await page.$$eval('.buying-scheme__row', (rows, selector) => {
        for (let rowIndex = 0; rowIndex < rows.length; rowIndex++) {
          const chairs = Array.from(rows[rowIndex].querySelectorAll(selector));
          if (chairs.length > 0) {
            const chair = chairs[0];
            chair.click();

            const seatNumber = Array.from(rows[rowIndex].children).indexOf(chair) + 1;
            return `${rowIndex + 1}/${seatNumber}`;
          }
        }
        return null;
      }, selector);

      if (!seat) throw new Error('No free chairs found');
      return seat;

    } catch (error) {
      throw new Error(`Cannot select a free chair: ${error.message}`);
    }
  },

  // Проверка, что кнопка неактивна (disabled)
  isButtonDisabled: async (page, selector) => {
    try {
      await page.waitForSelector(selector);
      return await page.$eval(selector, el => el.disabled === true);
    } catch (error) {
      console.error(`Error checking disabled state for ${selector}: ${error.message}`);
      return false;
    }
  },
};

module.exports = commands;
