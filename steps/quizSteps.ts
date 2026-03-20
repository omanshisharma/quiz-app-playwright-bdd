import { Given, When, Then } from "@cucumber/cucumber";
import { Browser, BrowserContext, Page, chromium } from "@playwright/test";
import { QuizPage } from "../pages/QuizPage";
import * as assert from "assert";

let browser: Browser;
let context: BrowserContext;
let page: Page;
let quizPage: QuizPage;

Given("I open the quiz app", async function () {
  browser = await chromium.launch({ headless: true });
  context = await browser.newContext();
  page = await context.newPage();
  quizPage = new QuizPage(page);
  await quizPage.open();
});

Then("I should see the first question", async function () {
  const question = await quizPage.getQuestionText();
  assert.ok(question.length > 0, "Question text should not be empty");
});

Then("the progress should show question 1", async function () {
  const current = await quizPage.getCurrentQuestion();
  assert.strictEqual(current, "1");
});

When("I select option {int}", async function (index: number) {
  await quizPage.selectOption(index - 1);
});

When("I click the Next button", async function () {
  await quizPage.clickNext();
});

Then("I should see the second question", async function () {
  const current = await quizPage.getCurrentQuestion();
  assert.strictEqual(current, "2");
});

When("I click the Next button without selecting an answer", async function () {
  await quizPage.clickNext();
});

Then(
  "I should see an error message {string}",
  async function (expectedError: string) {
    const isVisible = await quizPage.isErrorVisible();
    assert.ok(isVisible, "Error message should be visible");
    const errorText = await quizPage.getErrorMessage();
    assert.strictEqual(errorText.trim(), expectedError);
  }
);

When("I answer all 5 questions", async function () {
  for (let i = 0; i < 5; i++) {
    await quizPage.selectOption(0);
    await quizPage.clickNext();
  }
});

Then("I should see the score", async function () {
  const isVisible = await quizPage.isScoreVisible();
  assert.ok(isVisible, "Score section should be visible");
  const score = await quizPage.getScore();
  assert.ok(score.length > 0, "Score should not be empty");
});

When("I click the Restart button", async function () {
  await quizPage.clickRestart();
});

Then("I should see the first question again", async function () {
  const current = await quizPage.getCurrentQuestion();
  assert.strictEqual(current, "1");
});