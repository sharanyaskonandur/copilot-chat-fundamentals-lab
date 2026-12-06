# Lab 5: Working with Commands (5 min)

**Goal:** Discover chat commands and explicitly supply file context.

![VS Code help showing commands and variables](../images/vscode-command-help.png)

## Steps

1. Try the original help command:

   ```text
   /help
   ```

2. Inspect the available commands and context options. If `/help` is unavailable,
   type `/` and inspect the suggestions instead. Compare VS Code and IntelliJ
   IDEA if both are represented in the group.
3. In VS Code, try adding a file with the context picker or `#file` reference
   offered by your version. Attach [FactorialCalculator.java](../samples/FactorialCalculator.java)
   even if another file is open, then ask:

   ```text
   Explain the factorial method in the attached file.
   ```

4. In IntelliJ IDEA, try `/simplify` if available, with that method selected.
   In any IDE, the plain-language alternative is:

   ```text
   Simplify the selected factorial method without changing its behavior.
   ```

![IntelliJ IDEA chat help](../images/intellij-command-help.png)

**Checkpoint:** The response uses the attached file, not just the active tab.
`#file` supplies context; it is not a slash command. Commands and syntax in these
original screenshots may differ from your installed version.

[Original lab: Working with Commands](https://github.com/sharanyaskonandur/copilot-fundamentals-training-labs/blob/c7fe4fc793872095e2059edc8608c4013b31e53a/demos/copilot-chat-exercises/working-with-commands.md)
| [Back to agenda](../README.md)
