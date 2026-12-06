# GitHub Copilot Chat Fundamentals: 1-Hour Lab (VS Code)

Eight VS Code-only hands-on labs matching the topics, sample prompts, and
screenshots in the
**GitHub Copilot Chat Hands-on Lab - 1 Hour** outline. Each lab page contains the
steps, local sample-file links, screenshots, and a link to its original lab page.

**Before the session:** Install VS Code with Copilot Chat
enabled, sign in with a GitHub account with Copilot access, and open this
repository locally. Install Node.js 22 or later and run `npm install` for the
Mocha testing exercise. Java and Python files can be read in chat without
installing their runtimes.

Use Copilot Chat in **Ask** mode, not Agent or Edit mode.
Attach the named file using the context picker or paste its contents into chat.
Review generated code before applying it. Never use real personal data or secrets
in prompts or examples.

Follow each lab's numbered steps in order. Screenshots appear as compact previews
under the matching step; click a screenshot to open it at full size.

## 60-minute agenda

| Lab | Time | Screenshot included |
| --- | ---: | --- |
| [1. Configure Copilot Chat](labs/01-configure-copilot.md) | 5 min | Keyboard shortcuts filtered to Copilot Chat |
| [2. Copilot is multilingual](labs/02-multilingual.md) | 5 min | Spanish request answered with Python code |
| [3. Create unit tests](labs/03-unit-tests.md) | 10 min | Tests generated for `calculator.js` |
| [4. Explain and document code](labs/04-explain-document.md) | 10 min | Explanation of `MysteryFunction.java` |
| [5. Working with commands](labs/05-commands.md) | 5 min | `/help` commands and variables |
| [6. Refactoring code](labs/06-refactoring.md) | 10 min | Factorial method refactoring |
| [7. Role prompting](labs/07-role-prompting.md) | 5 min | Chat accepting a mentor role |
| [8. Working at a project level](labs/08-project-level.md) | 5 min | React and Bootstrap setup |
| Wrap-up: share one improved prompt and one verified result | 5 min | |
| **Total** | **60 min** | |

The agenda is timeboxed. For labs with multiple variants, try one first and
discuss the remaining variants. Project creation is a chat walkthrough;
installing and running a full React or Spring application is outside this hour.

## Sample files

| File | Used in |
| --- | --- |
| [MysteryFunction.java](samples/MysteryFunction.java) | Configure; explain and document |
| [ValidatorUtil.java](samples/ValidatorUtil.java) | Translate Java to Python |
| [calculator.js](calculator.js) | Generate Mocha tests |
| [calculator.test.js](calculator.test.js) | Three starter tests to extend |
| [FactorialCalculator.java](samples/FactorialCalculator.java) | Refactoring |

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

The eight topics and picture descriptions above match the supplied deck summary.
The SharePoint presentation itself was not accessible in this session, so its
slide text, speaker notes, and embedded pictures have not been independently
verified against these pages.
