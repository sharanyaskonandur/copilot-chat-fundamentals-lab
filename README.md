# GitHub Copilot Chat Fundamentals: 1-Hour Lab (VS Code)

Six VS Code-only hands-on exercises following the
**GitHub Copilot Chat Hands-on Lab - 1 Hour** deck, with an Ask, Plan, and Agent
comparison in the test-generation exercise, plus two optional bonus labs.
The exercises use lab pages numbered in agenda order, with step-by-step instructions,
sample files, compact screenshots, and links to the original labs.

**Before the session:** Install VS Code with Copilot Chat
enabled, sign in with a GitHub account with Copilot access, and open this
repository locally. No programming experience is required.

**Optional setup for Lab 4:** Install Node.js 22 or later to run its small Agent-mode
exercise. No npm dependencies are needed for that lab. Without Node.js, compare
the responses and file changes, but do not claim the tests ran.

Java and Python files can also be read in chat without installing their runtimes.

Use Copilot Chat in **Ask** mode for Labs 1-3, 5-6, and the bonus labs.
Lab 4 deliberately compares **Ask**, **Plan**, and **Agent** modes; use a local
Agent session, review its changes, and approve only the scoped test command.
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
| 1. Open Chat and add context | 5 min | [Open Chat and add context](labs/01-open-chat.md), steps 1-3: open chat and attach `FactorialCalculator.java` using `#file` or the context picker |
| 2. Explain code | 7 min | [Explain code](labs/02-explain-code.md): explain `MysteryFunction.java`; use the plain-language prompt if `/explain` is unavailable |
| 3. Document code | 8 min | [Document code](labs/03-document-code.md): generate Javadoc, request `@param` and `@return`, then review and insert it |
| 4. Generate and review tests with Ask, Plan, and Agent | 15 min | [Compare modes through test generation](labs/04-unit-tests.md): attach root `calculator.js`, repeat the same three-test task in each mode, and compare suggested code, the plan, and Agent's file changes; optionally run `node --test mode-demo.test.js` |
| 5. Refactor safely | 8 min | [Refactor safely](labs/05-refactoring.md): refactor `FactorialCalculator.java`; check `factorial(5) = 120` and `factorial(0) = 1` |
| 6. Roles and languages | 7 min | [Roles and languages](labs/06-roles-languages.md): try the mentor role and a language or code-translation prompt |
| Recap and Q&A | 5 min | Share one improved prompt and one verified result |
| **Total** | **60 min** | |

Exercise numbers, lab headings, filenames, and timings match the agenda above.
Labs 1-6 follow the deck order; Lab 4 uses test generation to compare chat modes.
Exercises 2 and 3 have separate pages and use the same sample file.
Optional bonus pages use the `bonus-` filename prefix and separate numbering.

Each exercise's time includes its short theory introduction and hands-on work.
For exercises with multiple variants, try one first and discuss the others.
Complete installation before the session.

## Optional bonus labs

These are outside the 60-minute agenda.

| Bonus | Lab page | Screenshot included |
| --- | --- | --- |
| 1. Configure Copilot Chat | [Configure Copilot Chat](labs/bonus-01-configure-copilot.md) | VS Code keyboard shortcuts |
| 2. Work at project level | [Working at a project level](labs/bonus-02-project-level.md) | React and Bootstrap setup |

Project creation is a chat walkthrough; installing and running a full React or
Spring application is outside this session.

## Sample files

| File | Used in |
| --- | --- |
| [MysteryFunction.java](samples/MysteryFunction.java) | Exercises 2 and 3; configuration bonus |
| [ValidatorUtil.java](samples/ValidatorUtil.java) | Exercise 6: translate Java to Python |
| [calculator.js](calculator.js) | Exercise 4: compare Ask, Plan, and Agent through test generation |
| [calculator.test.js](calculator.test.js) | Existing Mocha starter tests; left unchanged in exercise 4 |
| [FactorialCalculator.java](samples/FactorialCalculator.java) | Exercise 1: file context; exercise 5: refactoring |

Lab 4 creates `mode-demo.test.js` during the Agent pass. It uses Node.js's
built-in test runner, not Mocha; run it with `node --test mode-demo.test.js`,
not `npm test`. The file is intentionally not supplied so learners can observe
which mode creates it.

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
For Lab 4, use the chat mode/agent picker. If **Plan** is not listed but `/plan`
is available, use that planning entry point. Follow the lab's fallback guidance
if neither is available; an Ask response with planning wording is not Plan mode.

## Attribution and deck verification

Adapted from the
[original Copilot Chat exercises](https://github.com/sharanyaskonandur/copilot-fundamentals-training-labs/tree/c7fe4fc793872095e2059edc8608c4013b31e53a/demos/copilot-chat-exercises).
Original sample code and screenshots are retained under the [MIT license](LICENSE).
Only chat-related labs and their supporting assets are included.

The first six exercises and bonus labs follow the supplied deck outline.
Lab 4's mode comparison is an adaptation based on the current
[Copilot Plan-mode documentation](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-plan-mode)
and [Agent-mode documentation](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-agent-mode),
not a verified part of the original deck.
The SharePoint presentation itself was not accessible in this session, so its
slide text, speaker notes, and embedded pictures have not been independently
verified against these pages.
