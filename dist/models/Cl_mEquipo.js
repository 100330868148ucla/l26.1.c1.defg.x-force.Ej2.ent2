export default class Cl_mEquipo {
    contPartidos;
    contGanados;
    mayorGolesEquipo;
    totalesPorNombre;
    _nombreMejorGoleador;
    _maxGolesTemporada;
    constructor() {
        this.contPartidos = 0;
        this.contGanados = 0;
        this.mayorGolesEquipo = 0;
        this.totalesPorNombre = {};
        this._nombreMejorGoleador = "N/A";
        this._maxGolesTemporada = 0;
    }
    procesarJugador(jug) {
        const nombre = jug.nombre.toUpperCase();
        this.totalesPorNombre[nombre] = (this.totalesPorNombre[nombre] || 0) + jug.goles;
        if (this.totalesPorNombre[nombre] > this._maxGolesTemporada) {
            this._maxGolesTemporada = this.totalesPorNombre[nombre];
            this._nombreMejorGoleador = nombre;
        }
    }
    procesarJuego(juego) {
        this.contPartidos++;
        if (juego.resultado === 1) {
            this.contGanados++;
        }
        // Procesamos a cada jugador del juego para el récord individual
        juego.jugadores.forEach(jug => this.procesarJugador(jug));
        // Comparamos el acumulado del partido contra el récord colectivo
        if (juego.golesPartido() > this.mayorGolesEquipo) {
            this.mayorGolesEquipo = juego.golesPartido();
        }
    }
    porcentajeGanados() {
        return this.contPartidos > 0 ? (this.contGanados / this.contPartidos) * 100 : 0;
    }
    porcentajePerdidos() {
        return this.contPartidos > 0 ? ((this.contPartidos - this.contGanados) / this.contPartidos) * 100 : 0;
    }
    recordEquipo() { return this.mayorGolesEquipo; }
    mejorGoleador() { return this._nombreMejorGoleador; }
    maxGolesTemporada() { return this._maxGolesTemporada; }
}
//# sourceMappingURL=Cl_mEquipo.js.map