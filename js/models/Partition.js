/**
 * Partición fija de memoria con su propia cola FCFS.
 */
class Partition {
  constructor(index, size) {
    this.index = index;
    this.size = size;
    this.current = null; // Job en ejecución
    this.queue = [];     // Jobs esperando (FCFS)
  }

  isFree() {
    return this.current === null;
  }

  canHold(job) {
    return job.size <= this.size;
  }

  enqueue(job) {
    job.partitionIndex = this.index;
    this.queue.push(job);
  }

  /** Atiende al primer trabajo de la cola si la partición está libre. */
  startNext(tick) {
    if (!this.isFree() || this.queue.length === 0) return null;
    const job = this.queue.shift();
    job.startTick = tick;
    job.endTick = tick + job.durationTicks;
    this.current = job;
    return job;
  }

  /** Libera la partición si el trabajo actual ya terminó. */
  releaseIfDone(tick) {
    if (this.current && this.current.endTick <= tick) {
      const job = this.current;
      this.current = null;
      return job;
    }
    return null;
  }

  get load() {
    return this.queue.length + (this.current ? 1 : 0);
  }

  get internalFragmentation() {
    return this.current ? this.size - this.current.size : 0;
  }
}
