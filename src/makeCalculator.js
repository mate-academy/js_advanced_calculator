'use strict';

/**
 * @return {object}
 */
function makeCalculator() {
  const calculator = {
    result: 0,

    add(number) {
      calculator.result = calculator.result + number;

      return calculator.result;
    },
    subtract(number) {
      calculator.result = calculator.result - number;

      return calculator.result;
    },
    multiply(number) {
      calculator.result = calculator.result * number;

      return calculator.result;
    },
    divide(number) {
      calculator.result = calculator.result / number;

      return calculator.result;
    },

    reset() {
      calculator.result = 0;

      return calculator;
    },

    operate(callback, number) {
      calculator.result = callback(number);

      return calculator;
    },
  };

  return calculator;
}

module.exports = makeCalculator;
