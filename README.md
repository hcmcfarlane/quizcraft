# Quizcraft

Quizcraft is a browser-based workspace for making, organising and playing your own quizzes. It uses vanilla HTML, CSS and JavaScript and starts with three five-question examples.

## Launch locally

From this folder, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000) in a current browser. The server only serves static files. There is no installation or build step.

## Use Quizcraft

- **Library** — Search, filter, sort, favourite, edit, duplicate, delete or play a quiz.
- **Builder** — Create multiple-choice and true-or-false questions, set explanations and randomisation, reorder questions and preview before saving.
- **Player** — Answer at your own pace, change answers before finishing, then review your score and each answer.
- **History** — Filter completed attempts by quiz or clear saved history.

Quizzes, completed attempts and theme preferences are stored in `localStorage` for the current browser profile and URL origin. Keep using the same host and port to see your saved data. Completed attempts keep a snapshot of the quiz title, score and reviewed answers. Preview runs and abandoned attempts are excluded from history.

See [FEATURES.md](FEATURES.md) for the manual QA checklist.

## Licence

Quizcraft is released under the [MIT Licence](LICENSE).
