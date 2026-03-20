import { Page } from "@playwright/test";

export class QuizPage {
  constructor(private page: Page) {}

  private questionText = this.page.locator("#question-text");
  private optionsList = this.page.locator(".options li");
  private nextButton = this.page.locator("#next-btn");
  private errorMessage = this.page.locator("#error-message");
  private scoreSection = this.page.locator("#score-section");
  private scoreValue = this.page.locator("#score-value");
  private currentQuestion = this.page.locator("#current-question");
  private restartButton = this.page.locator("#restart-btn");

  async open() {
    await this.page.goto(
      `file:///C:/Users/dell/OneDrive/Desktop/quiz-app-playwright-bdd/app/index.html`
    );
  }

  async getQuestionText(): Promise<string> {
    return (await this.questionText.textContent()) ?? "";
  }

  async selectOption(index: number) {
    await this.optionsList.nth(index).click();
  }

  async clickNext() {
    await this.nextButton.click();
  }

  async getErrorMessage(): Promise<string> {
    return (await this.errorMessage.textContent()) ?? "";
  }

  async isErrorVisible(): Promise<boolean> {
    return await this.errorMessage.isVisible();
  }

  async isScoreVisible(): Promise<boolean> {
    return await this.scoreSection.isVisible();
  }

  async getScore(): Promise<string> {
    return (await this.scoreValue.textContent()) ?? "";
  }

  async getCurrentQuestion(): Promise<string> {
    return (await this.currentQuestion.textContent()) ?? "";
  }

  async clickRestart() {
    await this.restartButton.click();
  }
}