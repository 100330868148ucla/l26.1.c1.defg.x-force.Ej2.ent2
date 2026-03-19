import Cl_mJuego from "../models/Cl_mJuego.js";
import Cl_mJugador from "../models/Cl_mJugador.js";
export default class Cl_cJuego {
    vista;
    modeloJuego = null;
    constructor(vista) {
        this.vista = vista;
    }
    capturarGoleadorActual() {
        const nombre = this.vista.nombre;
        const goles = this.vista.goles;
        if (nombre.trim() !== "" && this.modeloJuego) {
            const jug = new Cl_mJugador(nombre, goles);
            this.modeloJuego.procesarJugador(jug);
        }
    }
    solicitarResultado(onCompletado) {
        this.modeloJuego = new Cl_mJuego(0);
        this.vista.onAdicionarGoleador(() => {
            this.capturarGoleadorActual();
        });
        this.vista.onAceptar(() => {
            if (this.modeloJuego) {
                // Si el usuario olvidó darle a "Adicionar" al último goleador, 
                // lo capturamos aquí antes de finalizar.
                this.capturarGoleadorActual();
                this.modeloJuego.resultado = this.vista.resultado;
                onCompletado(this.modeloJuego);
            }
            this.vista.ocultar();
        });
        this.vista.onCancelar(() => this.vista.ocultar());
        this.vista.mostrar();
    }
}
//# sourceMappingURL=Cl_cJuego.js.map