let input = require("fs").readFileSync(0, "utf8").trim();
let arr = input.split(",").map(Number);

let max = arr[0];
for (let i = 1; i < arr.length; i++) {
  if (arr[i] > max) {
    max = arr[i];
  }
}

console.log(max);
