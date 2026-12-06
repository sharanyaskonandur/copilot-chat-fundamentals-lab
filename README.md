# GitHub Copilot Chat: 1-Hour Lab

A beginner-friendly, hands-on lab focused only on Copilot Chat: explain code,
write documentation, generate tests, refactor, and improve prompts.

**Before the session:** Have VS Code with GitHub Copilot Chat enabled, a GitHub
account with Copilot access, and Node.js 22 or later. Clone or download this
repository and open its folder in VS Code. No package installation is needed.

Use **Ask** mode throughout, not Agent or Edit mode. If your IDE does not have a
mode selector, use its regular chat panel. Review suggestions and manually apply
only the code you understand. Do not paste secrets or private data into chat.

| Exercise | Time |
| --- | ---: |
| 1. Open chat and add context | 5 min |
| 2. Explain code | 10 min |
| 3. Document code | 10 min |
| 4. Generate and run unit tests | 15 min |
| 5. Refactor without changing behavior | 10 min |
| 6. Role prompting and multilingual chat | 10 min |
| **Total** | **60 min** |

## 1. Open chat and add context (5 min)

Open [calculator.js](calculator.js) and the Copilot Chat panel. Attach the file
using the chat context picker (usually **Add Context** or a paperclip). If file
attachments are unavailable, paste its contents into the prompt.

```text
Using the attached calculator.js, summarize what this module does in
three bullets. Do not change any files.
```

Type `/` in the chat input and inspect the available commands. Command support
varies by IDE and version; the plain-language prompts in this lab work without
slash commands.

**Checkpoint:** The response describes this calculator, not a generic example.
Keep attaching the relevant files when you start a new conversation.

## 2. Explain code (10 min)

Keep `calculator.js` attached. Compare a short prompt with a specific one:

```text
Explain this code.
```

```text
Explain calculate() to a JavaScript beginner. Describe its inputs,
return value, supported operations, and errors. Walk through
calculate("divide", 12, 3) step by step. Do not rewrite the code.
```

Follow up:

```text
What happens with a zero divisor, an unsupported operation, a numeric
string, NaN, and Infinity? Point to the relevant checks in the file.
```

**Checkpoint:** Verify the explanation against the code. Division by zero
throws `RangeError`; non-finite or non-number operands throw `TypeError`;
an unsupported operation with valid operands throws `Error`.

## 3. Document code (10 min)

Ask for documentation with an explicit format and constraint:

```text
Write a JSDoc comment for calculate() in the attached calculator.js.
Include parameter types, supported operation names, the return type,
errors, and two usage examples. Return only the comment; do not change
the implementation or add inline comments.
```

Review it, then paste the comment immediately above `calculate()`.

Follow up:

```text
Check this documentation against the implementation. Is anything
inaccurate or missing? Keep the explanation concise.
```

**Checkpoint:** The documentation describes actual behavior, including input
validation and division by zero. Examples use the exported `calculate` function.

## 4. Generate and run unit tests (15 min)

Attach both `calculator.js` and [calculator.test.js](calculator.test.js).
Run the three starter tests in your terminal:

```sh
npm test
```

First try:

```text
Write tests for this calculator.
```

Then make the request precise:

```text
Extend the attached calculator.test.js using only node:test and
node:assert/strict, with CommonJS imports and no external dependencies.
Keep the existing tests. Add tests for subtract and multiply, negative
numbers, zero operands, fractional results, division by zero, unsupported
operations, and invalid operands including strings, NaN, and Infinity
in either operand position. Assert error types and messages.
Return the complete test file.
```

Review and copy the result into `calculator.test.js`, then run `npm test` again.
If a test fails, attach the current files and paste the failure:

```text
Explain this test failure using the attached implementation and tests.
Identify whether the expectation or implementation is wrong before
suggesting the smallest correction. Do not weaken a test just to pass.
```

**Checkpoint:** The expanded tests pass, cover the requested edge cases, and
check results and errors rather than merely calling the function.
If time runs short, prioritize subtraction, multiplication, division by zero,
and invalid operands.

## 5. Refactor without changing behavior (10 min)

Attach the current `calculator.js` and `calculator.test.js`.

```text
Refactor calculate() to make operation dispatch easier to read.
Preserve the CommonJS export, supported operations, input validation
order, return values, error types, and exact error messages.
Do not add dependencies or new features. Return the proposed function
and explain the changes.
```

Compare the suggestion with the original, apply it manually, and run:

```sh
npm test
```

Follow up:

```text
Review the refactor against the tests. What behavior might still be
untested? Suggest one meaningful regression test.
```

**Checkpoint:** The existing and expanded tests still pass. A readability
improvement must not silently accept previously invalid inputs.

## 6. Role prompting and multilingual chat (10 min)

Start a fresh conversation and attach the current calculator and tests.

```text
Act as a JavaScript mentor. Review these files for one concrete
improvement. Explain the tradeoff, and show how I could make my prompt
more specific. Do not modify files or add new features.
```

Ask the same question in a natural language of your choice, or use:

```text
Explain calculate() in Spanish for a beginner. Keep JavaScript
identifiers unchanged and include one example.
```

Then explore programming-language translation without setting up another project:

```text
Translate calculate() to Python. Preserve its supported operations and
validation intent. Explain differences in number handling and exception
types rather than claiming the behavior is identical. Do not create files.
```

**Checkpoint:** Compare the responses. Identify one claim you verified, one
language difference, and one prompt you improved. The translation is a discussion
exercise; no Python installation is required.

---

Adapted from the
[Copilot Chat exercises](https://github.com/sharanyaskonandur/copilot-fundamentals-training-labs/tree/main/demos/copilot-chat-exercises).
This shortened lab omits IDE customization, screenshots, full-project generation,
and unrelated demos. See [LICENSE](LICENSE) for the original MIT license notice.
