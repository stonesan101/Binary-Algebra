function binaryToDecimal(binary) {
    let returnStr = "";
    let binaryStr = binary.toString();
    let returnInt = 0;
    let decimalAdjustment = 0;
    let binaryArr = binaryStr.split("");

    if (binaryStr.includes('.')) {
        const decimalIndex = binaryStr.indexOf('.');
        let newBinaryStr = binaryStr.replace(/\./, '');
        decimalAdjustment = newBinaryStr.length - decimalIndex;
        binaryArr = newBinaryStr.split("");
        binaryStr += ` = ${newBinaryStr}`;
    }

    for (let i = 0; binaryArr.length > 0; ++i) {
        const int = binaryArr.pop();
        if (int === "1") {
            const binaryAmount = 2 ** i;
            returnInt += binaryAmount;
            returnStr += returnStr.length ? ` + ${binaryAmount}` : binaryAmount;
        }
    }

    returnStr = decimalAdjustment ? `( ${returnStr} ) / ( 2 ^ ${decimalAdjustment} )` : returnStr;
    returnInt /= 2 ** decimalAdjustment;
    return `${binaryStr} = ${returnStr} = ${returnInt}`;
}

const binaryToDecimalBtn = document.getElementById("binaryToDecimalBtn");
binaryToDecimalBtn.addEventListener("click", (e) => {
    e.target.nextElementSibling.value = binaryToDecimal(+e.target.previousElementSibling.value);
    e.target.previousElementSibling.value = "";
});

const binaryInputs = document.querySelectorAll('#binaryOperations input:not(#places)');
// Prevent non-binary characters from being entered
binaryInputs.forEach(input => {
    input.addEventListener('beforeinput', (e) => {
        if (e.data && !e.data.match(/[01.]/)) {
            e.preventDefault();
        }
    });
})

