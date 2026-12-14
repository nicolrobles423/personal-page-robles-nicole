function generarCodigoMision(
    nivel, numeroMision) {
    const numero = String(numeroMision).padStart(4, '0')
    return `SHIELD-${nivel.toUpperCase()}-${numero}`;
}

function transferirEnergia(
    energiaOrigen,
    energiaDestino,
    cantidad
) {
    if (cantidad <= 0) {
        throw new Error(
            'La cantidad debe ser mayor a cero')
    }

    if (cantidad > energiaOrigen) {
        throw new Error(
            'Energía insuficiente')
    }

    if (energiaDestino + cantidad > 100) {
        throw new Error(
            'Capacidad máxima superada')
    }

    return {
        energiaOrigen: energiaOrigen - cantidad,
        energiaDestino: energiaDestino + cantidad
    }
}

module.exports = {
    generarCodigoMision,
    transferirEnergia,
};