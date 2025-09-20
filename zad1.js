function hasTwoCubeSums(n) {
	const cubeSums = {};

  const limit = Math.floor(Math.cbrt(n));

  for (let a = 1; a <= limit; a++) {
    for (let b = a + 1; b <= limit; b++) {
      const sum = a**3 + b**3;
      if (sum > n) break;

      if (cubeSums[sum]) {
        const [c, d] = cubeSums[sum];
        if (sum === n && new Set([a, b, c, d]).size === 4) {
          return true;
        }
      } else {
        cubeSums[sum] = [a, b];
      }
    }
  }
  return false;
}