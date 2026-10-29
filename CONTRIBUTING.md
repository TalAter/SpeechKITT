# Contributing to Speech KITT

Thank you for taking the time to get involved with Speech KITT! :+1:

There are several ways you can help the project out:

* [Contributing code](#contributing-code)
* [Reporting Bugs](#reporting-bugs)
* [Feature Requests and Ideas](#feature-requests-and-ideas)

## How Can I Contribute?

### Contributing Code

- [x] Fork the repository from the [Speech KITT GitHub page](https://github.com/TalAter/SpeechKITT).
- [x] Clone a copy to your local machine with `$ git clone git@github.com:YOUR-GITHUB-USER-NAME/SpeechKITT.git`
- [x] Use Node.js 22.13+ (22.x) or 24+ and pnpm 12.14.0 for development. These requirements do not change browser support for the library.
- [x] Install development dependencies with `pnpm install --frozen-lockfile`, then install the test browser with `pnpm exec playwright install chromium`.
- [x] Run grunt to make sure everything runs smoothly `$ pnpm exec grunt`
- [x] Add tests for your code. [See details below](#automated-testing).
- [x] Code, code, code.
- [x] Run `$ pnpm exec grunt` after making changes to verify that everything still works and run the build process. Alternatively, you can just run `$ pnpm watch` once, and leave that process running. It will continuously run all the tests and build the files every time you make a change to one of Speech KITT's files.
- [x] Before committing your changes, the last step must always be running `$ pnpm exec grunt`. This makes sure everything works, and all files are kept up to date with your changes.
- [x] Once you've made sure all your changes work correctly and have been committed, push your local changes back to github with `$ git push -u origin master`
- [x] Visit your fork on GitHub.com ([https://github.com/YOUR-USER-NAME/SpeechKITT](https://github.com/YOUR-USER-NAME/SpeechKITT)) and create a pull request for your changes.
- [x] Makes sure your pull request describes exactly what you changed and if it relates to an open issue references that issue (just include the issue number in the title like this: #49)

Development commands:

- `pnpm test`: ES5-aware lint, theme compilation, and all Jasmine specs in headless Chromium, with Istanbul coverage (50% minimum for each metric).
- `pnpm test:dist`: run the same browser specs against the built minified library.
- `pnpm build`: minified JavaScript, all theme CSS/source maps, and API docs.
- `pnpm lint` / `pnpm docs`: run either check independently.
- `pnpm watch`: repeat the complete check/build when source, specs, test helpers, or themes change.

Grunt remains available locally through `pnpm exec grunt`. No global Grunt or Ruby Sass installation is needed. The browser suite uses mocked speech recognition and blocks external requests. Coverage reports are written to `test/coverage/`. To run the browser UI manually, serve the repository with a local static server and open `test/SpecRunner.html` after building.

Use pnpm for dependency changes and commit `pnpm-lock.yaml`; do not generate npm or Yarn lockfiles. All package dependencies are development-only. Test jQuery comes from the lockfile rather than a vendored copy.

#### Important:

* Make sure to run `pnpm install --frozen-lockfile` and `pnpm exec grunt` and make sure all tasks completed successfully before committing.
* Do not change the [API docs](https://github.com/TalAter/SpeechKITT/blob/master/docs/README.md) in `/docs/README.md` directly. This file is generated automatically, and your changes will be overwritten. Instead, update the relevant comments in speechkitt.js
* If you make any changes, please make sure to test your changes thoroughly to make sure no backward functionality was broken, and that your changes work as intended.
* Do not update the version number yourself.
* Please stick to the project's existing coding style. Coding styles don't need to have a consensus, they just need to be consistent :smile:.
* Push your changes to a topic branch in your fork of the repository. Your branch should be based on the `master` branch.
* When submitting [pull request](https://help.github.com/articles/using-pull-requests/), please elaborate as much as possible about the change, your motivation for the change, etc.

#### Automated Testing

Speech KITT is tested using [Jasmine](http://jasmine.github.io/2.0/introduction.html).

Please include tests for any changes you make:
* If you found a bug, please write a test that fails because of that bug, then fix the bug so that the test passes.
* If you are adding a new feature, write tests that thoroughly test every possible use of your code.
* If you are changing existing functionality, make sure to update existing tests so they pass. (This is a last resort. Whenever possible try to maintain backwards compatibility)

The tests reside in *BasicSpec.js* and *UISpec.js*. These file contains a series of spec groups (e.g. `describe('a spec group', function() {});`) which each contain 1 or more specs (e.g. `it('should do stuff', function() {});`). Some of the spec groups also contain some code which runs before each spec (`beforeEach(function() {});`). When adding a test you can usually find the appropriate file to add your tests to by looking at existing tests for similar functionality.

To simulate Speech Recognition in the testing environment, Speech KITT uses a mock object called [Corti](https://github.com/TalAter/Corti) which mocks the browser's SpeechRecognition object. Corti also adds a number of utility functions to the SpeechRecognition object which simulate user actions (e.g. `say('Hello there')`), and allow checking the SpeechRecognition's status (e.g. `isListening() === true`).

### Reporting Bugs

Bugs are tracked as [GitHub issues](https://github.com/TalAter/SpeechKITT/issues). If you found a bug with Speech KITT, the quickest way to get help would be to look through existing open and closed [GitHub issues](https://github.com/TalAter/SpeechKITT/issues?q=is%3Aissue). If the issue is already being discussed and hasn't been resolved yet, you can join the discussion and provide details about the problem you are having. If this is a new bug, please open a [new issue](https://github.com/TalAter/SpeechKITT/issues/new).

When you are creating a bug report, please include as many details as possible.

Explain the problem and include additional details to help maintainers reproduce the problem.

* Use a clear and descriptive title for the issue to identify the problem.
* Describe the exact steps which reproduce the problem. Share the relevant code to reproduce the issue if possible.
* Try to isolate the issue as much as possible, reducing unrelated code until you get to the minimal amount of code in which the bug still reproduces. This is the most important step to help the community solve the issue.

### Feature Requests and Ideas

We track discussions of new features, proposed changes and other ideas as [GitHub issues](https://github.com/TalAter/SpeechKITT/issues). If you would like to discuss one of those, please first look through existing open and closed [GitHub issues](https://github.com/TalAter/SpeechKITT/issues?q=is%3Aissue) and see if there is already a discussion on this topic which you can join. If there isn't, please open a [new issue](https://github.com/TalAter/SpeechKITT/issues/new).

When discussing new ideas or proposing changes, please take the time to be as descriptive as possible about the topic at hand. Please take the time to explain the issue you are facing, or the problem you propose to solve in as much detail as possible.
