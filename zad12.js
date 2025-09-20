function longest(arr, n) {
let used = [];

  let result = "";

  for (let k = 0; k < n; k++) {
    let maxLen = -1;
    let maxIndex = -1;

    for (let i = 0; i < arr.length; i++) {
      if (!used.includes(i)) {
        if (arr[i].length > maxLen) {
          maxLen = arr[i].length;
          maxIndex = i;
        }
      }
    }

    used.push(maxIndex);
    result = arr[maxIndex];
  }

  return result;
}