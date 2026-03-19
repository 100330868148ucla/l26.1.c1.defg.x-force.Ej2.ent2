export default class Cl_vJuegoBootstrap {
    inResultado;
    inNombre;
    inGoles;
    btAceptar;
    btAdicionar;
    btCancelar;
    modal;
    constructor() {
        this.inResultado = document.getElementById("juego_inResultado");
        this.inNombre = document.getElementById("juego_inNombre");
        this.inGoles = document.getElementById("juego_inGoles");
        this.btAceptar = document.getElementById("juego_btAceptar");
        this.btAdicionar = document.getElementById("juego_btAdicionar");
        this.btCancelar = document.getElementById("juego_btCancelar");
        const elementoModal = document.getElementById("modalJuego");
        this.modal = new bootstrap.Modal(elementoModal);
    }
    get resultado() { return Number(this.inResultado.value); }
    get nombre() { return this.inNombre.value; }
    get goles() { return Number(this.inGoles.value); }
    onAdicionarGoleador(callback) {
        this.btAdicionar.onclick = () => {
            callback();
            this.inNombre.value = "";
            this.inGoles.value = "";
            this.inNombre.focus();
        };
    }
    mostrar() {
        this.inResultado.value = "";
        this.inNombre.value = "";
        this.inGoles.value = "";
        this.modal.show();
    }
    ocultar() { this.modal.hide(); }
    onAceptar(callback) { this.btAceptar.onclick = () => callback(); }
    onCancelar(callback) { this.btCancelar.onclick = () => callback(); }
}
//# sourceMappingURL=Cl_vJuegoBootstrap.js.map