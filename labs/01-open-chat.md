# Lab 1: Open Chat and Add Context (5 min)

**Goal:** Discover chat commands and explicitly supply file context.

**Setup:** This lab does not require Node.js, `npm install`, or a Java runtime.
You can ask Copilot to explain the sample code without running it.

## First-time setup: Sign in to GitHub Copilot Chat in VS Code

Complete these steps before starting the lab if you are new to Copilot Chat.

1. Create a [GitHub account](https://github.com/signup) if you do not have one,
   then open this lab's folder in an up-to-date version of VS Code.
2. Select the **Copilot** icon in VS Code and follow the setup or sign-in prompt.
   If Copilot Chat is missing, open **Extensions** (`Ctrl+Shift+X` on Windows/Linux
   or `Cmd+Shift+X` on macOS), search for **GitHub Copilot Chat**, and install the
   extension published by **GitHub**.
3. Choose **Sign in with GitHub** when prompted. In the browser, sign in to the
   GitHub account you want to use for Copilot and approve the requested
   authorization. Allow the browser to reopen VS Code if asked.
4. Return to VS Code and finish any Copilot setup prompts. Eligible personal
   accounts can use **Copilot Free** with usage limits; if you have a paid or
   organization-provided plan, use the account that has access to it.
5. Open the **Chat** view from the Copilot menu and send:

   ```text
   Explain what GitHub Copilot Chat can help me do in VS Code.
   ```

   A response confirms that you are ready to continue with the lab.

**If sign-in does not work:** Check the **Accounts** menu in VS Code to confirm
the correct GitHub account is signed in, then retry the Copilot sign-in prompt.
If Chat reports a usage limit or missing access, check your Copilot plan or ask
your organization's administrator to enable access. Button labels may vary by
VS Code version. Never paste your password or access token into chat.

## Steps

1. Try the original help command:

   ```text
   /help
   ```

   <a href="../images/vscode-command-help.png"><img src="../images/vscode-command-help.png" alt="VS Code help showing commands and variables" width="420"></a>

2. Inspect the available commands and context options. If `/help` is unavailable,
   type `/` and inspect the suggestions in VS Code instead.
3. In VS Code, try adding a file with the context picker or `#file` reference
   offered by your version. Attach [FactorialCalculator.java](../samples/FactorialCalculator.java)
   even if another file is open, then ask:

   ```text
   Explain the factorial method in the attached file.
   ```

**Optional extension:** Select the factorial method and ask Copilot Chat in VS Code:

   ```text
   Simplify the selected factorial method without changing its behavior.
   ```

**Checkpoint:** The response uses the attached file, not just the active tab.
`#file` supplies context; it is not a slash command. Commands and syntax in these
original screenshots may differ from your installed version.

[Original lab: Working with Commands](https://github.com/sharanyaskonandur/copilot-fundamentals-training-labs/blob/c7fe4fc793872095e2059edc8608c4013b31e53a/demos/copilot-chat-exercises/working-with-commands.md)
| [Back to agenda](../README.md)
