function primeFactors(n){
     let num = n;
  let result = [];
  
  for (let i = 2; i * i <= num; i++) {
    let count = 0;
    while (num % i === 0) {
      num /= i;
      count++;
    }
    if (count > 0) {
      result.push(count === 1 ? `(${i})` : `(${i}**${count})`);
    }
  }
  
  if (num > 1) {
    result.push(`(${num})`);
  }
  
  return result.join('');
}