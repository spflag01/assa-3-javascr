function newPrice(currentPrice,discount){
      if (typeof currentPrice !== "number" || typeof discount !== "number"
      ) {
    return "Invalid";
  }
  if (discount <= 0 || discount > 100) {
    return "Invalid";
  }

    const discountprice=(currentPrice*discount)/100;
    const Price=currentPrice-discountprice;
    return Price.toFixed(3);




}
 
