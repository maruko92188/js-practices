#!/usr/bin/env node

import minimist from "minimist";
import { DateTime } from "luxon";

function main() {
  const argv = parseArgv();
  const today = DateTime.now();
  const year = argv.year ?? today.year;
  const month = argv.month ?? today.month;
  const startDate = DateTime.local(year, month).startOf("month");
  if (!startDate.isValid) {
    console.error(`Error: ${startDate.invalidExplanation}`);
    return;
  }

  displayHeader(startDate);
  displayDays(startDate);
  process.stdout.write("\n");
}

function parseArgv() {
  const argv = minimist(process.argv.slice(2), {
    alias: {
      y: "year",
      m: "month",
    },
  });
  return argv;
}

function displayHeader(startDate) {
  console.log(`      ${startDate.month}月 ${startDate.year}`);
  console.log("日 月 火 水 木 金 土");
}

function displayDays(startDate) {
  const firstPad = "   ".repeat(startDate.weekday % 7);
  process.stdout.write(firstPad);
  for (let i = 0; i < startDate.daysInMonth; i++) {
    const date = startDate.plus({ days: i });
    const day = String(date.day).padStart(2);
    process.stdout.write(`${day}${date.weekday === 6 ? "\n" : " "}`);
  }
  if (startDate.endOf("month").weekday !== 6) {
    process.stdout.write("\n");
  }
}

main();
