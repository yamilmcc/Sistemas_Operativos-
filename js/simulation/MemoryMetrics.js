/**
 * Indicadores de memoria en un instante.
 *  - Ocupado: S.O. + trabajos en memoria.
 *  - F.I.: espacio sobrante dentro de particiones ocupadas.
 *  - F.E.: particiones libres que no sirven a ningún trabajo en espera.
 *  - Libre: particiones libres aprovechables.
 */
class MemoryMetrics {
  static compute(manager) {
    const total = manager.totalSize;
    const waiting = manager.waitingJobs;
    let occupied = manager.osSize;
    let fi = 0;
    let fe = 0;
    let free = 0;

    manager.partitions.forEach((p) => {
      if (p.current) {
        occupied += p.current.size;
        fi += p.size - p.current.size;
      } else if (waiting.length > 0 && !waiting.some((j) => j.size <= p.size)) {
        fe += p.size;
      } else {
        free += p.size;
      }
    });

    const pct = (v) => Math.round((v / total) * 1000) / 10;
    return {
      total, occupied, free, fi, fe,
      pct: { occupied: pct(occupied), free: pct(free), fi: pct(fi), fe: pct(fe) },
    };
  }
}
