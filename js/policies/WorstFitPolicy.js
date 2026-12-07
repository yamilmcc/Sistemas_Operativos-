/** Mayor ajuste (peor ajuste): la partición más grande donde el trabajo quepa. */
class WorstFitPolicy extends AllocationPolicy {
  constructor() {
    super('worst', 'Mayor ajuste (peor ajuste)');
  }
  select(job, partitions) {
    return this.pick(this.candidates(job, partitions), (a, b) => b.size - a.size);
  }
}
