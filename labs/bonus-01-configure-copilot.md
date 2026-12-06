# Bonus Lab 1: Configure Copilot Chat (5 min)

**Goal:** Configure a shortcut and explore Copilot Chat settings.

## Steps

1. Open the Copilot Chat panel in VS Code. Menu locations vary by version.

   <a href="../images/vscode-config.png"><img src="../images/vscode-config.png" alt="VS Code Copilot configuration menu" width="420"></a>

2. Open the Command Palette and run **Preferences: Open Keyboard Shortcuts**.
   Search for Copilot Chat commands and assign a shortcut to **Explain This**
   (`/explain` in the original example). Use an unused shortcut.

   <a href="../images/vscode-shortcuts.png"><img src="../images/vscode-shortcuts.png" alt="Keyboard shortcuts filtered to Copilot Chat commands" width="420"></a>

   <a href="../images/vscode-explain-this.png"><img src="../images/vscode-explain-this.png" alt="Explain This shortcut" width="320"></a>

3. Open [MysteryFunction.java](../samples/MysteryFunction.java), select its
   `mystery` method, and use your shortcut to request an explanation in chat.
4. Try assigning a shortcut to another available chat command.
5. Run **Preferences: Open Settings (UI)** from the Command Palette and search
   for Copilot Chat. Explore the available chat options.

   <a href="../images/vscode-settings.png"><img src="../images/vscode-settings.png" alt="VS Code Copilot settings" width="420"></a>

**Fallback prompt:** If the shortcut or command is unavailable, attach the file:

```text
Explain the selected mystery method in MysteryFunction.java.
```

**Checkpoint:** Your shortcut opens a code explanation, and you can find the
Copilot settings in VS Code. Settings and menu labels may vary by version.

[Original lab: Configure Copilot Chat](https://github.com/sharanyaskonandur/copilot-fundamentals-training-labs/blob/c7fe4fc793872095e2059edc8608c4013b31e53a/demos/copilot-chat-exercises/configure-copilot.md)
| [Back to agenda](../README.md)
