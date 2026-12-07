/** Primer ajuste: la primera partición (en orden de memoria) donde quepa. */
class FirstFitPolicy extends AllocationPolicy {
  constructor() {
    super('first', 'Primer ajuste');
  }
  select(job, partitions) {
    return this.candidates(job, partitions)[0] || null;
  }
}
