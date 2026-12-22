'use strict';

/**
 * @return {object}
 */
function makeCalculator() {
  return {
    result: 0,
    operate(callback, value) {
      this.result = callback(this.result, value);

      return this;
    },
    add(currentValue, inputValue) {
      return currentValue + inputValue;
    },
    subtract(currentValue, inputValue) {
      return currentValue - inputValue;
    },
    multiply(currentValue, inputValue) {
      return currentValue * inputValue;
    },
    divide(currentValue, inputValue) {
      return currentValue / inputValue;
    },
    reset() {
      this.result = 0;

      return this;
    },
  };
}

module.exports = makeCalculator;
