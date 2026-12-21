'use strict';

/**
 * @return {object}
 */
function makeCalculator() {
  const result = 0;

  const output = {
    result,
    add(number) {
      this.result += number;

      return this;
    },
    subtract(number) {
      this.result -= number;

      return this;
    },
    multiply(number) {
      this.result *= number;

      return this;
    },
    divide(number) {
      this.result /= number;

      return this;
    },
    reset() {
      this.result = 0;

      return this;
    },
    operate(operation, number) {
      operation.call(tgit his, number);

      return this;
    },
  };

  return output;
}

module.exports = makeCalculator;
