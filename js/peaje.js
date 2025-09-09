const Precios = { auto: 5000, bus: 10000, camion: 15000 };

export default class Peaje {
  constructor() {
    this.autos = 0;
    this.buses = 0;
    this.camiones = 0;
    this.total = 0;
    this.abierto = false;
  }

  abrir() {
    this.autos = this.buses = this.camiones = 0;
    this.total = 0;
    this.abierto = true;
  }

  cerrar() { this.abierto = false; }

  registrar(tipo) {
    if (!this.abierto) return;
    if (tipo === "auto")   { this.autos++;    this.total += Precios.auto; }
    if (tipo === "bus")    { this.buses++;    this.total += Precios.bus; }
    if (tipo === "camion") { this.camiones++; this.total += Precios.camion; }
  }

  datos() { return { autos: this.autos, buses: this.buses, camiones: this.camiones, total: this.total }; }
}