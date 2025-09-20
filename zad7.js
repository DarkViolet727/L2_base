function wave(str){
  let result = [];

  for (let i = 0; i < str.length; i++) {
    if (str[i] !== ' ') {
      let waveStr = '';
      for (let j = 0; j < str.length; j++) {
        if (i === j) {
          waveStr += str[j].toUpperCase();
        } else {
          waveStr += str[j];
        }
      }
      result.push(waveStr);
    }
  }

  return result;
}