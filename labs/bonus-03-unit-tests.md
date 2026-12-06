# Bonus Lab 3: Create Unit Tests in Ask Mode (10 min)

**Goal:** Compare a broad test request with a specific request, then review the
tests. Running them is optional. Use **Ask**, not Agent, for this bonus lab.

## Steps

1. Open and attach [calculator.js](../calculator.js), exported as a function
   taking `(num1, num2, operator)`.
2. Ask Copilot Chat to create unit tests without specifying a framework:

   ```text
   Create unit tests for this function.
   ```

3. Repeat with a framework-specific prompt:

   ```text
   Create unit tests for this function, including all edge cases using Mocha.
   ```

   <a href="../images/unit-tests.png"><img src="../images/unit-tests.png" alt="Copilot generating calculator unit tests" width="420"></a>

4. Try `/tests` if your VS Code version offers it. Attach
   [calculator.test.js](../calculator.test.js) and ask for a usable result:

   ```text
   Extend these tests using Mocha, CommonJS, and node:assert/strict.
   Keep the existing tests. Cover +, -, *, %, ^, /, negative and fractional
   operands, division by zero, and invalid operators. Match the current
   implementation; do not invent input validation. Return the full test file.
   ```

5. Review the generated tests in chat:

   ```text
   Explain these tests in plain language. For each test, show the inputs,
   expected result or error, and why it matters. Compare the expectations
   with calculator.js. Do not run commands or modify files.
   ```

6. **Optional:** With Node.js 22 or later installed, manually apply the reviewed
   tests without replacing any pre-existing work. From the repository root, run:

   ```sh
   npm install
   npm test
   ```

**Checkpoint:** Review coverage of all six operators and both explicit errors.
This calculator uses `^` for exponentiation and does not validate that operands
are finite numbers. A chat-only review does not verify execution; if you ran the
tests, check the actual output.

[Original lab: Create Unit Tests](https://github.com/sharanyaskonandur/copilot-fundamentals-training-labs/blob/c7fe4fc793872095e2059edc8608c4013b31e53a/demos/copilot-chat-exercises/create-unit-test.md)
| [Back to agenda](../README.md)
