
function newPrice(currentPrice, discount) {
  
  if (
    typeof currentPrice !== "number" ||
    typeof discount !== "number" ||
    discount < 0 ||
    discount > 100
  ) {
    return "Invalid";
  }
  else{
    const discountPrice = (currentPrice * discount) / 100;
  const finalPrice = currentPrice - discountPrice;

  
  return finalPrice.toFixed(3);
  }
  
  
}



