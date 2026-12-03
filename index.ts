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

let data = fs.readFileSync('input.txt', 'utf8');
const numbers: number[] = data.trim().split(/\r?\n/).map(Number);

console.log(multiplyByThreeMostOften(numbers));
console.log(multiplyByThreeLeastOften(numbers));