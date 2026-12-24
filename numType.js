let number
function numType(number) {

    if (number > 0) {
        console.log('The given number is a positive number')

    } else if (number < 0) {
        console.log('The given number is a negative number')

    } else if (number === 0) {
        console.log('The given number is zero')

    } else {
        console.log('Invalid input')
    }
}
numType(-9123)