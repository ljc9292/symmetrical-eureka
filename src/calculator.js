#!/usr/bin/env node

// Supported operations: addition (+), subtraction (-), multiplication (*), and division (/).
const operations = {
  "+": (left, right) => left + right,
  "-": (left, right) => left - right,
  "*": (left, right) => left * right,
  "/": (left, right) => left / right,
};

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
  if (args.length !== 3) {
    throw new Error("Usage: node src/calculator.js <number> <+|-|*|/> <number>");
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

module.exports = { calculate };
