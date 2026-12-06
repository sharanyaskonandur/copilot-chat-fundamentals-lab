const assert = require("node:assert/strict");
const calculator = require("./calculator");

describe("calculator starter tests", () => {
  it("adds two numbers", () => {
    assert.equal(calculator(2, 3, "+"), 5);
  });

  it("divides two numbers", () => {
    assert.equal(calculator(12, 3, "/"), 4);
  });

  it("rejects division by zero", () => {
    assert.throws(() => calculator(12, 0, "/"), {
      name: "Error",
      message: "Division by zero",
    });
  });
});
