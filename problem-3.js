function finalScore(omr) {
  const { right, wrong, skip } = omr;

  if (right + wrong + skip !== 100) {
    return "Invalid";
  }

  const score = (right*1) - (wrong * 0.5);

 
  return Math.round(score);
}