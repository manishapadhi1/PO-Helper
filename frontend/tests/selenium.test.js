import { Builder, By, until } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';

const baseUrl = process.env.E2E_BASE_URL || 'http://localhost:5173';
const options = new chrome.Options().addArguments('--headless=new', '--no-sandbox', '--disable-dev-shm-usage');

const driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
try {
  await driver.get(baseUrl);
  await driver.wait(until.elementLocated(By.xpath("//h1[contains(., 'PO Helper')]")), 10000);
  await driver.findElement(By.xpath("//button[normalize-space()='Insights']")).click();
  await driver.wait(until.elementLocated(By.xpath("//*[contains(., 'Tracked insights')]")), 10000);
  await driver.findElement(By.xpath("//button[normalize-space()='JIRA']")).click();
  await driver.findElement(By.xpath("//button[contains(., 'Submit')]")).click();
  await driver.wait(until.elementLocated(By.xpath("//*[contains(., 'Definition of done')]")), 10000);
  console.log('Selenium journey passed');
} finally {
  await driver.quit();
}
