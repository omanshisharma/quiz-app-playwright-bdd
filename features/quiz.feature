Feature: Quiz App

  @smoke
  Scenario: Quiz page loads successfully
    Given I open the quiz app
    Then I should see the first question
    And the progress should show question 1

  @smoke
  Scenario: Select an answer and go to next question
    Given I open the quiz app
    When I select option 1
    And I click the Next button
    Then I should see the second question

  @negative
  Scenario: Show error when clicking Next without selecting answer
    Given I open the quiz app
    When I click the Next button without selecting an answer
    Then I should see an error message "Please select an answer!"

  @smoke
  Scenario: Complete the quiz and see the score
    Given I open the quiz app
    When I answer all 5 questions
    Then I should see the score

  @smoke
  Scenario: Restart the quiz after completing it
    Given I open the quiz app
    When I answer all 5 questions
    And I click the Restart button
    Then I should see the first question again