import Cl_mJugador from "./Cl_mJugador.js";

export default class Cl_mJuego {
  private _resultado: number; // 1=Gana, 0=Pierde
  private _acumGolesPartido: number;
  private _jugadores: Cl_mJugador[]; // Almacena jugadores del partido

  constructor(resultado: number) {
    this._resultado = +resultado;
    this._acumGolesPartido = 0;
    this._jugadores = [];
  }

  set resultado(valor: number) {
    this._resultado = +valor;
  }

  get resultado(): number {
    return this._resultado;
  }

  procesarJugador(jug: Cl_mJugador) {
    this._acumGolesPartido += jug.goles;
    this._jugadores.push(jug); // Guardamos el objeto jugador
  }
  
  get jugadores(): Cl_mJugador[] {
    return this._jugadores;
  }

  golesPartido(): number { 
    return this._acumGolesPartido; 
  }
}