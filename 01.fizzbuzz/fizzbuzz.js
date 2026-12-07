#!/usr/bin/env node

function fizzbuzz() {
  const outputStrings = [];

  for (let naturalNumber = 1; naturalNumber <= 20; naturalNumber++) {
    let outputString;

    if (naturalNumber % 3 === 0 && naturalNumber % 5 === 0) {
      outputString = "FizzBuzz";
    } else if (naturalNumber % 3 === 0) {
      outputString = "Fizz";
    } else if (naturalNumber % 5 === 0) {
      outputString = "Buzz";
    } else {
      outputString = naturalNumber.toString();
    }

    outputStrings.push(outputString);
  }
  console.log(outputStrings.join("\n"));
}

fizzbuzz();
