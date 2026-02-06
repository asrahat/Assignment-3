
function  analyzeText(str) {
    if (typeof str !== "string" || !str.trim()) {
    return "Invalid";
  }

  const words = str.split(" ");

  let longestWord = "";
  for (let word of words) {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }

  const tokenCount = str.split(" ").join("").length;

  return {
    longwords: longestWord,
    token: tokenCount
  };
}
