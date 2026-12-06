function calculate(operation, left, right) {
  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new TypeError("Operands must be finite numbers");
  }

  if (operation === "add") {
    return left + right;
  }

  if (operation === "subtract") {
    return left - right;
  }

  if (operation === "multiply") {
    return left * right;
  }

  if (operation === "divide") {
    if (right === 0) {
      throw new RangeError("Cannot divide by zero");
    }
    return left / right;
  }

  throw new Error("Unsupported operation");
}

module.exports = { calculate };
