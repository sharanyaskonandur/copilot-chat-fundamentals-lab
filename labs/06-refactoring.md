# Lab 6: Refactoring Code (10 min)

**Goal:** Improve readability while checking for behavior changes.

## Steps

1. Open and attach [FactorialCalculator.java](../samples/FactorialCalculator.java).
   Use the original prompt:

   ```text
   can you improve the structure and readability of the method that calculates the factorial
   ```

   <a href="../images/refactor.png"><img src="../images/refactor.png" alt="Copilot refactoring the factorial method" width="420"></a>

2. Compare the before and after code. Check the loop, base cases, negative inputs,
   and Java `int` overflow behavior. Ask Copilot to separate a readability
   refactor from proposed changes to validation or return types.
3. Select just the `factorial` method and repeat the request to compare a focused
   selection with full-file context.
4. Try a larger sample, such as [MysteryFunction.java](../samples/MysteryFunction.java).
5. Review the suggestion before manually inserting it into the original file.
   If a JDK is installed, compile and run the factorial sample:

   ```sh
   mkdir -p .lab-classes
   javac -d .lab-classes samples/FactorialCalculator.java
   java -cp .lab-classes FactorialCalculator
   ```

   Alternatively, ask Copilot for test cases and trace them against the original
   and proposed implementations without installing Java.

**Checkpoint:** `factorial(5)` remains `120`; `factorial(0)` remains `1`.
The original also returns `1` for negative inputs. Rejecting those inputs or
changing numeric types is a behavior change, not just a readability refactor.

[Original lab: Refactoring Code](https://github.com/sharanyaskonandur/copilot-fundamentals-training-labs/blob/c7fe4fc793872095e2059edc8608c4013b31e53a/demos/copilot-chat-exercises/refactoring-code.md)
| [Back to agenda](../README.md)
