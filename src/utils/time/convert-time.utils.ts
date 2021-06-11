/**
 *
 * @param stringTime
 * @return number|string
 */
export const convertStringTime = (stringTime: string) => {
    stringTime = String(stringTime);
    var value = Number(stringTime.slice(0, stringTime.length - 1));
    if(isNaN(value)) return null;
    value = Math.abs(value);
    var time = null;
    switch (stringTime[stringTime.length - 1]){
        case 'w':
            time = value * 60 * 60 * 24 * 7;
            break;
        case 'd':
            time = value * 60 * 60 * 24;
            break;
        case 'h':
            time = value * 60 * 60;
            break;
        case 'm':
            time = value * 60;
            break;
    }
    return time * 1000;
}
