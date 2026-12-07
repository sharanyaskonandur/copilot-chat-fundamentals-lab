# Bonus Lab 6: Create a Custom Agent (10 min)

**Goal:** Create and select a focused code-review agent with reading and search
tools, then verify both its findings and its tool activity.

This optional lab is outside the 60-minute agenda. Use GitHub Copilot in VS Code
and the current repository folder. No runtime or package installation is needed.
Create the agent file manually; the agent should not edit code or run tests.

## What is a custom agent?

A custom agent combines role-specific instructions and tool choices in an
`.agent.md` file. You select it from the agent picker rather than repeating a
persona prompt in every conversation. A model preference is optional; this lab
uses your current model and needs no delegation or handoffs.

[Custom instructions](bonus-05-instructions.md) provide shared project guidance.
[Skills](bonus-04-skills.md) provide reusable workflows loaded when relevant.
A custom agent defines the active role and its supported tools. A sentence
saying "do not edit" is not a permission boundary; configure the tool set too.

## Steps

1. In the VS Code Explorer, open
   [.github/agents/lab-reviewer.agent.md](../.github/agents/lab-reviewer.agent.md).
   This workspace custom agent is included with the lab. Run **Chat: Open
   Customizations**, select **Agents**, and confirm **Lab Reviewer** appears.

   If the file is missing, create it at that path. Alternatively, use **New
   Agent** under **Workspace** in the customization editor and choose
   `.github/agents` as its location. Do not overwrite an existing agent file.

2. Compare the file with this agent definition. If it differs, edit it to match
   and save:

   ```markdown
   ---
   name: Lab Reviewer
   description: Inspect small code samples and their tests for a beginner-friendly behavior and coverage review.
   tools: ['read', 'search']
   ---

   Review the source and tests attached by the user.
   If either is missing, ask for it before reviewing coverage.

   Return these sections:
   - Behavior: explain one operation with concrete inputs and its expected result.
   - Test coverage: identify one important behavior not covered by the supplied
     tests, or state that no gap was found within the reviewed scope.
   - Verification: cite the relevant files and lines, distinguish source
     inspection from executed tests, and explain any limits of the review.

   Check each claim against the source and supplied tests.
   Do not invent validation rules, edit files, run commands, or delegate work.
   Stop after the review; suggestions are not permission to implement changes.
   ```

3. Open **Agents** in the customization editor and check that **Lab Reviewer**
   appears without file errors. Start a fresh chat in the same repository with
   the GitHub Copilot harness and select **Lab Reviewer** in the agent picker.
   Inspect its tools: only reading and search should be enabled, not editing,
   terminal execution, or delegation. Do not add extra tools for this exercise.

4. Attach [calculator.js](../calculator.js) and
   [calculator.test.js](../calculator.test.js). Send a short request without
   repeating the agent's instructions:

   ```text
   Review these files.
   ```

5. Verify the result, not just its headings:

   - Does the operation example match the calculator implementation?
   - Is the reported test gap actually absent from the attached tests?
   - Do the cited locations support the claims?
   - Does **Verification** clearly distinguish inspection from execution?

   In the original starter tests, addition, division, and division by zero are
   covered. Multiplication is one possible gap. If you extended the tests in
   Lab 4, inspect the current file instead; do not assume that gap remains.

6. Check tool activity and workspace changes. Expect only reading/search
   activity and no application changes or test execution. If the agent requests
   an unexpected capability, do not approve it; check the agent configuration.
   Switch back to **Ask** or the general-purpose **Agent** when finished.

## Compatibility and fallback

If the custom agent is missing, check the saved `.agent.md` filename, YAML
frontmatter, workspace location, and selected harness. Use the editor's tool
completions to check that `read` and `search` are recognized. Tool restrictions
can differ in other harnesses; this example targets GitHub Copilot.

If your VS Code version lacks custom agents, paste the Markdown body from step 2
into **Ask** mode and attach the two files. That lets you practice the review
prompt, but it does not create a custom agent or demonstrate its tool restrictions.

**Checkpoint:** Confirm the agent was selected, verify one concrete behavior
and one coverage finding (or a justified no-gap result), and check that no
commands or edits occurred. Custom agents still require human review.
Review the agent file before sharing it through source control.

[VS Code documentation: Custom agents](https://code.visualstudio.com/docs/agent-customization/custom-agents)
| [Back to agenda](../README.md)
