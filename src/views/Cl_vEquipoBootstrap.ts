import { I_vEquipo } from "../interfas/I_vEquipo.js";

export default class Cl_vEquipoBootstrap implements I_vEquipo {
  private btNuevo: HTMLButtonElement;
  private lblPorcentaje: HTMLElement;

  constructor() {
    this.btNuevo = document.getElementById("body_btNuevoJuego") as HTMLButtonElement;
    this.lblPorcentaje = document.getElementById("body_lblPorcentaje") as HTMLElement;
  }

  onNuevoJuego(callback: () => void): void {
    this.btNuevo.onclick = () => callback();
  }

  reportar(pG: number, pP: number, record: number, mejorG: string, golesG: number): void {
    // Hace visible el cuadro de resultados
    this.lblPorcentaje.style.display = "block";

    this.lblPorcentaje.innerHTML = `
      <p>Ganaste el ${pG.toFixed(2)}% de los juegos</p>
      <p>Perdiste el ${pP.toFixed(2)}% de los juegos</p>
      <p>Récord de goles en un juego: ${record}</p>
      <hr>
      <p><b>Mejor Goleador:</b> ${mejorG} (${golesG} goles en total)</p>
    `;
  }
}