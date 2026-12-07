#!/usr/bin/env node

function fizzbuzz() {
  const outputs = [];

  for (let num = 1; num <= 20; num++) {
    let output;

    if (num % 3 === 0 && num % 5 === 0) {
      output = "FizzBuzz";
    } else if (num % 3 === 0) {
      output = "Fizz";
    } else if (num % 5 === 0) {
      output = "Buzz";
    } else {
      output = num.toString();
    }

    outputs.push(output);
  }
  console.log(outputs.join("\n"));
}

fizzbuzz();
