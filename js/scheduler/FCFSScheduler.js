/**
 * Planificador FCFS: en cada partición se atiende por orden de llegada.
 */
class FCFSScheduler {
  /** Libera particiones cuyo trabajo terminó. */
  release(manager, tick) {
    manager.partitions.forEach((p) => p.releaseIfDone(tick));
  }

  /** Inicia el siguiente trabajo en cada partición libre. */
  dispatch(manager, tick) {
    manager.partitions.forEach((p) => p.startNext(tick));
  }
}
