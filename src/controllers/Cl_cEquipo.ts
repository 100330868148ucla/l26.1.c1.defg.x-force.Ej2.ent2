import { I_vEquipo } from "../interfas/I_vEquipo.js";
import Cl_mEquipo from "../models/Cl_mEquipo.js";
import Cl_cJuego from "./Cl_cJuego.js";

export default class Cl_cEquipo {
  private modelo: Cl_mEquipo;
  private vista: I_vEquipo;
  private cJuego: Cl_cJuego;

  constructor(vista: I_vEquipo, cJuego: Cl_cJuego) {
    this.modelo = new Cl_mEquipo();
    this.vista = vista;
    this.cJuego = cJuego;

    this.vista.onNuevoJuego(() => {
      this.cJuego.solicitarResultado((mJ) => {
        
        // El equipo recibe el juego y procesa todo (resultado y goleadores)
        this.modelo.procesarJuego(mJ);
        
        this.vista.reportar(
          this.modelo.porcentajeGanados(),
          this.modelo.porcentajePerdidos(),
          this.modelo.recordEquipo(),
          this.modelo.mejorGoleador(),
          this.modelo.maxGolesTemporada()
        );
      });
    });
  }
}