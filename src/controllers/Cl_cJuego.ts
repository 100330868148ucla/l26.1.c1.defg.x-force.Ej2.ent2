import { I_vJuego } from "../interfas/I_vJuego.js";
import Cl_mJuego from "../models/Cl_mJuego.js";
import Cl_mJugador from "../models/Cl_mJugador.js";

export default class Cl_cJuego {
  private vista: I_vJuego;
  private modeloJuego: Cl_mJuego | null = null;

  constructor(vista: I_vJuego) {
    this.vista = vista;
  }

  private capturarGoleadorActual() {
    const nombre = this.vista.nombre;
    const goles = this.vista.goles;

    if (nombre.trim() !== "" && this.modeloJuego) {
      const jug = new Cl_mJugador(nombre, goles);
      this.modeloJuego.procesarJugador(jug);
    }
  }

  solicitarResultado(onCompletado: (m: Cl_mJuego) => void): void {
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