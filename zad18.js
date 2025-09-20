function createPhoneNumber(numbers){
  let p1 = numbers.slice(0, 3).join('');
  let p2 = numbers.slice(3, 6).join('');
  let p3 = numbers.slice(6).join('');
  return `(${p1}) ${p2}-${p3}`;
}