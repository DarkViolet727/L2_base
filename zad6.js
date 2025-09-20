function toWeirdCase(string){
  let words = string.split(' ');
  let result = '';

  for (let w = 0; w < words.length; w++) {
    let word = words[w];
    let newWord = '';
    for (let i = 0; i < word.length; i++) {
      if (i % 2 === 0) {
        newWord += word[i].toUpperCase();
      } else {
        newWord += word[i].toLowerCase();
      }
    }
    if (w > 0) result += ' '; // добавляем пробел между словами
    result += newWord;
  }

  return result;
}