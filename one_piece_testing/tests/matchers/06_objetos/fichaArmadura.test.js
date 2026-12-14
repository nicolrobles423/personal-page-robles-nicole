const { generarFichaArmadura } = require('../../../src/matchers/06_objetos/fichaArmadura');

describe('Prueba Generar Ficha Armadura', () => {

    test('Contiene la propiedad modelo', () => {
        const resultado = generarFichaArmadura('Mark 85', 90);
        expect(resultado).toHaveProperty('modelo');
    });

    test('Contiene las propiedades sistemas y estado', () => {
        const resultado = generarFichaArmadura('Mark 85', 90);
        expect(resultado).toHaveProperty('sistemas');
        expect(resultado).toHaveProperty('estado');
    });

});