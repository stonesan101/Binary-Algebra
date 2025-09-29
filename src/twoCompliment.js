import {binarySubtraction} from "./binarySubtraction.js";

function intToBinary(int) {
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

function twosCompliment(input) {
    const convertedInput = input.replace(/-/, '')
    let numStr = intToBinary(convertedInput)[1]
    const places = +document.getElementById('places').value;
    numStr = numStr.padStart(places, '0')
    let invertedStr = ''
    if (input[0] === '-') {
        for (let i = 0; i < numStr.length; i++) {
            invertedStr += numStr[i] === '0' ? '1' : '0'
        }
        invertedStr += ' + 1'
        /*        let remainder = 1
                let i = places
                while(true){
                    const num = originalStr[i]
                }*/
    } else {
        invertedStr = numStr
    }
    return invertedStr
}

document.getElementById('twosComplimentBtn').addEventListener("click", (e) => {
    e.target.nextElementSibling.value = twosCompliment(e.target.previousElementSibling.value);
    e.target.previousElementSibling.value = "";
});

console.log(twosCompliment('-5'))
console.log(twosCompliment('5'))

console.log(binarySubtraction('1010', '0011')); // Should be 111 (10-3=7)
console.log(binarySubtraction('1100', '1010')); // Should be 10 (12-10=2)
console.log(binarySubtraction('1111', '0001')); // Should be 1110 (15-1=14)
console.log(binarySubtraction('1000', '0001')); // Should be 111 (8-1=7)