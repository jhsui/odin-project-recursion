function fibs(n) {
  if (!Number.isInteger(n) || n < 2) return undefined;

  const arr = [0, 1];

  while (arr.length < n) {
    arr.push(arr[arr.length - 2] + arr[arr.length - 1]);
  }

  return arr;
}

function fibsRec1(n) {
  if (!Number.isInteger(n) || n < 2) return undefined;

  if (n === 2) return [0, 1];

  const prev = fibsRec1(n - 1);

  //   return prev.toSpliced(
  //     prev.length,
  //     0,
  //     prev[prev.length - 2] + prev[prev.length - 1],
  //   );

  prev.push(prev[prev.length - 2] + prev[prev.length - 1]);

  return prev;
}

function fibsRec2(n) {
  if (!Number.isInteger(n) || n < 2) return undefined;

  if (n === 2) return [0, 1];

  const prev = fibsRec2(n - 1);

  return prev.toSpliced(
    prev.length,
    0,
    prev[prev.length - 2] + prev[prev.length - 1],
  );

  //   prev.push(prev[prev.length - 2] + prev[prev.length - 1]);

  //   return prev;
}

// console.log(fibsRec(2));
// console.log(fibsRec(3));
console.log(fibsRec1(8));

const t0 = performance.now();
fibs(6000);
const t1 = performance.now();

const t2 = performance.now();
fibsRec1(6000);
const t3 = performance.now();

const t4 = performance.now();
fibsRec2(6000);
const t5 = performance.now();

console.log(t1 - t0);
console.log(t3 - t2);
console.log(t5 - t4);
