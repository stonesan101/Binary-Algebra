/**
 * Converts a decimal number (with integer and fractional parts) to its binary representation.
 * The function separates the integer and fractional parts, converts each to binary,
 * and combines the results into a formatted string.
 * @param {number} input - The decimal number to convert (e.g., 1305.25).
 * @returns {string} A formatted string showing the conversion steps and the final binary representation.
 */
function decimalToBinary(input) {
  let int = ~~input;
  let fraction = input - int;
  const [intStr, intReturn] = intToBinary(int);
  if (fraction === 0) {
    return `${input} = ${intStr} = ${intReturn}`;
  }
  const [fractionStr, fractionReturn] = fractionToBinary(fraction);
  return `${input} = ${intStr} - ${fractionStr} = ${intReturn}.${fractionReturn}`;
}

/**
 * Helper Function - Converts an integer to its binary representation.
 * The function calculates the binary representation by finding the largest power of 2
 * less than or equal to the integer and subtracting it iteratively.
 *
 * @param {number} int - The integer to convert (e.g., 1305).
 * @returns {Array} An array containing the binary representation as a string and the integer value.
 */
export function intToBinary(int) {
  let binaryLength = 0;
  let returnStr = "";
  let returnInt = "";
  while (int >= 2 ** (binaryLength + 1)) {
    ++binaryLength;
  }
  while (binaryLength >= 0) {
    const binaryAmount = 2 ** binaryLength;
    if (int >= binaryAmount) {
      int -= binaryAmount;
      returnInt += 1;
      returnStr += returnStr.length ? ` - ${binaryAmount}` : binaryAmount;
    } else {
      returnInt += 0;
    }
    --binaryLength;
  }
  return [returnStr, returnInt];
}

console.log(decimalToBinary(1305.25));

function fractionToBinary(int) {
  let returnStr = "";
  let returnInt = "";
  for (let i = -1; int > 0.0001; --i) {
    const binaryAmount = 2 ** i;
    if (int >= binaryAmount) {
      returnInt += "1";
      returnStr += returnStr.length ? ` - ${binaryAmount}` : binaryAmount;
      int -= binaryAmount;
    } else {
      returnInt += "0";
    }
  }
  return [returnStr, returnInt];
}

function intToOct(int) {
  let remainderArr = [];
  let remainder = ~~int;
  let fraction = int - remainder;

  while (remainder > 0) {
    remainderArr.push(remainder % 8);
    remainder = ~~(remainder / 8);
  }
  const oct = remainderArr.reverse().join('');

  if (fraction === 0) {
    return `${int} = ${oct}`;
  }
  
  let fractionStr = '.';
  let remainingFraction = fraction.toString();
      
  while (remainingFraction.length > 2) {
    fractionStr += ~~(remainingFraction * 2);
    remainingFraction = remainingFraction.replace(/\.\d/, ".")
  }
  return `${int} = ${oct}${fractionStr}`;
}

const decimalToBinaryBtn = document.getElementById("decimalToBinaryBtn");
decimalToBinaryBtn.addEventListener("click", (e) => {
  e.target.nextElementSibling.value = decimalToBinary(+e.target.previousElementSibling.value);
  e.target.previousElementSibling.value = "";
});

const decimalToOctalBtn = document.getElementById("decimalToOctalBtn");
decimalToOctalBtn.addEventListener("click", (e) => {
  e.target.nextElementSibling.value = intToOct(+e.target.previousElementSibling.value);
  e.target.previousElementSibling.value = "";
});