function mergeSort(arr) {
  if (!Array.isArray(arr)) return undefined;

  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const leftArr = mergeSort(arr.slice(0, mid));
  const rightArr = mergeSort(arr.slice(mid));

  let leftIndex = 0;
  let rightIndex = 0;

  let newArr = [];

  //   for (let i = 0; i < arr.length; i++) {
  //     if (
  //       leftArr[0] !== undefined &&
  //       rightArr[0] !== undefined &&
  //       leftArr[0] < rightArr[0]
  //     ) {
  //       newArr.push(leftArr[0]);
  //       leftArr.splice(0, 1);
  //     } else if (
  //       leftArr[0] !== undefined &&
  //       rightArr[0] !== undefined &&
  //       leftArr[0] >= rightArr[0]
  //     ) {
  //       newArr.push(rightArr[0]);
  //       rightArr.splice(0, 1);
  //     }
  //   }

  //   for (let i = 0; i < arr.length; i++) {
  //     if (rightArr.length === 0) {
  //       newArr.push(leftArr[0]);
  //       leftArr.splice(0, 1);
  //     } else if (leftArr.length === 0) {
  //       newArr.push(rightArr[0]);
  //       rightArr.splice(0, 1);
  //     } else if (leftArr[0] < rightArr[0]) {
  //       newArr.push(leftArr[0]);
  //       leftArr.splice(0, 1);
  //     } else {
  //       newArr.push(rightArr[0]);
  //       rightArr.splice(0, 1);
  //     }
  //   }

  for (let i = 0; i < arr.length; i++) {
    if (leftIndex < leftArr.length && rightIndex < rightArr.length) {
      if (leftArr[leftIndex] < rightArr[rightIndex]) {
        newArr.push(leftArr[leftIndex]);
        leftIndex++;
      } else {
        newArr.push(rightArr[rightIndex]);
        rightIndex++;
      }
    } else if (leftIndex >= leftArr.length && rightIndex < rightArr.length) {
      newArr.push(rightArr[rightIndex]);
      rightIndex++;
    } else if (leftIndex < leftArr.length && rightIndex >= rightArr.length) {
      newArr.push(leftArr[leftIndex]);
      leftIndex++;
    }
  }

  return newArr;
}

// console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
// console.log(mergeSort([2, 1]));

console.log(mergeSort([100]));
// console.log(mergeSort([105, 79, 100, 110]));
