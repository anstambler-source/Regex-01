const validateEcmascriptText = (text) => {
    const pattern = /^ *ecmascript([1-9]|1[0-6])?$/i
    return pattern.test(text)
}

const validateDomainZone = text => {
   // const pattern = /^[a-z0-9_.-]+\.(com|org|il)$/i // '\.' ekranirovanie to4ki
   //  const pattern = /^(\w|[.-])*\.(com|org|il)$/i // toje samoe \w - cifri, bukvi ili _
    const pattern = /^\w(\w|[.-])*\.(com|org|il)$/i
    return pattern.test(text)
}

const validateEmail = text => {
    const pattern = /^\w(\w|-|\.)*@[a-z0-9](\w|-|\.)*\.[a-z]{2,6}$/i // {2,6} - ot 2 do 6 togo 4to ukazali sleva v []
    return pattern.test(text)
}

module.exports = { validateEcmascriptText, validateDomainZone, validateEmail }