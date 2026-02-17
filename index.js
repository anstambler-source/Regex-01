let text = '     ECMAScript'
let pattern = /^ *ecmascript([1-9]|1[0-6])?$/i
// yakorya:
// ([]) - simvolnaya gruppa. ([1-9]|1[0-6])? - ili ot 1 do 9 ili ot 10 do 16
// i - ingnore case(registr bukv)
// ^ - na4alo stroki, $ -konec
// * posle simvola - 0 ili bol6e etih simvolov
// . - luboy 1 symvol
// ? - mojet bit ili net
//[...] - luboy iz pere4islennih simvolod
// [123456789] ili korotko tak [1-9]
let check = pattern.test(text)
console.log(check)