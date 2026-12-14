const { autorizarMisionHulk } = require('../../../../src/matchers/02_booleanos/toBeTruthy/autorizarMisionesHulk');

describe('Autorización de misiones de Hulk', () => {

    test('Autoriza la misión si Hulk tiene suficiente energía y control emocional, y no está lesionado', () => {
        const energia = 60;
        const controlEmocional = 60;
        const lesionado = false;
        const resultado = autorizarMisionHulk(
            energia, controlEmocional, lesionado);
        expect(resultado).toBeTruthy();
    });
});