export default class Cl_mJuego {
    _resultado; // 1=Gana, 0=Pierde
    _acumGolesPartido;
    _jugadores; // Almacena jugadores del partido
    constructor(resultado) {
        this._resultado = +resultado;
        this._acumGolesPartido = 0;
        this._jugadores = [];
    }
    set resultado(valor) {
        this._resultado = +valor;
    }
    get resultado() {
        return this._resultado;
    }
    procesarJugador(jug) {
        this._acumGolesPartido += jug.goles;
        this._jugadores.push(jug); // Guardamos el objeto jugador
    }
    get jugadores() {
        return this._jugadores;
    }
    golesPartido() {
        return this._acumGolesPartido;
    }
}
//# sourceMappingURL=Cl_mJuego.js.map