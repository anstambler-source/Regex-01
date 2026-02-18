const validateCreditCard = text => {
    const pattern = /^[0-9]{8,16}$/i
    return pattern.test(text)
}

const validateDateDDMMYYYY = text => {
    const pattern = /^(0[1-9]|[1-2][0-9]|3[0-1])\.(0[1-9]|1[0-2])\.\d{3}[1-9]$/i
    return pattern.test(text)
}

const validateDateYYYYMMDD = text => {
    const pattern = /^\d{3}[1-9]-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$/i
    return pattern.test(text)
}

const validatePhoneNumber = text => {
    const pattern = /^\+(0[1-9]|[1-9][0-9])\((0[1-9]|[1-9][0-9])\)\d{4}-\d{4}$/i
    return pattern.test(text)
}

const validateNumberLessOrEqual255 = text => {
    const pattern = /^[0-2][0-5]{2}$/i
    return pattern.test(text)
}

export {validateCreditCard, validateDateDDMMYYYY, validateDateYYYYMMDD, validatePhoneNumber, validateNumberLessOrEqual255}