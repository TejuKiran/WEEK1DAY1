/*const browserVersion = 'Chrome'//global variable
function getBrowserVersion() {
  if (browserVersion === 'Chrome') {

    var browserVersion = 'ChromeVar'

  }
  console.log(browserVersion) //it prints undefined because var browserVersion is hoisted to the top of the function with uninitialized value and also
  // hoisting is the default behaviour in javascript 
}
getBrowserVersion()*/

const browserVersion = 'Chrome' // global variable

function getBrowserVersion() {
  if (browserVersion === 'Chrome') {

    let browserVersionLet = 'ChromeLet'

  }
  console.log(browserVersion)
  //prints chrome since we declared it globally
  console.log(browserVersionLet) 
  //Accessing inside function and outside if block-gives ReferenceError: browserVersionLet is not defined since let is block scoped(if block)
}
getBrowserVersion()