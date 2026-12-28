#!/usr/bin/env node

// Supported binary operations: addition (+), subtraction (-), multiplication (*),
// division (/), modulo (%), and exponentiation (^).
const operations = {
  "+": (left, right) => left + right,
  "-": (left, right) => left - right,
  "*": (left, right) => left * right,
  "/": (left, right) => left / right,
  "%": modulo,
  "^": power,
};

function modulo(a, b) {
  if (b === 0) {
    throw new Error("Cannot modulo by zero.");
  }
  return a % b;
}

function power(base, exponent) {
  return base ** exponent;
}

function squareRoot(n) {
  if (n < 0) {
    throw new Error("Cannot calculate the square root of a negative number.");
  }
  return Math.sqrt(n);
}

function calculate(left, operator, right) {
  if (!Object.prototype.hasOwnProperty.call(operations, operator)) {
    throw new Error(`Unsupported operator: ${operator}`);
  }
  if (operator === "/" && right === 0) {
    throw new Error("Cannot divide by zero.");
  }

  return operations[operator](left, right);
}

function main(args) {
  const squareRootMatch =
    args.length === 1 ? /^sqrt\((.*)\)$/.exec(args[0]) : null;
  if (squareRootMatch) {
    const operandText = squareRootMatch[1];
    const operand = Number(operandText);
    if (operandText.trim() === "" || !Number.isFinite(operand)) {
      throw new Error("The operand must be a finite number.");
    }

    console.log(squareRoot(operand));
    return;
  }

  if (args.length !== 3) {
    throw new Error(
      "Usage: node src/calculator.js <number> <+|-|*|/|%|^> <number> | sqrt(<number>)",
    );
  }

  const [leftText, operator, rightText] = args;
  const left = Number(leftText);
  const right = Number(rightText);
  if (
    leftText.trim() === "" ||
    rightText.trim() === "" ||
    !Number.isFinite(left) ||
    !Number.isFinite(right)
  ) {
    throw new Error("Both operands must be finite numbers.");
  }

  console.log(calculate(left, operator, right));
}

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { calculate, modulo, power, squareRoot };
