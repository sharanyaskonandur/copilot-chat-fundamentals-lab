# Bonus Lab 4: Create and Use an Agent Skill (10 min)

**Goal:** Turn a repeated mentor-style code explanation into a reusable skill,
then compare explicit invocation with automatic selection.

This optional lab is outside the 60-minute agenda. Use a local **Agent** session
with GitHub Copilot in VS Code. No language runtime or package installation is
required. Create the skill manually; do not ask Agent to edit application files
or run commands.

## What is a skill?

A role prompt, like the mentor prompt in [Lab 6](06-roles-languages.md), guides
the current conversation. A skill stores a reusable workflow in a folder with
a `SKILL.md` file. Its name and description help Copilot discover it; the full
instructions load when the skill is invoked or selected for a relevant task.

Custom instructions primarily define ongoing coding guidelines. Skills define
task-specific workflows and can include supporting examples or scripts. This
lab uses instructions only. Review any skill before using it, especially if it
includes scripts or external tools.

## Steps

1. In the VS Code Explorer, open
   [.github/skills/code-mentor/SKILL.md](../.github/skills/code-mentor/SKILL.md).
   This is the workspace skill included with the lab. Run **Chat: Open
   Customizations** and select **Skills** to see whether VS Code lists it.

   If the file is missing, create it at that path. The directory name and the
   frontmatter `name` must both be `code-mentor`. If VS Code's customization
   editor is available, you can also create the skill there and choose the
   workspace location.

2. Compare the file with this skill definition. If it differs, edit it to match
   and save:

   ```markdown
   ---
   name: code-mentor
   description: Explain code for beginners and suggest a better follow-up prompt. Use when asked for a mentor-style code explanation.
   ---

   # Code mentor

   Explain the attached code using these four headings:

   1. Plain-language explanation
   2. Example input and output
   3. One edge case
   4. Suggested follow-up prompt

   Base the example and edge case on the actual code, not assumed behavior.
   If no code is attached, ask the user to attach it before explaining.
   Do not modify files or run commands.
   ```

3. Start a fresh local **Agent** chat and attach
   [calculator.js](../calculator.js) using the context picker. Type `/` and select
   `code-mentor` from the available skills. Add this request:

   ```text
   Explain the attached calculator for a beginner. Do not modify files or run
   commands.
   ```

4. Review the tool activity and answer. Confirm that Copilot loaded the skill,
   used all four headings, and gave an example consistent with the code.
   Check its edge case against the implementation rather than trusting the
   explanation. No application files should change and no commands should run.

5. Start another fresh local **Agent** chat, attach the same file, and ask
   without using the slash command:

   ```text
   Give me a mentor-style explanation of this code. Do not modify files or run
   commands.
   ```

   Check tool activity to see whether the skill was selected automatically.
   An answer with similar headings alone is not proof that the skill loaded.
   Discovery makes a skill available; it does not guarantee automatic selection.
   If it was not selected, explicitly invoke it as in step 3.

## Compatibility and fallback

If the skill is missing from the `/` menu, check that the file is saved, the
frontmatter is valid, and the skill location is supported. Start a fresh chat
in the same workspace and use the GitHub Copilot harness.

If your VS Code version does not support skills, paste the workflow instructions
from step 2 into **Ask** mode with the sample attached. You can still practice
the workflow, but this fallback does not demonstrate skill discovery or loading.

**Checkpoint:** Identify the difference between a one-conversation role prompt
and a reusable skill. Verify explicit loading, all four output sections, and
one correct input/output example. Record automatic selection separately from
explicit invocation; neither guarantees that the explanation is correct.

[VS Code documentation: Agent Skills](https://code.visualstudio.com/docs/agent-customization/agent-skills)
| [Back to agenda](../README.md)
