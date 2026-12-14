const { buscarArmadura } =
    require('../../../../src/matchers/03_existencia/toBeNull/buscarArmadura');
describe('Prueba de Buscar armadura', () => {

    test('Buscar armadura que devuelva null', () => {
        const armadurasAEvaluar = [
            {nombre: "IronMan", modelo: 'X35', energia: 80},
            {nombre: "Tohr", modelo: 'Z54', energia: 70},
            {nombre: "Loky", modelo: 'X75', energia: 80},
        ];
        const modeloABuscar = 'X77';
        const resultado = buscarArmadura(
            armadurasAEvaluar, modeloABuscar);
        expect(resultado).toBeNull();
    });
});