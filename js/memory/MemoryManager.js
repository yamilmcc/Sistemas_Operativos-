/**
 * Administra la memoria: sistema operativo + particiones fijas.
 * Delega en la política de asignación la elección de la cola.
 */
class MemoryManager {
  constructor(osSize, partitionSizes, policy) {
    this.osSize = osSize;
    this.policy = policy;
    this.partitions = partitionSizes.map((size, i) => new Partition(i, size));
  }

  get totalSize() {
    return this.osSize + this.partitions.reduce((s, p) => s + p.size, 0);
  }

  /** Envía el trabajo a la cola de la partición elegida. false = no cabe. */
  admit(job) {
    const partition = this.policy.select(job, this.partitions);
    if (!partition) return false;
    partition.enqueue(job);
    return true;
  }

  get waitingJobs() {
    return this.partitions.flatMap((p) => p.queue);
  }

  get isIdle() {
    return this.partitions.every((p) => p.isFree() && p.queue.length === 0);
  }
}
