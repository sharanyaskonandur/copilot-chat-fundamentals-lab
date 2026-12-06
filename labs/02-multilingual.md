# Lab 2: Copilot is Multilingual (5 min)

**Goal:** Chat in another natural language and translate a code sample.

## Steps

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

**Checkpoint:** Identify the chosen programming language and one difference in
null handling, regular expressions, or exceptions in the translated class.

[Original lab: Copilot is Multilingual](https://github.com/sharanyaskonandur/copilot-fundamentals-training-labs/blob/c7fe4fc793872095e2059edc8608c4013b31e53a/demos/copilot-chat-exercises/copilot-multilingual.md)
| [Back to agenda](../README.md)
