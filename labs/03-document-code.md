# Lab 3: Document Code (8 min)

**Goal:** Generate accurate Javadoc without changing the implementation.

## Steps

1. Open and attach [MysteryFunction.java](../samples/MysteryFunction.java).
   Use the explanation from [Lab 2: Explain Code](02-explain-code.md) to check
   the generated documentation.
2. Ask for documentation with the original prompt:

   ```text
   document the code using Javadocs annotation, including inline comments
   ```

   <a href="../images/document.png"><img src="../images/document.png" alt="Copilot generating Javadoc documentation" width="420"></a>

3. Make a follow-up more specific about the expected format, items, or examples.
   For example, request `@param`, `@return`, and a short usage example without
   changing the implementation.
4. Review the generated documentation and manually insert it into the Java
   file. Check the claims against the actual method before accepting them.

   <a href="../images/vscode-insert-code.png"><img src="../images/vscode-insert-code.png" alt="Inserting generated code into a file" width="320"></a>

**Checkpoint:** Documentation describes recursive Fibonacci calculation:
`mystery(5)` is `5`. It should not claim that negative inputs are rejected;
the existing base case returns them unchanged.

[Original lab: Explain and Document Code](https://github.com/sharanyaskonandur/copilot-fundamentals-training-labs/blob/c7fe4fc793872095e2059edc8608c4013b31e53a/demos/copilot-chat-exercises/explain-document.md)
| [Back to agenda](../README.md)
