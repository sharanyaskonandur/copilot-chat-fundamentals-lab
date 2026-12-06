# Lab 4: Generate and Review Tests with Ask, Plan, and Agent (15 min)

**Goal:** Compare how the same small task produces an answer, an implementation
plan, or changes to your workspace.

| Mode | Best used for | What to look for |
| --- | --- | --- |
| Ask | Understanding code and getting suggestions | Explanations or code in chat; no automatic workspace edits |
| Plan | Researching a change before approving implementation | A plan, validation steps, and possibly clarifying questions; no implementation changes before handoff |
| Agent | Carrying out a scoped coding task | File edits and tool use; commands may require approval, and execution can fail |

**Setup:** Open this repository locally in VS Code with Copilot enabled.
Use a local chat session, not a cloud or background agent. Install Node.js 22
or later for the test run; `npm install` is not required. Keep the same model
if available and attach [calculator.js](../calculator.js) in each fresh chat.
No programming experience is required: the three checks below have explicit
expected results.

Make sure `mode-demo.test.js` does not already exist. If it does, use an unused
filename consistently in the prompt and command instead; do not overwrite
someone else's work. Note existing Source Control changes before starting.

## One task, three modes

Use this **same prompt** in each pass:

```text
Create mode-demo.test.js in the repository root to test calculator.js.
Use CommonJS, node:test, and node:assert/strict, with no new dependencies.
Add exactly three tests:
- calculator(2, 3, "+") returns 5.
- calculator(2, 5, "-") returns -3.
- calculator(12, 0, "/") throws an Error with message "Division by zero".
Leave calculator.js, calculator.test.js, and package files unchanged.
Run node --test mode-demo.test.js and report the actual result.
Only create this test file and run that command; do not install packages.
```

### 1. Ask: get an answer (3 min)

Start a new chat, select **Ask** in the mode/agent picker, attach `calculator.js`,
and submit the prompt.

Review the suggested test code and command. **Do not apply or insert the code,
and do not run the command yourself yet.** Ask can describe how to complete the
task, but a code block or suggested command is not evidence of execution.
Check the Explorer and Source Control: no test file should have been created.

An illustrative response might say: "Here is the test file. Save it as
`mode-demo.test.js`, then run `node --test mode-demo.test.js`."
The exact wording and amount of code vary.

### 2. Plan: review the approach (4 min)

Start another new chat, select **Plan**, attach the same file, and submit the
same prompt. If Plan is exposed through `/plan` rather than the picker, invoke
`/plan` with the task above.

Review whether the plan identifies the new file, the three expected results,
the built-in test runner, and the files that must stay unchanged. Answer any
clarifying questions without expanding the scope.

An illustrative plan might be: inspect the calculator export, create three
tests, run the specified command, then report failures or success.
**Do not select Start Implementation or Open in Editor during this pass**:
those can hand off to Agent, which would stop this being a planning-only
comparison. Confirm the test file still does not exist.

### 3. Agent: implement and verify (6 min)

Start a third new **local** chat, select **Agent**, attach the same file, and
submit the same prompt. This fresh session keeps the task and context comparable
to the other two passes. For normal work, you can instead review a Plan response
and use **Start Implementation** to hand it off to Agent.

Review any tool permissions. Approve only the command
`node --test mode-demo.test.js` for this exercise; do not enable broad automatic
approval. Agent should create the test file and attempt to run it. If Node.js
is missing, a tool is denied, or a test fails, record that outcome instead of
treating an expected result as a successful run.

Inspect the new file and diff. Only the new test file should be added by this
task; the calculator, existing Mocha tests, and package files must stay unchanged.
Open the actual terminal/tool output: the target is **three passed tests,
zero failed tests**. A chat summary such as "all tests pass" alone is insufficient.

An illustrative successful summary might say: "Created `mode-demo.test.js`;
the test command ran with 3 passed and 0 failed." This is an expected example,
not a recorded result from your session.

### 4. Compare evidence (2 min)

| Check | Ask pass | Plan pass | Successful Agent pass |
| --- | --- | --- | --- |
| Main response | Suggested solution/code | Steps and validation plan | Implementation summary |
| Test file created automatically | No | No, before handoff | Yes |
| Test command executed | No | No, before handoff | Yes, if permitted and Node.js is available |
| Evidence to review | Suggested code | Plan and constraints | Diff and actual test output |

**Checkpoint:** Explain why "here is the code," "here is the plan," and "here
are the changes and test output" are different outcomes. Record what actually
happened, not just what the selected mode was expected to do. All three modes
can make mistakes; review their output.

**Version or access fallback:** Update VS Code and Copilot if a mode is missing.
If neither Plan nor `/plan` is available, ask in Ask mode for an implementation
plan without making edits, but label this as an **Ask-only approximation**.
If Agent is unavailable, review the suggested code without claiming an Agent
comparison. Without Node.js, observe Agent's file changes but record the test
run as blocked, not passed.

**Cleanup:** After reviewing the result, keep the new test file if useful or
remove only the file created in this exercise. Leave pre-existing work untouched.

[Copilot Plan-mode documentation](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-plan-mode)
| [Copilot Agent-mode documentation](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-agent-mode)
| [Back to agenda](../README.md)
