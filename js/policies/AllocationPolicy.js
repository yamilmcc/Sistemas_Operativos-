/**
 * Clase base de las políticas de asignación de memoria.
 * Cada política decide a qué partición (cola) se envía un trabajo.
 */
class AllocationPolicy {
  constructor(key, label) {
    this.key = key;
    this.label = label;
  }

  candidates(job, partitions) {
    return partitions.filter((p) => p.canHold(job));
  }

  /** Devuelve la partición elegida o null si el trabajo no cabe en ninguna. */
  select(job, partitions) {
    throw new Error('select() debe implementarse en la subclase');
  }

  /** Elige el mejor candidato según un comparador; desempata por carga e índice. */
  pick(candidates, compare) {
    if (candidates.length === 0) return null;
    return [...candidates].sort(
      (a, b) => compare(a, b) || a.load - b.load || a.index - b.index
    )[0];
  }
}
