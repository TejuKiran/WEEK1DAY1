let browserName
function launchBrowser(browserName)//declaring function with parameter
{

    if (browserName == 'googleChrome') {
        console.log('Welcome to', browserName)
    }
    else {
        console.log('It is another browser')

    }
}
launchBrowser('googleChrome')//calling function


let testType
function runTests(testType) {
    switch (testType) {

        case 'smoke':
            console.log('It is a smoke testing')
            break

        case 'sanity':
            console.log('It is sanity testing')
            break

        case 'regression':
            console.log('It is regression testing')
            break

        default:
            console.log('It is smoke testing')


    }
}
runTests('regression')