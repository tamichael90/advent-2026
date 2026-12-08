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

/**
 * Find squares
 */
function findAllSquares(pattern: string): number {
  const lines: string[] = pattern.split("\n"); // split into each line into its own string
  const rows = lines.length;
  let squareCount = 0;

  for (let r = 0; r < rows; r++) {
    const topRow = lines[r];
    if (!topRow) continue; 

    for (let c1 = 0; c1 < topRow.length; c1++) {
      if (topRow[c1] !== "#") continue;

      for (let c2 = c1 + 1; c2 < topRow.length; c2++) {
        if (topRow[c2] !== "#") continue;

        const sideLength = c2 - c1;
        const bottomRow = lines[r + sideLength]; // Grab the bottom row 

        // Check that bottomRow exists, then check its characters
        if (bottomRow && bottomRow[c1] === "#" && bottomRow[c2] === "#") {
          squareCount++;
        }
      }
    }
  }

  return squareCount;
}

/**
 * 
        standard grid pattern
        #..#  <- topLeft = (0, 0), topRight = (0, 3)
        ....
        ....
        #..#  <- bottomLeft = (3,0), bottomRight = (3, 3)

        90 degree rotation
        .#...  <- topLeft = (0, 1)
        ....#  <- topRight = (1, 4)
        .....
        #....  <- bottomLeft = (3,0)
        ...#.  <- bottomRight = (4,3)
 */

function findAllSquaresTwo(pattern: string): number {
  type Point = { row: number; col: number };
  const lines = pattern.split("\n");
  const points: Point[] = [];

  // 1. Find every '#' and store its { row, col }
  for (let row = 0; row < lines.length; row++) {
    const currentLine = lines[row] ?? "";
    for (let col = 0; col < currentLine.length; col++) {
      if (currentLine[col] === "#") {
        points.push({ row, col });
      }
    }
  }

  let squareCount = 0;

  // 2. Pick a starting corner 
  for (let i = 0; i < points.length; i++) {
    const topLeft = points[i]!;

    // 3. Pick a second corner to form the top edge
    for (let j = i + 1; j < points.length; j++) {
      const topRight = points[j]!;

      // How many steps down and right it takes to get from topLeft to topRight
      const rowStep = topRight.row - topLeft.row;
      const colStep = topRight.col - topLeft.col;

      // Only trace edges moving strictly to the right (or down-and-right)
      if (colStep <= 0) continue;

      // Turn 90 degrees clockwise (go down by colStep, left by rowStep)
      const bottomLeft: Point = {
        row: topLeft.row + colStep,
        col: topLeft.col - rowStep,
      };

      const bottomRight: Point = {
        row: topRight.row + colStep,
        col: topRight.col - rowStep,
      };

      // Check if both bottom corners have a '#' on the grid
      const hasBottomLeft = lines[bottomLeft.row]?.[bottomLeft.col] === "#";
      const hasBottomRight = lines[bottomRight.row]?.[bottomRight.col] === "#";

      if (hasBottomLeft && hasBottomRight) {
        squareCount++;
      }
    }
  }

  return squareCount;
}

/**
 * Day 4
 */
function getMinInstructions(barcode: string): number {
  // Try every possible repeating block length from 1 up to the full barcode length
  for (let period = 1; period <= barcode.length; period++) {
    // Store the required color for each slot in our repeating pattern (0 to period - 1)
    const patternSlots: string[] = new Array(period).fill('?');
    let hasConflict = false;

    for (let i = 0; i < barcode.length; i++) {
      const char = barcode[i];

      // '?' can match anything, so it never causes a conflict
      if (char === '?') {
        continue;
      }

      const slot = i % period;

      if (patternSlots[slot] === '?') {
        // First time seeing a real color in this slot—lock it in
        patternSlots[slot] = char!;
      } else if (patternSlots[slot] !== char) {
        // A different color is already locked into this slot—this period fails
        hasConflict = true;
        break;
      }
    }

    // The very first period length with zero conflicts is guaranteed to be the smallest
    if (!hasConflict) {
      return period;
    }
  }

  return barcode.length;
}

function solveBarcodePuzzleOne(pattern: string): number {
  const lines = pattern.split("\n");
  let totalInstructions = 0;

  for (const line of lines) {
    totalInstructions += getMinInstructions(line.trim());
  }

  return totalInstructions;
}

function solveBarcodePuzzleTwo(pattern:string):number {
    const singleBarcode = pattern.split("\n").map((line) => line.trim()).join("");
    let totalInstructions = 0;

    return solveBarcodePuzzleOne(singleBarcode);
}

/**
 * Day 5
 */
// 1. Define explicit action types 
type ButtonAction =
  | { type: "append"; value: string }
  | { type: "multiply"; value: number }
  | { type: "divide"; value: number }
  | { type: "replace"; target: string; replacement: string }
  | { type: "octal" }
  | { type: "backspace" };

// 2. Parse raw tokens like "[*9]" into clean button action objects
function parseButtons(input: string): ButtonAction[] {
  return input
    .split(" ")
    .map((t) => t.trim())
    .filter((t) => t.length > 0)
    .map((token): ButtonAction => {
      const label = token.slice(1, -1); // Strip '[' and ']'

      if (label === "oct") return { type: "octal" };
      if (label === "bksp") return { type: "backspace" };
      if (label.startsWith("*")) return { type: "multiply", value: Number(label.slice(1)) };
      if (label.startsWith("/")) return { type: "divide", value: Number(label.slice(1)) };

      if (label.includes("->")) {
        const [target = "", replacement = ""] = label.split("->");
        return { type: "replace", target, replacement };
      }

      return { type: "append", value: label };
    });
}

// 3. switch statement for each button action
function applyButton(current: number, action: ButtonAction): number {
  switch (action.type) {
    case "append":
      return current === 0 ? Number(action.value) : Number(`${current}${action.value}`);

    case "multiply":
      return current * action.value;

    case "divide":
      return Math.floor(current / action.value);

    case "replace":
      return Number(current.toString().replaceAll(action.target, action.replacement));

    case "octal":
      return Number(current.toString(8));

    case "backspace":
      return Math.floor(current / 10);
  }
}

// 4. Run the 3-press simulation
function solveMicrowave(input: string): number {
  const actions = parseButtons(input);
  const visited = new Set<number>([0]);
  let currentStates: number[] = [0];

  for (let press = 0; press < 3; press++) {
    const nextStates: number[] = [];

    for (const num of currentStates) {
      for (const action of actions) {
        const nextNum = applyButton(num, action);
        if (!visited.has(nextNum)) {
          visited.add(nextNum);
          nextStates.push(nextNum);
        }
      }
    }

    currentStates = nextStates;
  }

  let total = 0;
  for (const num of visited) {
    total += num;
  }
  return total;
}

//day 1
let day_one_input = fs.readFileSync('day_1.txt', 'utf8');
const numbers: number[] = day_one_input.trim().split(/\r?\n/).map(Number);
console.log(`day 1a: ${multiplyByThreeMostOften(numbers)}`); 
console.log(`day 1b: ${multiplyByThreeLeastOften(numbers)}`); 

//day 2
let day_two_input = fs.readFileSync('day_2.txt', 'utf8');
console.log(`day 2a: ${findWaypointDistance(day_two_input)}`);
console.log(`day 2b: ${getMaxDistance(day_two_input)}`);

//day 3
let day_three_input = fs.readFileSync('day_3.txt', 'utf8');
console.log(`day 3a: ${findAllSquares(day_three_input)}`);
console.log(`day 3b: ${findAllSquaresTwo(day_three_input)}`);

//day 4
let day_four_input = fs.readFileSync('day_4.txt', 'utf8');
console.log(`day 4a: ${solveBarcodePuzzleOne(day_four_input)}`);
console.log(`day 4b: ${solveBarcodePuzzleTwo(day_four_input)}`);

//day 5
let day_five_input = fs.readFileSync('day_5.txt', 'utf8');
console.log(`day 5a: ${solveMicrowave(day_five_input)}`);