# Lab 7: Role Prompting (5 min)

**Goal:** See how a role instruction changes follow-up responses.

## Steps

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

[Original lab: Role Prompting](https://github.com/sharanyaskonandur/copilot-fundamentals-training-labs/blob/c7fe4fc793872095e2059edc8608c4013b31e53a/demos/copilot-chat-exercises/role-prompting.md)
| [Back to agenda](../README.md)
