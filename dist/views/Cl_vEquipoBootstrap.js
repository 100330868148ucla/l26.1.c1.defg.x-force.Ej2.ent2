export default class Cl_vEquipoBootstrap {
    btNuevo;
    lblPorcentaje;
    constructor() {
        this.btNuevo = document.getElementById("body_btNuevoJuego");
        this.lblPorcentaje = document.getElementById("body_lblPorcentaje");
    }
    onNuevoJuego(callback) {
        this.btNuevo.onclick = () => callback();
    }
    reportar(pG, pP, record, mejorG, golesG) {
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
//# sourceMappingURL=Cl_vEquipoBootstrap.js.map