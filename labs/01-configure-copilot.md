# Lab 1: Configure Copilot Chat (5 min)

**Goal:** Configure a shortcut and explore Copilot Chat settings.

![Keyboard shortcuts filtered to Copilot Chat commands](../images/vscode-shortcuts.png)

## Steps

1. Open the Copilot menu: use the Copilot status icon in VS Code, or
   **Tools > GitHub Copilot** in IntelliJ IDEA. Menu locations vary by version.
2. Open **Edit Keyboard Shortcuts** or your IDE's keymap settings. Search for
   Copilot Chat commands and assign a shortcut to **Explain This** (`/explain`
   in the original example). Use an unused shortcut.
3. Open [MysteryFunction.java](../samples/MysteryFunction.java), select its
   `mystery` method, and use your shortcut to request an explanation in chat.
4. Try assigning a shortcut to another available chat command.
5. Open **Edit Settings** or your IDE's Copilot settings. Explore the available
   chat options and compare them with another participant's IDE.

![VS Code Copilot configuration](../images/vscode-config.png)
![IntelliJ IDEA Copilot configuration](../images/intellij-config.png)
![Explain This shortcut](../images/vscode-explain-this.png)
![VS Code Copilot settings](../images/vscode-settings.png)
![IntelliJ IDEA Copilot settings](../images/intellij-settings.png)

**Fallback prompt:** If the shortcut or command is unavailable, attach the file:

```text
Explain the selected mystery method in MysteryFunction.java.
```

**Checkpoint:** Your shortcut opens a code explanation, and you can find the
Copilot settings. Settings differ between IDEs; do not assume feature parity.

[Original lab: Configure Copilot Chat](https://github.com/sharanyaskonandur/copilot-fundamentals-training-labs/blob/c7fe4fc793872095e2059edc8608c4013b31e53a/demos/copilot-chat-exercises/configure-copilot.md)
| [Back to agenda](../README.md)
