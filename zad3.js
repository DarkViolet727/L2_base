function whatCentury(year) {
  const y = parseInt(year);
  let cent = Math.floor((y - 1) / 100) + 1;

  // Determine the suffix
  let suffix = "th";
  if (cent % 10 === 1 && cent % 100 !== 11) suffix = "st";
  else if (cent % 10 === 2 && cent % 100 !== 12) suffix = "nd";
  else if (cent % 10 === 3 && cent % 100 !== 13) suffix = "rd";

  return cent + suffix;
}