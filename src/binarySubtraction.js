export function binarySubtraction(inputA, inputB) {
    let topFigure = inputA.split('').reverse()
    let bottomFigure = inputB.split('').reverse()
    let result = []
    for (let i = 0; i < topFigure.length; i++) {
        // if same result is always 0 1-1=0 0-0=0
        if (topFigure[i] === bottomFigure[i]) {
            result[i] = '0'
        } else if (topFigure[i] === '1' || !bottomFigure[i]) {
            result[i] = topFigure[i]
            // else we need to barrow the next 1
        } else {
            for (let j = i + 1; j < topFigure.length; j++) {
                if (topFigure[j] === '0') {
                    topFigure[j] = '1';
                    continue
                }
                topFigure[j] = '0'
                break
            }
            result[i] = '1'
        }
    }
    return result.reverse().join('').replace(/^0+/, '') || '0'
}