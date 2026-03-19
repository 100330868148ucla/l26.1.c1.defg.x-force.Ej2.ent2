export default class Cl_mJugador {
    _nombre;
    _goles;
    constructor(nombre, goles) {
        this._nombre = nombre;
        this._goles = +goles;
    }
    set nombre(n) {
        this._nombre = n;
    }
    get nombre() {
        return this._nombre;
    }
    set goles(g) {
        this._goles = +g;
    }
    get goles() {
        return this._goles;
    }
}
//# sourceMappingURL=Cl_mJugador.js.map