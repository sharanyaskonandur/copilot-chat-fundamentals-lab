# Lab 6: Roles and Languages (7 min)

**Goal:** See how a role instruction changes follow-up responses, then chat in
Dutch or translate a code sample.

Try the mentor role, then choose one language or code-translation prompt.
The remaining variants are optional extensions within the same lab.

## Role prompting

1. Start a fresh conversation. Use the original role prompt:

   ```text
   act as a mentor and after every request tell me how I could improve it
   ```

   <a href="../images/copilot-role-1.png"><img src="../images/copilot-role-1.png" alt="Copilot accepting the mentor role" width="420"></a>

2. In the same conversation, use the original code request:

   ```text
   can you give me the code to a NodeJS Express server App
   ```

   <a href="../images/copilot-role-2.png"><img src="../images/copilot-role-2.png" alt="Mentor response to the Express server request" width="420"></a>

3. Review both the suggested code and the mentor's advice about improving your
   request. Do not install Express or create a server for this chat exercise.
4. Make your request more specific using that feedback. Compare the next
   response with the first one and check whether it still follows the mentor role.

**Checkpoint:** The response includes useful prompt-improvement advice in
addition to code. A role changes the style of a response, not its reliability;
still review the generated suggestion.

## Languages and code translation

1. Start a new chat in **Ask** mode without attaching a file. Ask for code in
   Dutch:

   ```text
   Importeer alle bibliotheken die nodig zijn om een bestand te streamen.
   ```

2. Inspect which programming language Copilot chose. Repeat with an explicit
   target programming language and file-streaming task to make the request less
   ambiguous:

   ```text
   Schrijf Python-code die een tekstbestand regel voor regel leest zonder het
   hele bestand in het geheugen te laden. Gebruik alleen de standaardbibliotheek
   en leg de code uit in het Nederlands.
   ```

   Compare the responses. Dutch is the natural language of the request and
   explanation; Python is the programming language of the generated code.
3. Open and attach [ValidatorUtil.java](../samples/ValidatorUtil.java), then use
   this Dutch translation prompt:

   ```text
   Vertaal deze Java-klasse naar Python. Behoud het gedrag en leg de verschillen
   uit in het Nederlands.
   ```

   <a href="../images/vscode-multilingual-2.png"><img src="../images/vscode-multilingual-2.png" alt="Java-to-Python translation example" width="420"></a>

4. Review the translation. Try a different target language, such as Go or Lisp.
   You may copy the generated code into a new file; running it is not required.

**Source correction:** The original page calls the sample `Validator.java`, but
the source contains `ValidatorUtil.java`. Its checks are demonstration behavior,
not real-world identity validation. Use only fictional inputs.

**Checkpoint:** Check that the explicit prompt produces Python code with a Dutch
explanation. If you tried code translation, identify one difference in null
handling, regular expressions, or exceptions in the translated class.

[Original lab: Role Prompting](https://github.com/sharanyaskonandur/copilot-fundamentals-training-labs/blob/c7fe4fc793872095e2059edc8608c4013b31e53a/demos/copilot-chat-exercises/role-prompting.md)
| [Original lab: Copilot is Multilingual](https://github.com/sharanyaskonandur/copilot-fundamentals-training-labs/blob/c7fe4fc793872095e2059edc8608c4013b31e53a/demos/copilot-chat-exercises/copilot-multilingual.md)
| [Back to agenda](../README.md)
