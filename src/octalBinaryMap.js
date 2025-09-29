import { binaryToDecimal } from "./binaryToDecimal";

/**
 * Maps for octal conversions
 */
const octalBinaryMap = {
  0: "000",
  1: "001",
  2: "010",
  3: "011",
  4: "100",
  5: "101",
  6: "110",
  7: "111",
  "000": "0",
  "001": "1",
  "010": "2",
  "011": "3",
  100: "4",
  101: "5",
  110: "6",
  111: "7",
};
function octalToDecimal(octalStr) {
  return `${octalStr} = ${octalToBinary(octalStr)} = ${binaryToDecimal(octalToBinary(octalStr))}`;
}
console.log(octalToDecimal("33"));
/**
 * Converts an octal string to its binary representation.
 * Each octal digit is mapped to a 3-bit binary string.
 *
 * @param {string} octalStr - The octal number as a string (e.g., "33").
 * @returns {string} The binary representation as a string (e.g., "011011").
 */
function octalToBinary(octalStr) {
  return octalStr
    .split("")
    .map((x) => octalBinaryMap[x])
    .join("");
}
/**
 * Converts a binary string to its octal representation.
 * The binary string is padded to ensure its length is a multiple of 3,
 * then split into groups of 3 bits, each mapped to an octal digit.
 *
 * @param {string} binaryStr - The binary number as a string (e.g., "011011").
 * @returns {string} The octal representation as a string (e.g., "33").
 */
function binaryToOctal(binaryStr) {
  // Pad the binary string to make its length a multiple of 3
  const padded = binaryStr.padStart(
    binaryStr.length + ((3 - (binaryStr.length % 3)) % 3),
    "0"
  );
  // Split into groups of 3, map to octal digits, and join
  return padded
    .match(/.{1,3}/g)
    .map((b) => octalBinaryMap[b])
    .join("");
}
console.log(octalToBinary("33")); // → "011011"

