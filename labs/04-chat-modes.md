# Lab 4: Ask, Plan and Agent Modes (15 min)

**Files:** [calculator.js](../calculator.js) and
[calculator.test.js](../calculator.test.js) at the repository root.

## Goal

Use the same calculator-test task across three Copilot Chat modes and see how
each stage behaves.

| Mode | What it does | Changes your files? |
| --- | --- | --- |
| Ask | Answers questions and explains code | No automatic edits |
| Plan | Builds a step-by-step plan before implementation | No implementation edits before handoff |
| Agent | Implements a task or reviewed plan; edits files and can run commands | Yes; edits may already be saved before you review them |

**The task:** Add better unit tests for the calculator.

## Before you start

Open the Chat view and find the mode/agent picker near the chat box.
Use a local VS Code chat session. Start a fresh chat for Ask and another for
Plan; keep the Plan conversation when switching to Agent so it can see the plan.
Note any existing changes to `calculator.test.js` before starting.

You do not need Node.js for parts 1-3. Running the tests in part 4 is optional.
If Plan is not in your picker, use `/plan` if available. Otherwise, stay in Ask
for part 2 and add "Don't write any code yet, just give me a numbered plan."
Label this an **Ask-only approximation**, not an actual Plan-mode run.

## Part 1: Ask mode (4 min)

1. Select **Ask** and attach `calculator.js` using `#file` or the context picker.
2. Send this prompt:

   ```text
   Explain what this calculator does. Then list the edge cases a good set of
   unit tests should cover.
   ```

3. Read the answer and check that no files changed. Ask provides an explanation
   or suggested code; it does not automatically apply it.

**Checkpoint:** The list includes all six operators (`+`, `-`, `*`, `%`, `^`,
`/`), division by zero, and an invalid operator. Here `^` means exponentiation,
not bitwise XOR. Negative and fractional operands are useful additional cases.

## Part 2: Plan mode (4 min)

1. Start a new chat, select **Plan**, and attach `calculator.js` and
   `calculator.test.js`.
2. Send this prompt:

   ```text
   Plan how to extend calculator.test.js so it covers every operator and both
   error cases in calculator.js. Use Mocha, CommonJS, and node:assert/strict.
   Keep the existing tests. List each test case you will add and its expected
   result. Match the current implementation; do not invent input validation.
   Only calculator.test.js may change during implementation.
   ```

3. Review the plan. Refine it with a follow-up:

   ```text
   Also add tests with negative and fractional numbers. Keep each test short.
   ```

**Checkpoint:** The plan covers all six operators and the exact errors
`Division by zero` and `Invalid operator`. No implementation files have changed.
Do not select **Start Implementation** or **Open in Editor** until you are
ready for the Agent stage; these can hand off to Agent.

## Part 3: Agent mode (6 min)

1. Switch to **Agent** in the same conversation, or use **Start Implementation**
   if available, so the agent can see the reviewed plan.
2. Send this prompt:

   ```text
   Implement the reviewed plan. Only change calculator.test.js.
   Keep the existing tests and any pre-existing work. Do not change
   calculator.js or package files, and do not install packages.
   Do not run terminal commands yet; I will choose whether to run tests.
   ```

3. Watch which files the agent reads and edits. Review the changes in the diff
   view. Use **Keep** or **Undo**, if available, to accept or roll back the
   agent's tracked edits. Edits may already be saved; review is not a guarantee
   that files remained unchanged until approval.
4. If a terminal-command request appears despite the prompt, skip or deny it
   for now. Do not enable broad automatic approval.

**Checkpoint:** Only `calculator.test.js` changed, its existing tests remain,
and the new tests match the plan. Generated tests are not verified merely
because Agent says they are correct.

## Part 4: Run the tests (optional, after the timed exercise)

Only if Node.js 22 or later is installed, run `npm install` from the repository
root to install the existing Mocha dependency. Then run:

```sh
npm test
```

Review the actual output before claiming the tests passed. If one fails, ask:

```text
Why did this test fail? Compare the expectation with calculator.js.
Fix an incorrect test expectation, not calculator.js. If the implementation
has a bug, report it rather than changing it or weakening the test.
```

Without Node.js, review the expected results in chat and record execution as
**not run**, not passed.

## Discuss (1 min)

Which mode would you use to understand code, design a change, or make the change?
Why is it useful to review a plan before letting Agent edit files?

## Stay safe

Agent edits real files. Review every change and approve commands only when you
understand them. To start over, undo only this exercise's tracked edits; do not
restore the whole file if it contains pre-existing work.

[Copilot Plan-mode documentation](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-plan-mode)
| [Copilot Agent-mode documentation](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-agent-mode)
| [Back to agenda](../README.md)
