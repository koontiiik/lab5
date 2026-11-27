'use strict';

const array = () => {
  const data = [];
  const fn = (i) => data[i];
  fn.push = (value) => {
    data.push(value);
  };
  fn.pop = () => data.pop();
  return fn;
};

module.exports = { array };
