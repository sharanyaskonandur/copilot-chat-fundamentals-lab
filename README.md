# GitHub Copilot Chat Fundamentals: 1-Hour Lab (VS Code)

Six VS Code-only hands-on exercises following the
**GitHub Copilot Chat Hands-on Lab - 1 Hour** deck, with an Ask, Plan, and Agent
comparison in the test-generation exercise, plus six optional bonus labs.
The exercises use lab pages numbered in agenda order, with step-by-step instructions,
sample files, compact screenshots, and links to the original labs.

**Before the session:** Install VS Code with Copilot Chat
enabled, sign in with a GitHub account with Copilot access, and open this
repository locally. No programming experience or language runtimes are required
to follow the chat exercises.

**Optional setup for running tests:** Install Node.js 22 or later and run
`npm install` from the repository root only if you want to execute the Mocha
tests in exercise 4. Otherwise, skip installation and review the tests in chat.
Java and Python files can also be read in chat without installing their runtimes.

Use Copilot Chat in **Ask** mode for Labs 1-3, 5-6, and Bonus Labs 1-3.
Bonus Lab 4 uses a local **Agent** session to try a reusable skill without
changing application code or running commands.
Bonus Lab 5 uses **Ask** mode to try custom instructions. Bonus Lab 6 uses a
custom agent with reading and search tools only. Create customization files
are included under `.github/` for inspection and hands-on practice; no
application changes or command execution are needed.
Lab 4 deliberately compares **Ask**, **Plan**, and **Agent** modes; use a local
Agent session and review its changes. Running tests is optional.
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
| 4. Ask, Plan and Agent modes | 15 min | [Ask, Plan and Agent modes](labs/04-chat-modes.md): use Ask to explain `calculator.js` and list edge cases, Plan to design new tests, then Agent to add them to `calculator.test.js` and review the changes; optionally run `npm test` after the timed exercise |
| 5. Refactor safely | 8 min | [Refactor safely](labs/05-refactoring.md): refactor `FactorialCalculator.java`; check `factorial(5) = 120` and `factorial(0) = 1` |
| 6. Roles and languages | 7 min | [Roles and languages](labs/06-roles-languages.md): try the mentor role and a Dutch language or code-translation prompt |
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
| 3. Create unit tests in Ask mode | [Create unit tests](labs/bonus-03-unit-tests.md) | Mocha test generation |
| 4. Create and use an agent skill | [Create and use an agent skill](labs/bonus-04-skills.md) | No screenshot; follow the steps |
| 5. Add custom instructions | [Add custom instructions](labs/bonus-05-instructions.md) | No screenshot; follow the steps |
| 6. Create a custom agent | [Create a custom agent](labs/bonus-06-custom-agents.md) | No screenshot; follow the steps |

The repository includes example Copilot customizations in these standard
workspace locations:

| Customization | File |
| --- | --- |
| Agent skill | [.github/skills/code-mentor/SKILL.md](.github/skills/code-mentor/SKILL.md) |
| Project-wide instructions | [.github/copilot-instructions.md](.github/copilot-instructions.md) |
| File-specific instructions | [.github/instructions/calculator-tests.instructions.md](.github/instructions/calculator-tests.instructions.md) |
| Custom agent | [.github/agents/lab-reviewer.agent.md](.github/agents/lab-reviewer.agent.md) |

These are real workspace customizations and may be loaded by compatible
GitHub Copilot sessions. Review them before using this repository for other
work; the instructions provide extra guidance for code explanations and tests.

Project creation is a chat walkthrough; installing and running a full React or
Spring application is outside this session.

## Sample files

| File | Used in |
| --- | --- |
| [MysteryFunction.java](samples/MysteryFunction.java) | Exercises 2 and 3; configuration bonus |
| [ValidatorUtil.java](samples/ValidatorUtil.java) | Exercise 6: translate Java to Python |
| [calculator.js](calculator.js) | Exercise 4: explain in Ask mode and plan tests in Plan mode; Bonus Labs 3-6 |
| [calculator.test.js](calculator.test.js) | Exercise 4: extended by Agent; unit-test and custom-agent bonuses |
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
For Lab 4, use the chat mode/agent picker. If **Plan** is not listed but `/plan`
is available, use that planning entry point. Follow the lab's fallback guidance
if neither is available; an Ask response with planning wording is not Plan mode.
For Bonus Lab 4, use a VS Code version with Agent Skills support. The lab includes
a manual file-creation alternative and a chat-only fallback if skills are unavailable.
Bonus Labs 5-6 also include manual setup and chat-only fallbacks. Use the GitHub
Copilot harness; customization locations and tool support can differ in other
harnesses. A pasted prompt does not demonstrate automatic instruction loading
or a custom agent's tool configuration.

## Attribution and deck verification

Adapted from the
[original Copilot Chat exercises](https://github.com/sharanyaskonandur/copilot-fundamentals-training-labs/tree/c7fe4fc793872095e2059edc8608c4013b31e53a/demos/copilot-chat-exercises).
Original sample code and screenshots are retained under the [MIT license](LICENSE).
Only chat-related labs and their supporting assets are included.

The first six exercises and Bonus Labs 1-3 follow the supplied deck outline.
Bonus Lab 4 is an additional exercise based on the current
[VS Code Agent Skills documentation](https://code.visualstudio.com/docs/agent-customization/agent-skills),
not a verified part of the original deck.
Bonus Labs 5-6 are additional exercises based on the current
[VS Code custom instructions documentation](https://code.visualstudio.com/docs/agent-customization/custom-instructions)
and [custom agents documentation](https://code.visualstudio.com/docs/agent-customization/custom-agents),
not verified parts of the original deck.
Lab 4's mode comparison is an adaptation based on the current
[Copilot Plan-mode documentation](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-plan-mode)
and [Agent-mode documentation](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-agent-mode),
not a verified part of the original deck.
The SharePoint presentation itself was not accessible in this session, so its
slide text, speaker notes, and embedded pictures have not been independently
verified against these pages.
