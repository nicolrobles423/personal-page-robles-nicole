const { costoTotalCombustible } = require('../src/costoTotalCombustible');

test('calcula el costo total del combustible con impuesto', () => {
  const resultado = costoTotalCombustible(100, 2, 0.12);
  expect(resultado).toBe(224);
});