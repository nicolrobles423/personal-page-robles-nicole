const {
    obtenerHeroesDisponibles
} = require('../../../src/matchers/05_arreglos/equipo');

describe('Prueba Obtener Heroes Disponibles', () => {

    const heroes = [
        { nombre: 'Thor', energia: 90, ocupado: false },
        { nombre: 'Hulk', energia: 80, ocupado: true },
        { nombre: 'Iron Man', energia: 70, ocupado: false },
    ];

    test('Incluye Thor entre los heroes disponibles', () => {
        const resultado = obtenerHeroesDisponibles(heroes);
        expect(resultado).toContain('Thor');
    });

    test('No incluye a Hulk porque está ocupado', () => {
        const resultado = obtenerHeroesDisponibles(heroes);
        expect(resultado).not.toContain('Hulk');
    });

});