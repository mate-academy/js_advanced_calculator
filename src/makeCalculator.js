'use strict';

/**
 * @returns {Object}
 */
function makeCalculator() {
  let value = 0;

  return {
    add(number) {
      value += number;
    },

    subtract(number) {
      value -= number;
    },

    getResult() {
      return value;
    },

    clear() {
      value = 0;
    },
  };
}

module.exports = makeCalculator;
