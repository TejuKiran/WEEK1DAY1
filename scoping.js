/*var genderType = 'female'//global variable

function printGender() {
    let colour = 'brown'//function scoped variable

    if (genderType === 'female') {

        var age = 30
        let colour = 'pink'//block scoped variable
        console.log(colour)

    }
    console.log(age)//prints 30 since var is function scope 

} printGender()*/

var genderType = 'male'// global variable

function printGender() {
    let colour = 'brown'//function scoped variable

    if (genderType === 'male') {

        var age = 30
        let colour = 'pink'//block scoped variable
        console.log(colour) // prints pink since let is block scoped and we are accessing inside the block itself

    }
    console.log(age) //prints 30 since var is function scoped

} printGender()