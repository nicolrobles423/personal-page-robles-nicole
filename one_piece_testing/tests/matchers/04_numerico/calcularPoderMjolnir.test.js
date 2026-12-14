const { calcularPoderMjolnir } =
    require('../../../src/matchers/04_numerico/calcularPoderMjolnir');
const { procesarLecturaEnergetica } =
    require('../../../src/matchers/04_numerico/procesarLecturaEnergetica');
describe('Prueba de mayor del Poder de Mjolnir', () => {

    test('Prueba mayor que', () => {
        const resultado = calcularPoderMjolnir(
            100,4,true);
        expect(resultado).toBeGreaterThan(200);
    });

    test('Prueba menor que', () => {
        const resultado = calcularPoderMjolnir(
            100,4,true);
        expect(resultado).toBeLessThan(1000);
        expect(resultado).toBeLessThanOrEqual(1000);
    });

});

describe('Procesar Lectura Energética', () => {
    test('Recibir Número ', () => {
        const resultado = procesarLecturaEnergetica(
            "20.5");
        expect(resultado).toBe(20.5);
    });
    test('Recibir NaN ', () => {
        const resultado = procesarLecturaEnergetica(
            "ERROR_SENSOR");
        expect(resultado).toBeNaN();
    });
});