# Lab 3: Create Unit Tests (10 min)

**Goal:** Compare a broad test request with a specific request, then review the
tests. Running them is optional.

**No-install path:** Complete steps 1-5, then use the chat-only review in step 6.
You do not need Node.js, npm, or programming experience.

## Steps

1. Open and attach [calculator.js](../calculator.js). This is the original
   calculator, exported as a function taking `(num1, num2, operator)`.
2. Ask Copilot Chat to create unit tests without specifying a framework:

   ```text
   Create unit tests for this function.
   ```

3. Repeat with the original framework-specific prompt (spelling retained):

   ```text
   create unit tests for this function, incuding all edge cases using the Mocha framework
   ```

   <a href="../images/unit-tests.png"><img src="../images/unit-tests.png" alt="Copilot generating calculator unit tests" width="420"></a>

4. Try the original command if your VS Code version offers it:

   ```text
   /tests
   ```

5. Attach [calculator.test.js](../calculator.test.js) and ask for a usable result:

   ```text
   Extend these starter tests using Mocha, CommonJS, and node:assert/strict.
   Keep the existing tests. Cover +, -, *, %, ^, /, negative and fractional
   operands, division by zero, and invalid operators. Match the current
   implementation; do not invent input validation. Return the full test file.
   ```

6. Review the generated tests. For a **chat-only review**, ask:

   ```text
   Explain these tests in plain language. For each test, show the inputs,
   expected result or error, and why it matters. Compare the expectations
   with calculator.js. Do not run commands or modify files.
   ```

   **Optional: run the tests.** If you want to execute them, install Node.js 22
   or later and copy the reviewed tests into `calculator.test.js`. From the
   repository root, run:

   ```sh
   npm install
   npm test
   ```

7. Discuss any unclear expected results with Copilot. If you chose to run the
   tests and a test fails, share its output and ask whether the expectation or
   implementation is wrong before changing it.

**Checkpoint:** You can explain what the generated tests check and have reviewed
coverage of all six operators and the two explicit errors. If you ran the tests,
confirm they pass; a chat-only review does not verify execution. This calculator
uses `^` for exponentiation and does not validate that operands are finite numbers.
Do not assume the behavior of the previous starter.

[Original lab: Create Unit Tests](https://github.com/sharanyaskonandur/copilot-fundamentals-training-labs/blob/c7fe4fc793872095e2059edc8608c4013b31e53a/demos/copilot-chat-exercises/create-unit-test.md)
| [Back to agenda](../README.md)
