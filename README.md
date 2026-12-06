# GitHub Copilot Chat Fundamentals: 1-Hour Lab (VS Code)

Six VS Code-only hands-on exercises following the
**GitHub Copilot Chat Hands-on Lab - 1 Hour** deck, plus two optional bonus labs.
The exercises use the existing lab pages, with step-by-step instructions,
sample files, compact screenshots, and links to the original labs.

**Before the session:** Install VS Code with Copilot Chat
enabled, sign in with a GitHub account with Copilot access, and open this
repository locally. No programming experience or language runtimes are required
to follow the chat exercises.

**Optional setup for running tests:** Install Node.js 22 or later and run
`npm install` from the repository root only if you want to execute the Mocha
tests. Otherwise, skip installation and use the chat-only review in exercise 4.
Java and Python files can also be read in chat without installing their runtimes.

Use Copilot Chat in **Ask** mode, not Agent or Edit mode.
Attach the named file using the context picker or paste its contents into chat.
Review generated code before applying it. Never use real personal data or secrets
in prompts or examples.

Follow the exercise order below and the specified steps on each linked page.
Screenshots appear as compact previews under the matching step; click a
screenshot to open it at full size.

## 60-minute agenda

| Deck exercise | Time | Lab page and action |
| --- | ---: | --- |
| Welcome: What is GitHub Copilot? | 5 min | Cover, agenda, prerequisites, and exercise overview |
| 1. Open Chat and add context | 5 min | [Working with commands](labs/05-commands.md), steps 1-3: open chat and attach `FactorialCalculator.java` using `#file` or the context picker |
| 2. Explain code | 7 min | [Explain and document code](labs/04-explain-document.md), step 1: explain `MysteryFunction.java`; use the plain-language prompt if `/explain` is unavailable |
| 3. Document code | 8 min | [Explain and document code](labs/04-explain-document.md), steps 2-4: generate Javadoc, request `@param` and `@return`, then review and insert it |
| 4. Generate and review tests (optional: run them) | 15 min | [Create unit tests](labs/03-unit-tests.md): attach root `calculator.js`, generate tests, and review expected results in chat; optionally extend `calculator.test.js` and run `npm test` |
| 5. Refactor safely | 8 min | [Refactoring code](labs/06-refactoring.md): refactor `FactorialCalculator.java`; check `factorial(5) = 120` and `factorial(0) = 1` |
| 6. Roles and languages | 7 min | [Role prompting](labs/07-role-prompting.md), then [Multilingual chat](labs/02-multilingual.md): try the mentor role and a language or code-translation prompt |
| Recap and Q&A | 5 min | Share one improved prompt and one verified result |
| **Total** | **60 min** | |

Exercise numbers follow the deck; the linked pages retain their original lab
numbers and filenames. Use the timings above rather than the original page
timings. Exercises 2 and 3 use the same page in two separate passes.

Each exercise's time includes its short theory introduction and hands-on work.
For exercises with multiple variants, try one first and discuss the others.
Complete installation before the session.

## Optional bonus labs

These are outside the 60-minute agenda.

| Bonus | Lab page | Screenshot included |
| --- | --- | --- |
| Configure Copilot Chat | [Configure Copilot Chat](labs/01-configure-copilot.md) | VS Code keyboard shortcuts |
| Work at project level | [Working at a project level](labs/08-project-level.md) | React and Bootstrap setup |

Project creation is a chat walkthrough; installing and running a full React or
Spring application is outside the one-hour session.

## Sample files

| File | Used in |
| --- | --- |
| [MysteryFunction.java](samples/MysteryFunction.java) | Exercises 2 and 3; configuration bonus |
| [ValidatorUtil.java](samples/ValidatorUtil.java) | Exercise 6: translate Java to Python |
| [calculator.js](calculator.js) | Exercise 4: generate Mocha tests |
| [calculator.test.js](calculator.test.js) | Exercise 4: extend three starter tests |
| [FactorialCalculator.java](samples/FactorialCalculator.java) | Exercise 1: file context; exercise 5: refactoring |

The Java samples and `calculator.js` are copied from the original training
repository, not replaced with a different calculator.
**Source correction:** The original multilingual page names `Validator.java`,
but that file does not exist at the referenced revision. The available class is
`ValidatorUtil.java`; this repository uses its real filename and class name.
Its validation is demonstration code, not an authoritative identity validator.
The original Java sample links also use `sample-code`, while their actual source
directory is `sample_code`; the local links here resolve correctly.

## VS Code version compatibility

Screenshots and example commands are from the original labs and may show an
older interface. Type `/` to discover commands supported by your VS Code version.
If `/help`, `/tests`, `/explain`, `@workspace`, or `/new` is not
available, use the plain-language alternative on the lab page. `#file` is a
context reference, not a slash command; use the file picker if its syntax differs.

## Attribution and deck verification

Adapted from the
[original Copilot Chat exercises](https://github.com/sharanyaskonandur/copilot-fundamentals-training-labs/tree/c7fe4fc793872095e2059edc8608c4013b31e53a/demos/copilot-chat-exercises).
Original sample code and screenshots are retained under the [MIT license](LICENSE).
Only chat-related labs and their supporting assets are included.

The six-exercise mapping and bonus labs above follow the supplied deck outline.
The SharePoint presentation itself was not accessible in this session, so its
slide text, speaker notes, and embedded pictures have not been independently
verified against these pages.
