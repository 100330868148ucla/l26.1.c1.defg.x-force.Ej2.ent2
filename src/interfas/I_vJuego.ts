export interface I_vJuego {
  get resultado(): number;
  get nombre(): string; 
  get goles(): number;  
  mostrar(): void;
  ocultar(): void;
  onAceptar(callback: () => void): void;
  onAdicionarGoleador(callback: () => void): void; 
  onCancelar(callback: () => void): void;
}