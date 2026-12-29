# Contributing to console-stopwatch

## Run your changes

Fork the repository, clone your fork and open a terminal in the project root.
You need Node.js and npm. For the version used in CI, see the
[pull request workflow](.github/workflows/on_pull_request.yaml).

```sh
git switch -c my-change
npm ci
npm start
```

`npm start` builds and runs the local stopwatch. Press Space to pause, then
`n` to start another timer. Press ↑ to go back to the paused timer and ↓ to
return to the running one. Press Esc to quit. Run `npm start` again after
editing the TypeScript source.

## Where to make a change

-   Timer behaviour lives in `src/Timer.ts` and `src/Timers.ts`.
-   For a shortcut, start with `src/keys.ts`. It supplies both the key bindings
    and the on-screen hints. The actions live in `src/app.ts`.
-   For display changes, see `src/render.ts` for the rows and `src/output.ts`
    for how they are redrawn. Try resizing the terminal while the timer runs.

## Check your work

For a bug fix, add a test under `src/__tests__` that fails before the fix.
To run the single-timer tests, use `npm test -- src/__tests__/Timer-test.ts`.
Run all three checks before opening a pull request.

```sh
npm run lint
npm run prettier
npm test
```

If the display tests fail in a shell with `TERM=dumb`, try
`env -u TERM npm test` in a POSIX shell. This clears the setting for that run
only. The simulated terminal in the tests can inherit this setting and fall
back to a single line when the test expects block digits.

## Open a pull request

Push your branch to your fork and open a pull request against `master`.
Link the issue, describe what changed and say how you tested it. For a display
bug, include the terminal application and its size in columns and rows so
someone else can reproduce it.
