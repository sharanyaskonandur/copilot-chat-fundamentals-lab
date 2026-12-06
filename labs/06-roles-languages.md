# Lab 6: Roles and Languages (7 min)

**Goal:** See how a role instruction changes follow-up responses, then chat in
another natural language or translate a code sample.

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

1. Start a new chat without attaching a file. Ask for code in a natural language
   of your choice. Original Spanish prompt:

   ```text
   Importar todas las bibliotecas necesarias para FileStreaming
   ```

   Original German alternative:

   ```text
   Importiere alle erforderlichen Bibliotheken für FileStreaming
   ```

   <a href="../images/vscode-multilingual-1.png"><img src="../images/vscode-multilingual-1.png" alt="Spanish request answered with Python code" width="420"></a>

2. Inspect which programming language Copilot chose. Repeat with an explicit
   target programming language and file-streaming task to make the request less
   ambiguous. Copilot may continue answering in your natural language.
3. Open and attach [ValidatorUtil.java](../samples/ValidatorUtil.java), then use
   the original translation prompt:

   ```text
   translate this class to Python
   ```

   <a href="../images/vscode-multilingual-2.png"><img src="../images/vscode-multilingual-2.png" alt="Java-to-Python translation example" width="420"></a>

4. Review the translation. Try a different target language, such as Go or Lisp.
   You may copy the generated code into a new file; running it is not required.

**Source correction:** The original page calls the sample `Validator.java`, but
the source contains `ValidatorUtil.java`. Its checks are demonstration behavior,
not real-world identity validation. Use only fictional inputs.

**Checkpoint:** Identify the chosen programming language. If you tried code
translation, identify one difference in null handling, regular expressions, or
exceptions in the translated class.

[Original lab: Role Prompting](https://github.com/sharanyaskonandur/copilot-fundamentals-training-labs/blob/c7fe4fc793872095e2059edc8608c4013b31e53a/demos/copilot-chat-exercises/role-prompting.md)
| [Original lab: Copilot is Multilingual](https://github.com/sharanyaskonandur/copilot-fundamentals-training-labs/blob/c7fe4fc793872095e2059edc8608c4013b31e53a/demos/copilot-chat-exercises/copilot-multilingual.md)
| [Back to agenda](../README.md)
