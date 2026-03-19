import Cl_mJuego from "./Cl_mJuego.js";
import Cl_mJugador from "./Cl_mJugador.js";

export default class Cl_mEquipo {
  private contPartidos: number;
  private contGanados: number;
  private mayorGolesEquipo: number;
  private totalesPorNombre: { [nombre: string]: number };
  private _nombreMejorGoleador: string;
  private _maxGolesTemporada: number;

  constructor() {
    this.contPartidos = 0;
    this.contGanados = 0;
    this.mayorGolesEquipo = 0;
    this.totalesPorNombre = {};
    this._nombreMejorGoleador = "N/A";
    this._maxGolesTemporada = 0;
  }

  
  private procesarJugador(jug: Cl_mJugador) {
    const nombre = jug.nombre.toUpperCase();
    this.totalesPorNombre[nombre] = (this.totalesPorNombre[nombre] || 0) + jug.goles;

    if (this.totalesPorNombre[nombre] > this._maxGolesTemporada) {
      this._maxGolesTemporada = this.totalesPorNombre[nombre];
      this._nombreMejorGoleador = nombre;
    }
  }

  procesarJuego(juego: Cl_mJuego) {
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

  porcentajeGanados(): number {
    return this.contPartidos > 0 ? (this.contGanados / this.contPartidos) * 100 : 0;
  }

  porcentajePerdidos(): number {
    return this.contPartidos > 0 ? ((this.contPartidos - this.contGanados) / this.contPartidos) * 100 : 0;
  }

  recordEquipo(): number { return this.mayorGolesEquipo; }
  mejorGoleador(): string { return this._nombreMejorGoleador; }
  maxGolesTemporada(): number { return this._maxGolesTemporada; }
}