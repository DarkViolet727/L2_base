function expandedForm(num) {
  let strNum = String(num);
  let result = [];
  let length = strNum.length;

  for (let i = 0; i < length; i++) {
    let digit = strNum[i];
    if (digit !== '0') {
      let zeros = length - i - 1;
      let part = digit + '0'.repeat(zeros);
      result.push(part);
    }
  }

  return result.join(' + ');
}