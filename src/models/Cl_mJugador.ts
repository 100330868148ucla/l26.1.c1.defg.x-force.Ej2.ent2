export default class Cl_mJugador {
  private _nombre: string;
  private _goles: number;

  constructor(nombre: string, goles: number) {
    this._nombre = nombre;
    this._goles = +goles;
  }

  set nombre(n: string) { 
    this._nombre = n;
  }

  get nombre(): string {
    return this._nombre;
  }

  set goles(g: number) { 
    this._goles = +g; 
  } 

  get goles(): number { 
    return this._goles;
  }
}