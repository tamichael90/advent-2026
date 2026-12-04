 import * as fs from 'fs';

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

function findFurthestDistance(input: string):number {
    return 0;
}

//day 1
let day_one_input = fs.readFileSync('day_1.txt', 'utf8');
const numbers: number[] = day_one_input.trim().split(/\r?\n/).map(Number);
console.log(`day 1a: ${multiplyByThreeMostOften(numbers)}`); //day 1
console.log(`day 1b: ${multiplyByThreeLeastOften(numbers)}`); //day 2

//day 2
let day_two_input = fs.readFileSync('day_2.txt', 'utf8');
console.log(`day 2a: ${findWaypointDistance(day_two_input)}`);
console.log(`day 2b: ${findFurthestDistance(day_two_input)}`);

//day 3