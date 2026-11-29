# Quizcraft manual QA checklist

Start with a fresh browser profile or a fresh local origin for the first-launch checks. Use disposable quizzes and attempts for destructive checks.

## Library

- [ ] First launch shows **Space Explorer**, **Around the World** and **The Trivia Mix**, with five questions each.
- [ ] Cards show title, description, category, question count, last modified date and favourite status. Cards for played quizzes show their best percentage, including a best of 0%.
- [ ] **New quiz** opens a blank editor. **Edit** loads a saved quiz. **Play quiz** launches the selected card.
- [ ] Search by a fragment of a title and then a fragment of a description. Search is case-insensitive. Combine it with category and favourite filters.
- [ ] Toggle the star on a card. **Favourites** shows only starred quizzes. Unstarring a quiz in this view removes it from the results.
- [ ] Sort by **Title A–Z**, **Last modified** and **Best score**. Played quizzes rank above unplayed quizzes when sorting by score.
- [ ] Search for an absent term. Check the no-results message and use **Clear filters** to restore the list.
- [ ] Use the card’s three-dot menu to duplicate a quiz. Change a question in the copy and verify the original is independent.
- [ ] Cancel a quiz deletion, then confirm it. The card disappears and any completed attempts remain in history.
- [ ] With an empty library, check the empty state and its **New quiz** button. Reload and verify that the example quizzes do not reappear.

## Builder

- [ ] Save with missing or whitespace-only title/category, an empty question, incomplete multiple-choice answers and no selected correct answer. Field errors appear and the quiz remains unsaved.
- [ ] Add both question types. Multiple choice offers four editable answers and exactly one correct selection. True or false offers two fixed choices. Switch types and verify the new type needs a fresh correct answer.
- [ ] Add an optional description and an optional explanation. Also save a quiz with both fields blank.
- [ ] Duplicate a question, reorder it in both directions, and remove it. Cancel removal once and then confirm. The first question cannot move up and the last cannot move down.
- [ ] Remove every question and verify saving or previewing requires at least one question.
- [ ] Enable question and answer randomisation. Preview the draft, finish the preview and return to the editor. Verify all edits remain and the preview does not add history or a personal best.
- [ ] After editing, use **Cancel** or a header link. Keep editing when prompted, then repeat and discard. Try reloading with unsaved edits and check the browser warning.
- [ ] Save a new quiz. Reopen it, change the title and a question, save again and verify the library and the player use those edits.

## Player and results

- [ ] Launch a quiz from its card. Verify the title, question number, progress bar and answered count.
- [ ] Select an answer, move forward and return. The answer remains selected. Change it before finishing.
- [ ] With shuffling enabled, navigate back and forth within an attempt. Question and answer order stay fixed. Retry across several attempts and observe shuffled orders. A shuffle can coincidentally repeat an order.
- [ ] Finish with unanswered questions. Cancel to continue, then confirm submission. Also finish an attempt with all questions answered.
- [ ] Choose **Abandon quiz** or navigate away via the header. Cancel once and verify answers remain. Confirm and check that the abandoned attempt is absent from history.
- [ ] Complete a quiz with a known mix of correct, incorrect and unanswered questions. Check the total, percentage, counts, elapsed time and each question’s selected answer, correct answer and explanation.
- [ ] Verify the first completed result earns a personal best. Retry and beat that score. Confirm the previous best is shown and that an equal or lower score earns no new best.
- [ ] Use **Retry quiz** and verify the attempt starts fresh. Use **Back to library** and check the best score on the quiz card.

## History and application-wide behaviour

- [ ] Verify the history empty state. Complete attempts on at least two quizzes and check title, date, score, percentage and duration for each entry.
- [ ] Filter history by quiz and return to **All quizzes**. Rename or delete a quiz and verify its older entries retain their original title and numbers.
- [ ] Cancel **Clear history** and confirm entries remain. Confirm clearing and verify both the history and card best scores reset.
- [ ] Check toasts after creating, saving, duplicating and deleting quizzes, toggling favourites and clearing history.
- [ ] Switch themes and reload. Verify the theme, saved quizzes, favourites and completed attempts persist on the same local URL.
- [ ] Check desktop and mobile widths. Use keyboard navigation through the header, cards, editor, player controls and dialogs. Verify visible focus, field labels and that Escape cancels an open confirmation.

