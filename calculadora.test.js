import {sumar, restar, multiplicar, dividir} from './calculadora.js';

describe('Calculadora', () => {
    describe('Operaciones', () => {
        test('sumar 1 + 2 igual a 3', () => {
            expect(sumar(1, 2)).toBe(3);
        });

        test('sumar 2 + 2 igual a 4', () => {
            expect(sumar(2, 2)).toBe(4);
        });

        test('restar 5-2 igual a 3', () => {
            expect(restar(5, 2)).toBe(3);
        });

        test('restar 2-5 igual a -3', () => {
            expect(restar(2, 5)).toBe(-3);
        });

        test('multiplicar 2*2 igual a 4', () => {
            expect(multiplicar(2, 2)).toBe(4);
        });
    })
    
    describe('Division', () => {
        test('dividir 2/4 igual a 0.5', () => {
        expect(dividir(2, 4)).toBe(0.5);
    });

    test('dividir 4/2 igual a 2', () => {
        expect(dividir(4, 2)).toBe(2);
    });

    test('dividir entre 0 da error', () => {
        expect(() => dividir(4, 0)).toThrow(Error);
    });
})
});