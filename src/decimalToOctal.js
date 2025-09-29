function toOctal(decimal){
    const steps = [];
    const digits = [];

    while (decimal) {
        const remainder = decimal % 8;
        const quotient = Math.floor(decimal / 8);
        steps.push({ quotient, remainder });
        digits.push(remainder);
        decimal = quotient;
    }

    console.table(steps);
    return digits.reverse().join('');
}
