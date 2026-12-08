const { recargarEnergia } = require('../src/recargarEnergia');

test('recarga la energía correctamente', () => {
  const resultado = recargarEnergia(30, 20);
  expect(resultado).toBe(50);
});