const test = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./calculator");

test("adds two numbers", () => {
  assert.equal(calculate("add", 2, 3), 5);
});

test("divides two numbers", () => {
  assert.equal(calculate("divide", 12, 3), 4);
});

test("rejects division by zero", () => {
  assert.throws(() => calculate("divide", 12, 0), {
    name: "RangeError",
    message: "Cannot divide by zero",
  });
});
