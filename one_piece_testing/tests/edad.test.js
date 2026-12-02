const { calcularEdad } = require("../src/edad");

test('calcula la edad correctamente', () => {

  const resultado = calcularEdad(2026,2005);
  expect(resultado).toBe(21);
});