//1
export const multiplyTwoNumbers = (a, b) => {
  return a * b;
};

//2
export const getMaxNumber = (a, b) => {
  //Math.max для нахождения наибольшего числа
  return Math.max(a, b);
};

//3
export const determineEntrance = (num) => {
  if (num >= 1 && num <= 20) {
    return 1;
  }
  if (num >= 21 && num <= 48) {
    return 2;
  }
  if (num >= 49 && num <= 90) {
    return 3;
  }
  
  // если номер квартиры не попадает ни в один диапазон
  return 0;
};

