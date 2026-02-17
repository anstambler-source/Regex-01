const {validateEcmascriptText, validateDomainZone, validateEmail} = require('./validate')
const {describe, test, expect} = require('@jest/globals')

describe('validateEcmascriptYext', () => {
    test('should return true if Ecmascript is provided', () => {
        expect(validateEcmascriptText('    ecmascript')).toBe(true);
        expect(validateEcmascriptText('ecmascript')).toBe(true);
        expect(validateEcmascriptText('    ecmascript6')).toBe(true);
        expect(validateEcmascriptText('    ecmascript16')).toBe(true);
        expect(validateEcmascriptText('    ECMAScript')).toBe(true);
    })
    test('should return false if Ecmascript is not provided', () => {
        expect(validateEcmascriptText('    ecmascrip')).toBe(false);
        expect(validateEcmascriptText('ecmascript0')).toBe(false);
        expect(validateEcmascriptText('    ecmascript19')).toBe(false);
        expect(validateEcmascriptText('10    ecmascript16')).toBe(false);
    })
});

describe('validateDomainZone', () => {
    test('domain zone should be valid', () => {
        expect(validateDomainZone('abrakadabra.il')).toBeTruthy(); // toBe(true)
        expect(validateDomainZone('abrakadabra.com')).toBeTruthy();
        expect(validateDomainZone('abrakadabra.org')).toBeTruthy();
        expect(validateDomainZone('abra-kadabra.il')).toBeTruthy();
        expect(validateDomainZone('abra-kadabra2026.il')).toBeTruthy();
        expect(validateDomainZone('abra_kadabra2026.il')).toBeTruthy();
    })
    test('domain zone should not be valid', () => {
        expect(validateDomainZone('abrakadabra.ru')).toBeFalsy(); // toBe(true)
        expect(validateDomainZone('.com')).toBeFalsy();
        expect(validateDomainZone('abrakadabraorg')).toBeFalsy();
        expect(validateDomainZone('abra$kadabra.il')).toBeFalsy();
    })
})

describe('validateEmail', () => {
    test('email is valid', () => {
        expect(validateEmail('john-smith1990@gmail.com')).toBeTruthy();
        expect(validateEmail('0@g.uk')).toBeTruthy();
        expect(validateEmail('john-smith@walla.co.il')).toBeTruthy();
    })
    test('email is not valid', () => {
        expect(validateEmail('john-smith1990-gmail.com')).toBeFalsy();
        expect(validateEmail('john@smith1990@gmail.com')).toBeFalsy();
        expect(validateEmail('@gmail.com')).toBeFalsy();
        expect(validateEmail('john-smith1990@gmail.m')).toBeFalsy();
        expect(validateEmail('john$smith1990@gmail.com')).toBeFalsy();
        expect(validateEmail('john-smith1990@gmail.commerce')).toBeFalsy();
        expect(validateEmail('john-smith1990@gmail')).toBeFalsy();
    })
})