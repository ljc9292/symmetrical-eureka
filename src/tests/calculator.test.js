const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { calculate, modulo, power, squareRoot } = require("../calculator");

describe("calculate", () => {
  describe("addition", () => {
    it("adds the operands from the basic operations example", () => {
      assert.equal(calculate(2, "+", 3), 5);
    });

    it("adds negative and decimal operands", () => {
      assert.equal(calculate(-2.5, "+", 1.25), -1.25);
    });
  });

  describe("subtraction", () => {
    it("subtracts the operands from the basic operations example", () => {
      assert.equal(calculate(10, "-", 4), 6);
    });

    it("subtracts a negative operand", () => {
      assert.equal(calculate(3, "-", -2), 5);
    });
  });

  describe("multiplication", () => {
    it("multiplies the operands from the basic operations example", () => {
      assert.equal(calculate(45, "*", 2), 90);
    });

    it("multiplies negative and decimal operands", () => {
      assert.equal(calculate(-2.5, "*", 0.4), -1);
    });

    it("returns zero when either operand is zero", () => {
      assert.equal(calculate(0, "*", 7), 0);
      assert.equal(calculate(7, "*", 0), 0);
    });
  });

  describe("division", () => {
    it("divides the operands from the basic operations example", () => {
      assert.equal(calculate(20, "/", 5), 4);
    });

    it("supports negative and fractional results", () => {
      assert.equal(calculate(-7, "/", 2), -3.5);
    });

    it("throws an error when dividing by zero", () => {
      assert.throws(
        () => calculate(1, "/", 0),
        { message: "Cannot divide by zero." },
      );
    });
  });

  describe("modulo", () => {
    it("returns the remainder", () => {
      assert.equal(calculate(10, "%", 3), 1);
      assert.equal(modulo(10, 3), 1);
    });

    it("throws an error when the divisor is zero", () => {
      assert.throws(() => modulo(10, 0), { message: "Cannot modulo by zero." });
    });
  });

  describe("power", () => {
    it("raises the base to the exponent", () => {
      assert.equal(calculate(2, "^", 3), 8);
      assert.equal(power(2, 3), 8);
    });
  });

  describe("square root", () => {
    it("returns the square root of a non-negative number", () => {
      assert.equal(squareRoot(9), 3);
    });

    it("throws an error for a negative number", () => {
      assert.throws(() => squareRoot(-1), {
        message: "Cannot calculate the square root of a negative number.",
      });
    });
  });

  it("throws an error for unsupported operators", () => {
    assert.throws(
      () => calculate(2, "?", 1),
      { message: "Unsupported operator: ?" },
    );
  });
});
