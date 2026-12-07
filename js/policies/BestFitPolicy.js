/** Mejor ajuste: la partición más pequeña donde el trabajo quepa. */
class BestFitPolicy extends AllocationPolicy {
  constructor() {
    super('best', 'Mejor ajuste');
  }
  select(job, partitions) {
    return this.pick(this.candidates(job, partitions), (a, b) => a.size - b.size);
  }
}
