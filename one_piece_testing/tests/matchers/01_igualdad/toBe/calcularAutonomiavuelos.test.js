const { calcularAutonomiaVuelo } =
    require('../../../../src/matchers/01_igualdad/toBe/calcularAutonomiavuelos');

describe('Autonomía de vuelo de Iron Man', () => {

    test('Calculo los minutos de vuelo', () => {
        const energia = 100;
        const consumo = 5;
        const resultado =
            calcularAutonomiaVuelo(energia, consumo);
        expect(resultado).toBe(17);
    });

    test('Calculo los minutos de vuelo con reserva', () => {
        const resultado =
            calcularAutonomiaVuelo(20, 5);
        expect(resultado).toBe(1);
    });

    test('Calculo los minutos de vuelo con reserva insufficiente', () => {
        const resultado =
            calcularAutonomiaVuelo(10, 5);
        expect(resultado).toBe(0);
    });

});