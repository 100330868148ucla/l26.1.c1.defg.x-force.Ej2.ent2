import { I_vJuego } from "../interfas/I_vJuego.js";
declare var bootstrap: any;

export default class Cl_vJuegoBootstrap implements I_vJuego {
  private inResultado: HTMLInputElement;
  private inNombre: HTMLInputElement;
  private inGoles: HTMLInputElement;
  private btAceptar: HTMLButtonElement;
  private btAdicionar: HTMLButtonElement;
  private btCancelar: HTMLButtonElement;
  private modal: any;

  constructor() {
    this.inResultado = document.getElementById("juego_inResultado") as HTMLInputElement;
    this.inNombre = document.getElementById("juego_inNombre") as HTMLInputElement;
    this.inGoles = document.getElementById("juego_inGoles") as HTMLInputElement;
    this.btAceptar = document.getElementById("juego_btAceptar") as HTMLButtonElement;
    this.btAdicionar = document.getElementById("juego_btAdicionar") as HTMLButtonElement;
    this.btCancelar = document.getElementById("juego_btCancelar") as HTMLButtonElement;

    const elementoModal = document.getElementById("modalJuego");
    this.modal = new bootstrap.Modal(elementoModal);
  }

  get resultado(): number { return Number(this.inResultado.value); }
  get nombre(): string { return this.inNombre.value; }
  get goles(): number { return Number(this.inGoles.value); }

  onAdicionarGoleador(callback: () => void): void {
    this.btAdicionar.onclick = () => {
      callback();
      this.inNombre.value = "";
      this.inGoles.value = "";
      this.inNombre.focus();
    };
  }

  mostrar(): void {
    this.inResultado.value = "";
    this.inNombre.value = "";
    this.inGoles.value = "";
    this.modal.show();
  }

  ocultar(): void { this.modal.hide(); }
  onAceptar(callback: () => void): void { this.btAceptar.onclick = () => callback(); }
  onCancelar(callback: () => void): void { this.btCancelar.onclick = () => callback(); }
}