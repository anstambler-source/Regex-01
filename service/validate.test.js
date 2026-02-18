import {
    validateCreditCard,
    validateDateDDMMYYYY,
    validateDateYYYYMMDD,
    validateNumberLessOrEqual255,
    validatePhoneNumber
} from './validate'
import {describe, test, expect} from '@jest/globals'

describe('validateCreditCard', () => {
    test('should return true if number is valid', () => {
        expect(validateCreditCard('12345678')).toBe(true)
        expect(validateCreditCard('1234567880')).toBe(true)
        expect(validateCreditCard('1234567890123456')).toBeTruthy()
    })
    test('should return false if number is invalid', () => {
        expect(validateCreditCard('1234567')).toBeFalsy()
        expect(validateCreditCard('12345678901234567')).toBeFalsy()
        expect(validateCreditCard('sdcsdvvsew')).toBeFalsy()
        expect(validateCreditCard('1234567.das')).toBeFalsy()
    })
})

describe('validateDateDD.MM.YYYY', () => {
    test('should return true if date is valid', () => {
        expect(validateDateDDMMYYYY('13.07.2232')).toBeTruthy()
        expect(validateDateDDMMYYYY('01.12.1197')).toBeTruthy()
        expect(validateDateDDMMYYYY('01.12.1197')).toBeTruthy()
    })
    test('should return false if date is invalid', () => {
        expect(validateDateDDMMYYYY('00.12.1197')).toBeFalsy()
        expect(validateDateDDMMYYYY('00/12/1197')).toBeFalsy()
        expect(validateDateDDMMYYYY('1197/31/12')).toBeFalsy()
        expect(validateDateDDMMYYYY('32.12.1197')).toBeFalsy()
        expect(validateDateDDMMYYYY('16.15.1197')).toBeFalsy()
        expect(validateDateDDMMYYYY('16.11.12345')).toBeFalsy()
        expect(validateDateDDMMYYYY('162.11.1234')).toBeFalsy()
        expect(validateDateDDMMYYYY('16111234')).toBeFalsy()
        expect(validateDateDDMMYYYY('01.12.0000')).toBeFalsy()
        expect(validateDateDDMMYYYY('-1.12.0000')).toBeFalsy()
        expect(validateDateDDMMYYYY('00.00.0000')).toBeFalsy()
    })
})

describe('validateDateYYYY-MM-DD', () => {
    test('should return true if date is valid', () => {
        expect(validateDateYYYYMMDD('2232-07-13')).toBeTruthy()
        expect(validateDateYYYYMMDD('0001-12-01')).toBeTruthy()
        expect(validateDateYYYYMMDD('9999-09-15')).toBeTruthy()
    })
    test('should return false if date is invalid', () => {
        expect(validateDateYYYYMMDD('00.12.1197')).toBeFalsy()
        expect(validateDateYYYYMMDD('1197/11.28')).toBeFalsy()
        expect(validateDateYYYYMMDD('1197-16-15')).toBeFalsy()
        expect(validateDateYYYYMMDD('12345-16-11')).toBeFalsy()
        expect(validateDateYYYYMMDD('1234-162-11')).toBeFalsy()
        expect(validateDateYYYYMMDD('16111234')).toBeFalsy()
        expect(validateDateYYYYMMDD('0000-01-12')).toBeFalsy()
        expect(validateDateYYYYMMDD('0000--1-12')).toBeFalsy()
        expect(validateDateYYYYMMDD('0000-00-00')).toBeFalsy()
    })
})

describe('validatePhoneNumber', () => {
    test('should return true if number is valid', () => {
        expect(validatePhoneNumber('+99(99)9999-9999')).toBeTruthy()
        expect(validatePhoneNumber('+01(11)0000-0000')).toBeTruthy()
    })
    test('should return false if number is invalid', () => {
        expect(validatePhoneNumber('+997(99)9999-9999')).toBeFalsy()
        expect(validatePhoneNumber('+99(997)9999-9999')).toBeFalsy()
        expect(validatePhoneNumber('+99(99)9999-99997')).toBeFalsy()
        expect(validatePhoneNumber('+99999999-9999')).toBeFalsy()
        expect(validatePhoneNumber('+999999999999')).toBeFalsy()
        expect(validatePhoneNumber('+00(99)9999-9999')).toBeFalsy()
        expect(validatePhoneNumber('+99(00)9999-9999')).toBeFalsy()
        expect(validatePhoneNumber('+aa(99)9999-9999')).toBeFalsy()
        expect(validatePhoneNumber('+99(99)9999-aa-=fg')).toBeFalsy()
        expect(validatePhoneNumber('+99(99)999-999')).toBeFalsy()
        expect(validatePhoneNumber('-99(99)9999-9999')).toBeFalsy()
    })
})

describe('validateNumberLessOrEqual255', () => {
    test('should return true if number is valid', () => {
        expect(validateNumberLessOrEqual255('000')).toBeTruthy()
        expect(validateNumberLessOrEqual255('255')).toBeTruthy()
        expect(validateNumberLessOrEqual255('123')).toBeTruthy()
    })
    test('should return false if number is invalid', () => {
        expect(validateNumberLessOrEqual255('256')).toBeFalsy()
        expect(validateNumberLessOrEqual255('2563')).toBeFalsy()
        expect(validateNumberLessOrEqual255('12345')).toBeFalsy()
        expect(validateNumberLessOrEqual255('12')).toBeFalsy()
        expect(validateNumberLessOrEqual255('1p2')).toBeFalsy()
        expect(validateNumberLessOrEqual255('-123')).toBeFalsy()
        expect(validateNumberLessOrEqual255('0000')).toBeFalsy()
        expect(validateNumberLessOrEqual255('asd')).toBeFalsy()
        expect(validateNumberLessOrEqual255('g.5')).toBeFalsy()
    })
})