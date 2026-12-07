# Bonus Lab 4: Create and Use an Agent Skill (15 min)

**Goal:** Create a reusable, task-specific skill and observe how Copilot uses
it to explain [calculator.js](../calculator.js). This lab is optional and
outside the 60-minute agenda.

## What is a skill? (2 min)

An agent skill is a folder containing a `SKILL.md` file and, optionally,
supporting scripts or resources. Copilot uses the skill's description to
decide whether it is relevant to a request, then loads its instructions when
needed. A skill is not a new chat mode.

Use repository custom instructions for guidance relevant to nearly every task,
such as coding conventions. Use skills for detailed, repeatable workflows
needed only for particular tasks, such as a structured calculator walkthrough.
This exercise needs only `SKILL.md`; scripts and dependencies are not required.

## Before you start

Open this repository locally in VS Code with Copilot enabled. Use a version
that supports agent skills and a local **Agent** chat session. No Node.js,
package installation, or test execution is needed.

Note any existing changes before starting. Create the skill manually, then ask
Agent only to read files and explain code. Do not enable broad automatic
approval. If Agent requests an edit or terminal command, skip or deny it.

## Part 1: Create the skill (5 min)

1. In the VS Code Explorer, create this folder and file at the repository root:

   ```text
   .github/
     skills/
       calculator-walkthrough/
         SKILL.md
   ```

   This is a repository-scoped skill, not a personal skill installed for all
   projects. If the file already exists, inspect it first and do not overwrite
   pre-existing work.

2. Add the following content and save the file:

   ```markdown
   ---
   name: calculator-walkthrough
   description: Explain this repository's calculator to a beginner using a structured walkthrough. Use when asked for a calculator walkthrough, supported operators, or example calculations.
   ---

   # Calculator walkthrough

   Read calculator.js at the repository root before answering.
   Do not modify files, run terminal commands, or install packages.
   Match the current implementation; do not invent input validation.

   Use these four headings in your response:

   ## Summary
   Explain the function's arguments and return value in plain language.

   ## Operators
   List every supported operator and what it does.
   Explain that ^ means exponentiation here, not bitwise XOR.

   ## Examples
   Show three calls with their expected results: addition, exponentiation,
   and division by zero. Label them as expected, not executed.

   ## Caveats
   Include both exact error messages and explain that the function does
   not validate whether operands are finite numbers.
   ```

3. Identify the two required YAML frontmatter fields: `name` identifies the
   skill, and `description` explains what it does and when to use it.
   Keep the lowercase, hyphenated name aligned with the folder name.
   The Markdown body defines the workflow; the filename must be `SKILL.md`.

**Checkpoint:** The saved path is
`.github/skills/calculator-walkthrough/SKILL.md`, with YAML frontmatter enclosed
by `---`. You have created only a skill file, not changed the calculator.

## Part 2: Try the skill (5 min)

1. Start a fresh local **Agent** chat after saving the skill. Send this prompt
   without attaching `SKILL.md`, so you can observe skill discovery:

   ```text
   Give me a beginner-friendly calculator walkthrough for calculator.js,
   including supported operators and example calculations.
   Only read files and explain; do not edit files or run terminal commands.
   ```

2. Inspect the visible activity or tool details, if your version exposes them,
   for evidence that Copilot loaded `calculator-walkthrough` or read its
   `SKILL.md`. Output matching the format alone is not proof of skill loading.
   If there is no evidence, try a fresh Agent chat with this explicit request:

   ```text
   Use the calculator-walkthrough skill to explain calculator.js.
   Only read files and explain; do not edit files or run terminal commands.
   ```

3. Review the explanation against the source. It should use **Summary**,
   **Operators**, **Examples**, and **Caveats**, cover all six operators
   (`+`, `-`, `*`, `%`, `^`, `/`), and include both exact errors:
   `Division by zero` and `Invalid operator`.

   Check example expectations such as `calculator(2, 3, '+')` returning `5`,
   `calculator(2, 3, '^')` returning `8`, and `calculator(2, 0, '/')` throwing
   `Division by zero`. These are source-based expectations, not executed tests.

**Checkpoint:** Record whether skill loading was observed, not observable, or
unavailable. Confirm no application files changed and no commands ran.

## Part 3: Refine and compare (3 min)

1. Add one instruction under `## Caveats` in your skill:

   ```text
   End with one question that checks the learner's understanding of ^.
   ```

2. Save the file and start a fresh Agent chat. Repeat the explicit skill prompt
   from Part 2. Check whether the explanation now includes the understanding
   question as well as the four required headings.
3. Discuss what belongs in the skill's description versus its body, and why
   this workflow should not be included in every unrelated coding request.

**Fallback if skills are unavailable or loading cannot be confirmed:** In
**Ask** mode, attach `SKILL.md` and `calculator.js` with the context picker.
Ask Copilot to follow the attached instructions without editing files or
running commands. Label this a **manual-context approximation**, not automatic
skill discovery. Updating VS Code and Copilot may be necessary to try the
actual skill workflow.

## Stay safe

Skills can include scripts or instructions to use tools. Inspect any downloaded
skill and its supporting resources before using it; do not trust it merely
because it comes from a public repository. This example needs no scripts or
tool pre-approvals. Prompt restrictions are not a security boundary: review
activity, file changes, and permission requests yourself.

Keep the skill if you want to reuse it. To undo the exercise, remove only the
file you created, or undo only your edits if the file existed before the lab.
Do not restore or delete unrelated work.

[About agent skills](https://docs.github.com/en/copilot/concepts/customizations/agent-skills)
| [Creating agent skills](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills)
| [Back to agenda](../README.md)
