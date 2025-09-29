function toHex(decimal){
    const hexDigits = "0123456789ABCDEF";
    const steps = [];
    const digits = [];

    while (decimal) {
        const remainder = decimal % 16;
        const quotient = Math.floor(decimal / 16);
        steps.push({ quotient, remainder, hexDigit: hexDigits[remainder] });
        digits.push(hexDigits[remainder]);
        decimal = quotient;
    }

    console.table(steps);
    return digits.reverse().join('');
}
