const calculateDiscount = (price, compareAt) => {
  return Math.round(((compareAt - price) / compareAt) * 100);
};

export default calculateDiscount;