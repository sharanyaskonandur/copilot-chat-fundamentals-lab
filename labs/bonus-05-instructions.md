# Bonus Lab 5: Add Custom Instructions (10 min)

**Goal:** Save project guidance once, then check whether Copilot applies it in a
fresh conversation without repeating the rules in your prompt.

This optional lab is outside the 60-minute agenda. Use **Ask** mode with GitHub
Copilot in the current repository folder, not a separate worktree. No runtime or
package installation is required. Create instruction files manually.

## What are custom instructions?

Custom instructions store reusable project guidance, such as explanation style,
coding conventions, or testing expectations. A project-wide instructions file
applies broadly; a targeted instructions file can apply to matching file paths.

Unlike a [skill](bonus-04-skills.md), instructions are not a workflow you invoke
with a slash command. Unlike a [custom agent](bonus-06-custom-agents.md), they do
not define a separate role or its available tools. Instructions guide responses;
they do not enforce permissions or guarantee correctness.

## Steps

1. Start a fresh **Ask** chat and attach [calculator.js](../calculator.js).
   Keep this baseline response for comparison:

   ```text
   Explain this function for a beginner. Do not modify files or run commands.
   ```

2. In the VS Code Explorer, open
   [.github/copilot-instructions.md](../.github/copilot-instructions.md) at the
   repository root. This workspace instruction file is included with the lab.
   If it is missing, create it at that path. If you have added your own rules,
   preserve them and make only compatible edits.

   Compare it with the following Markdown. This project-wide file needs no YAML
   frontmatter:

   ```markdown
   # Lab explanation guidelines

   - Use plain language when explaining code.
   - Include one example with concrete inputs and the expected output or error.
   - Finish code explanations with a "Verification" section.
   - In that section, distinguish inspection of source code from executed tests.
     If no tests ran, say so explicitly.
   ```

3. Save the file. Run **Chat: Open Customizations** from the Command Palette
   and open **Instructions** to check that VS Code discovers it.

4. Start a fresh **Ask** chat in the same workspace, attach only
   [calculator.js](../calculator.js), and repeat the prompt from step 1.
   Do not paste or attach the instructions for this automatic-loading check.

5. Inspect the response's **References** section, where available, for the
   instruction file. Compare the response with the baseline:

   - Is there a concrete input/output example consistent with the source?
   - Does the response end with a **Verification** section?
   - Does it clearly state that tests were not run?

   For example, `calculator(2, 3, "^")` returns `8`: this implementation uses
   `^` to select exponentiation, not JavaScript's bitwise XOR behavior.
   A matching response format alone does not prove the instructions loaded.

## Optional extension: file-specific instructions

Open [.github/instructions/calculator-tests.instructions.md](../.github/instructions/calculator-tests.instructions.md).
This file is included as an example of file-specific instructions. If missing,
create it at that path:

```markdown
---
applyTo: "**/calculator.test.js"
---

# Calculator test guidance

- Keep the existing tests when suggesting additions.
- Use Mocha, CommonJS, and node:assert/strict.
- Match the current calculator behavior; do not invent input validation.
```

The glob is relative to the workspace root, not the instructions directory.
Start a fresh **Ask** chat and attach [calculator.js](../calculator.js) and
[calculator.test.js](../calculator.test.js). Ask:

```text
Suggest one additional test for this calculator. Return the test in chat only.
Do not modify files or run commands.
```

Check whether the targeted instructions were included and whether the proposed
test follows them. Review the suggestion; applying or running it is not required.

## Compatibility and fallback

If the instructions are not listed, check the location and saved filename, and
confirm that you are using GitHub Copilot in the same repository. For targeted
instructions, also check the `applyTo` pattern and attach the matching file.
If inclusion is unclear, consult the troubleshooting guidance in the official
documentation rather than assuming the rules were loaded.

If automatic instructions are unavailable, attach the instruction file using
**Add Context** or paste its rules into **Ask** mode. This demonstrates manual
guidance, not automatic loading.

**Checkpoint:** Identify project-wide versus file-specific guidance. Verify one
correct example and distinguish file discovery, instruction inclusion, and
observed compliance. Review your changes before sharing them; do not commit
experimental rules automatically or put secrets in instructions.

[VS Code documentation: Custom instructions](https://code.visualstudio.com/docs/agent-customization/custom-instructions)
| [Back to agenda](../README.md)
