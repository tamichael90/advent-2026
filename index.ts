 import * as fs from 'fs';

/**
 * Day 1
 */
function multiplyByThreeMostOften(input: number[]) {
    const counts : Record<number, number> = {} 
    for (const n of input) {
        counts[n] = (counts[n] || 0) +1;
    }
    const [a=1, b=1, c=1] = Object.keys(counts)
                                .map(Number)
                                .sort((x,y) => (counts[y] ?? 0) - (counts[x] ?? 0));
    return a*b*c;
}

function multiplyByThreeLeastOften(input:number[]) {
    const counts : Record<number, number> = {} 
    for (const n of input) {
        counts[n] = (counts[n] || 0) +1;
    }
    const [a=1, b=1, c=1] = Object.keys(counts)
                                .map(Number)
                                .sort((x,y) => (counts[x] ?? 0) - (counts[y] ?? 0));
    return a*b*c;
}

/**
 * day 2
 */

function findWaypointDistance(input: string): number {
  const pattern = 'roygbv';
  const patternLength = pattern.length;
  let totalDistance = 0;
  let currentIndex = 0; // Robot starts on 'r' (index 0)

  Array.from(input).forEach((char) => {
    const targetIndex = pattern.indexOf(char);

    let stepDistance = targetIndex - currentIndex;

    if (stepDistance <= 0) {
      stepDistance += patternLength;
    }

    totalDistance += stepDistance;
    currentIndex = targetIndex;
  });

  return totalDistance;
}

function getDistance(input: string): number {
  const pattern = 'roygbv';
  let total = 0;
  let currentSpot = 0;

  for (const letter of input) {
    const nextSpot = pattern.indexOf(letter);
    let steps = nextSpot - currentSpot;

    if (steps <= 0) {
      steps += pattern.length;
    }

    total += steps;
    currentSpot = nextSpot;
  }

  return total;
}

function getMaxDistance(input: string): number {
  // 'r' goes first so the robot immediately loops around for 6 steps,
  // followed by the rest of the colors in reverse order
  const pattern = 'roygbv';
  const bestOrder = getBestOrder(pattern);
  let rearranged = '';

  for (const color of bestOrder) {
    for (const letter of input) {
      if (letter === color) {
        rearranged += letter;
      }
    }
  }

  return getDistance(rearranged);
}

function getBestOrder(pattern: string): string {
  const firstColor = pattern[0];
  const remainingReversed = pattern.slice(1).split('').reverse().join('');
  return firstColor + remainingReversed;
}

//day 1
let day_one_input = fs.readFileSync('day_1.txt', 'utf8');
const numbers: number[] = day_one_input.trim().split(/\r?\n/).map(Number);
console.log(`day 1a: ${multiplyByThreeMostOften(numbers)}`); //day 1
console.log(`day 1b: ${multiplyByThreeLeastOften(numbers)}`); //day 2

//day 2
let day_two_input = fs.readFileSync('day_2.txt', 'utf8');
console.log(`day 2a: ${findWaypointDistance(day_two_input)}`);
console.log(`day 2b: ${getMaxDistance(day_two_input)}`);

//day 3
