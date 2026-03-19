export interface I_vEquipo {
  onNuevoJuego(callback: () => void): void;
    reportar(pG: number, pP: number, record: number, mejorG: string, golesG: number): void;
}