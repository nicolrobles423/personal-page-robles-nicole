function generarFichaArmadura(modelo, energia) {
    return {
        modelo,
        energia,
        sistemas: {
            vuelos: energia >= 30,
            defensas: energia >= 20,
            ataque: energia >= 40
        },
        estado: energia >= 50 ? 'OPERATIVA' : 'recargar'
    };
}

module.exports = { generarFichaArmadura };