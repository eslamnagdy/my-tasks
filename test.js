const assert = require("assert");
const { addTask, remaining } = require("./tasks.js");

addTask("Buy milk");
assert.equal(remaining(), 2);
console.log("All tests passed");
