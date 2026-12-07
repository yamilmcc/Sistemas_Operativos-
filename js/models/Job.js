/**
 * Representa un trabajo (proceso) que solicita memoria.
 * Los tiempos de la simulación se guardan en "ticks" (unidad = paso de tiempo).
 */
class Job {
  constructor({ name, size, burst, arrival = 0 }) {
    this.name = name;
    this.size = Number(size);       // memoria requerida (K)
    this.burst = Number(burst);     // tiempo de estancia en memoria (s)
    this.arrival = Number(arrival); // instante de llegada (s)
    this.reset();
  }

  reset() {
    this.partitionIndex = null;
    this.arrivalTick = 0;
    this.durationTicks = 0;
    this.startTick = null;
    this.endTick = null;
    this.rejected = false;
  }

  /** Convierte tiempos en segundos a ticks según el paso de la simulación. */
  prepare(step) {
    this.arrivalTick = Math.round(this.arrival / step);
    this.durationTicks = Math.max(1, Math.ceil(this.burst / step - 1e-9));
  }

  get hasStarted() {
    return this.startTick !== null;
  }
}
